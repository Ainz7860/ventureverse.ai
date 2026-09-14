"use client";

import { useState, useRef, ChangeEvent, DragEvent, useMemo } from "react";
import { useDocumentStore } from "@/stores/document-store";
import { useProjectStore } from "@/stores/project-store";
import { useCollaborationStore } from "@/stores/collaboration-store";
import { Button } from "@/components/design-system/ui/button";
import { Card, CardHeader, CardDescription, CardContent } from "@/components/design-system/ui/card";
import { Badge } from "@/components/design-system/ui/badge";
import { Input } from "@/components/design-system/ui/input";
import { FileText, UploadCloud, Trash2, Edit2, Loader2, FileArchive, Search, FileImage } from "lucide-react";
import { useToast } from "@/components/design-system/ui/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/design-system/ui/dialog";
import { KnowledgeInspector } from "@/components/documents/knowledge-inspector";
import { DocumentMetadata } from "@/lib/documents/processing";

export default function DocumentWorkspace() {
  const { activeProjectId } = useProjectStore();
  const { addDocument, deleteDocument, renameDocument, updateDocumentStatus, updateDocumentMetadata } = useDocumentStore();
  const allDocuments = useDocumentStore((state) => state.documents);
  const documents = useMemo(
    () => allDocuments.filter(d => (d.projectId || "proj-default") === activeProjectId),
    [allDocuments, activeProjectId]
  );
  const addActivity = useCollaborationStore((state) => state.addActivity);
  const [isDragging, setIsDragging] = useState(false);
  const [search, setSearch] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const [renameId, setRenameId] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const [inspectorDocId, setInspectorDocId] = useState<string | null>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await processFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await processFiles(Array.from(e.target.files));
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const processFiles = async (files: File[]) => {
    for (const file of files) {
      const docId = (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).substring(2));
      
      addDocument({
        id: docId,
        fileName: file.name,
        fileType: file.type,
        uploadTime: new Date().toISOString(),
        fileSize: file.size,
        extractedText: "",
        chunks: [],
        status: "processing",
        tags: []
      });

      const formData = new FormData();
      formData.append("file", file);
      formData.append("documentId", docId);

      try {
        const res = await fetch("/api/v1/documents/process", {
          method: "POST",
          body: formData
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.error || "Failed to process document");

        updateDocumentStatus(docId, "ready");
        
        // We update the whole document in the store with the extracted text and chunks
        const { documents } = useDocumentStore.getState();
        const docIndex = documents.findIndex(d => d.id === docId);
        if (docIndex > -1) {
          useDocumentStore.setState((state) => ({
            documents: state.documents.map(d => 
              d.id === docId 
                ? { ...d, extractedText: data.extractedText, chunks: data.chunks, status: "ready" } 
                : d
            )
          }));
        }
        
        toast({
          title: "Document Processed",
          description: `${file.name} was successfully analyzed and indexed.`
        });
        
        addActivity({
          projectId: activeProjectId || "proj-default",
          type: "document_uploaded",
          title: "Document Uploaded",
          description: `Uploaded and indexed: ${file.name}`,
          link: `/documents`
        });

        // Fire off AI analysis asynchronously (don't block the UI)
        analyzeDocument(docId, file.name, data.extractedText).catch(e => console.error("Analysis error:", e));

      } catch (err: any) {
        updateDocumentStatus(docId, "error", err.message);
        toast({
          title: "Processing Failed",
          description: err.message,
          variant: "destructive"
        });
      }
    }
  };

  const analyzeDocument = async (docId: string, fileName: string, text: string) => {
    try {
      const res = await fetch("/api/v1/documents/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName, text })
      });
      const data = await res.json();
      if (res.ok && data.analysis) {
        updateDocumentMetadata(docId, {
          aiSummary: data.analysis,
          category: data.analysis.category,
          tags: data.analysis.tags || []
        });
      }
    } catch (e) {
      console.error("Failed to analyze doc", e);
    }
  };

  const filteredDocs = documents.filter(d => d.fileName.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Document Workspace</h2>
          <p className="text-muted-foreground">Upload and manage business documents for your AI Mentor.</p>
        </div>
      </div>

      <div 
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer ${isDragging ? "border-primary bg-primary/5" : "border-border hover:bg-accent/50"}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <Input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          multiple 
          accept=".pdf,.docx,.txt,.csv,.xlsx,.xls,.md,image/*" 
          onChange={handleFileSelect}
        />
        <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <UploadCloud className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-lg font-semibold mb-1">Upload Documents</h3>
        <p className="text-sm text-muted-foreground mb-4">Drag and drop files here or click to browse</p>
        <p className="text-xs text-muted-foreground">Supported: PDF, DOCX, TXT, CSV, XLSX, MD, Images</p>
      </div>

      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Document Library ({documents.length})</h3>
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search documents..." 
              className="pl-8" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredDocs.length === 0 ? (
          <div className="text-center py-12 border rounded-xl border-dashed">
            <p className="text-muted-foreground">No documents found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDocs.map(doc => (
              <Card key={doc.id} className="relative group overflow-hidden">
                <CardHeader className="p-4 pb-2">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2 overflow-hidden">
                      {doc.fileType.includes("pdf") ? <FileText className="h-4 w-4 text-red-500 shrink-0" /> :
                       doc.fileType.includes("csv") || doc.fileType.includes("sheet") ? <FileArchive className="h-4 w-4 text-green-500 shrink-0" /> :
                       doc.fileType.includes("image") ? <FileImage className="h-4 w-4 text-blue-500 shrink-0" /> :
                       <FileText className="h-4 w-4 text-primary shrink-0" />}
                      <span className="font-medium text-sm truncate" title={doc.fileName}>{doc.fileName}</span>
                    </div>
                  </div>
                  <CardDescription className="text-xs mt-1 truncate" title={doc.error || ""}>
                    {(doc.fileSize / 1024).toFixed(1)} KB • {new Date(doc.uploadTime).toLocaleDateString()}
                    {doc.error && <span className="text-destructive ml-1">- {doc.error}</span>}
                  </CardDescription>
                  {doc.category && (
                    <Badge variant="outline" className="mt-2 text-[10px] h-5 px-1.5">{doc.category}</Badge>
                  )}
                  {doc.tags && doc.tags.length > 0 && (
                    <div className="flex gap-1 mt-1 truncate">
                      {doc.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[10px] text-muted-foreground bg-muted/50 px-1 rounded">#{tag}</span>
                      ))}
                    </div>
                  )}
                </CardHeader>
                <CardContent className="p-4 pt-2">
                  <div className="flex items-center justify-between mt-2">
                    {doc.status === "processing" ? (
                      <Badge variant="secondary" className="text-xs"><Loader2 className="w-3 h-3 mr-1 animate-spin" /> Processing</Badge>
                    ) : doc.status === "error" ? (
                      <Badge variant="destructive" className="text-xs">Error</Badge>
                    ) : (
                      <Badge variant="default" className="text-xs bg-green-500/15 text-green-700 hover:bg-green-500/25 dark:text-green-400">Ready • {doc.chunks.length} chunks</Badge>
                    )}
                    
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setInspectorDocId(doc.id)}>
                        <Search className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => {
                        setRenameId(doc.id);
                        setNewName(doc.fileName);
                      }}>
                        <Edit2 className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => deleteDocument(doc.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog open={!!renameId} onOpenChange={(open) => { if (!open) setRenameId(null) }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename Document</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Input 
              placeholder="New file name" 
              value={newName} 
              onChange={(e) => setNewName(e.target.value)} 
              onKeyDown={(e) => {
                if (e.key === "Enter" && newName.trim()) {
                  renameDocument(renameId!, newName.trim());
                  setRenameId(null);
                  setNewName("");
                }
              }}
            />
          </div>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setRenameId(null)}>Cancel</Button>
            <Button onClick={() => {
              if (newName.trim() && renameId) {
                renameDocument(renameId, newName.trim());
                setRenameId(null);
                setNewName("");
              }
            }}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <KnowledgeInspector 
        document={documents.find(d => d.id === inspectorDocId) || null} 
        open={!!inspectorDocId} 
        onOpenChange={(open) => { if (!open) setInspectorDocId(null); }} 
      />
    </div>
  );
}
