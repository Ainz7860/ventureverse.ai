import { NextRequest, NextResponse } from "next/server";
import { chunkText } from "@/lib/documents/processing";
import mammoth from "mammoth";
import Papa from "papaparse";
import * as xlsx from "xlsx";
// eslint-disable-next-line
const pdfParse = require("pdf-parse");

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const documentId = formData.get("documentId") as string;

    if (!file || !documentId) {
      return NextResponse.json({ error: "Missing file or documentId" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileType = file.type;
    const fileName = file.name.toLowerCase();
    let extractedText = "";

    try {
      if (fileType === "application/pdf" || fileName.endsWith('.pdf')) {
        const data = await pdfParse(buffer);
        extractedText = data.text;
      } else if (
        fileType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || 
        fileName.endsWith('.docx')
      ) {
        const result = await mammoth.extractRawText({ buffer });
        extractedText = result.value;
      } else if (fileType === "text/csv" || fileName.endsWith('.csv')) {
        const text = buffer.toString('utf-8');
        const parsed = Papa.parse(text, { header: true });
        extractedText = parsed.data.map((row: any) => Object.entries(row).map(([k,v]) => `${k}: ${v}`).join(", ")).join("\n");
      } else if (
        fileType === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" || 
        fileType === "application/vnd.ms-excel" ||
        fileName.endsWith('.xlsx') || fileName.endsWith('.xls')
      ) {
        const workbook = xlsx.read(buffer, { type: "buffer" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        extractedText = xlsx.utils.sheet_to_csv(sheet);
      } else if (fileType.startsWith("text/") || fileName.endsWith('.txt') || fileName.endsWith('.md')) {
        extractedText = buffer.toString('utf-8');
      } else if (fileType.startsWith("image/")) {
        extractedText = "[OCR processing not yet implemented. Placeholder for image text.]";
      } else {
        return NextResponse.json({ error: "Unsupported file type: " + fileType }, { status: 400 });
      }
    } catch (e: any) {
      console.error("Extraction error:", e);
      return NextResponse.json({ error: `Extraction failed: ${e.message}` }, { status: 500 });
    }

    if (!extractedText || extractedText.trim().length === 0) {
       return NextResponse.json({ error: "No text could be extracted from the document." }, { status: 400 });
    }

    // Upload to S3
    // Use a dummy user ID if not authenticated, or extract from session if available
    const userId = "temp-user-id"; 
    const { uploadToS3 } = await import("@/lib/storage/s3");
    
    const objectKey = await uploadToS3(
      userId,
      documentId,
      fileName,
      buffer,
      fileType
    );

    // Save metadata to DB
    const { PrismaClient } = await import("@prisma/client");
    const prisma = new PrismaClient();
    
    // Create dummy user if doesn't exist for now, just to make foreign key work
    await prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: { id: userId, email: "temp@example.com" }
    });

    await prisma.document.create({
      data: {
        id: documentId,
        userId: userId,
        fileName: fileName,
        fileType: fileType,
        objectKey: objectKey,
        size: buffer.length,
      }
    });

    // Chunk the text
    const chunks = chunkText(extractedText, documentId);

    return NextResponse.json({
      extractedText,
      chunks,
    });
  } catch (error: any) {
    console.error("Document processing error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
