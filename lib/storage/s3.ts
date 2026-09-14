import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3Client = new S3Client({
  region: process.env.AWS_REGION || "us-east-1",
  // If AWS_ACCESS_KEY_ID is provided, SDK uses it. Otherwise, it uses EC2 IAM role / instance profile automatically.
  ...(process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
    ? {
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        },
      }
    : {}),
});

const BUCKET_NAME = process.env.S3_BUCKET_NAME || "ventureverse-docs-bucket";

/**
 * Uploads a file to the private S3 bucket.
 * Uses a server-generated key for security.
 */
export async function uploadToS3(
  userId: string,
  fileId: string,
  fileName: string,
  fileBuffer: Buffer,
  contentType: string
): Promise<string> {
  const objectKey = `users/${userId}/documents/${fileId}-${fileName}`;
  
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: objectKey,
    Body: fileBuffer,
    ContentType: contentType,
  });

  await s3Client.send(command);
  
  return objectKey;
}

/**
 * Generates a short-lived presigned URL for secure frontend access.
 */
export async function getPresignedDownloadUrl(objectKey: string): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: objectKey,
  });
  
  // URL valid for 15 minutes
  return getSignedUrl(s3Client, command, { expiresIn: 900 });
}

/**
 * Deletes an object from the S3 bucket.
 */
export async function deleteFromS3(objectKey: string): Promise<void> {
  const command = new DeleteObjectCommand({
    Bucket: BUCKET_NAME,
    Key: objectKey,
  });

  await s3Client.send(command);
}

/**
 * Retrieves the object as a Buffer (for server-side processing like text extraction).
 */
export async function getS3ObjectBuffer(objectKey: string): Promise<Buffer> {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: objectKey,
  });

  const response = await s3Client.send(command);
  
  if (!response.Body) {
    throw new Error("S3 object body is empty.");
  }
  
  const byteArray = await response.Body.transformToByteArray();
  return Buffer.from(byteArray);
}
