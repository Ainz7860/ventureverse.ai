import { create } from 'zustand';
import { persist, StateStorage, createJSONStorage } from 'zustand/middleware';
import { get, set, del } from 'idb-keyval';
import { DocumentMetadata, DocumentStatus } from '@/lib/documents/processing';

// Custom storage interface mapping idb-keyval to Zustand's StateStorage
const idbStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    return (await get(name)) || null;
  },
  setItem: async (name: string, value: string): Promise<void> => {
    await set(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    await del(name);
  },
};

type DocumentStore = {
  documents: DocumentMetadata[];
  isHydrated: boolean;
  addDocument: (doc: DocumentMetadata) => void;
  updateDocumentStatus: (id: string, status: DocumentStatus, error?: string) => void;
  deleteDocument: (id: string) => void;
  renameDocument: (id: string, newName: string) => void;
  updateDocumentMetadata: (id: string, metadata: Partial<DocumentMetadata>) => void;
  getProjectDocuments: (projectId: string) => DocumentMetadata[];
  setHydrated: (state: boolean) => void;
  clearAll: () => void;
};

export const useDocumentStore = create<DocumentStore>()(
  persist(
    (set, get) => ({
      documents: [],
      isHydrated: false,
      addDocument: (doc) => set((state) => ({ documents: [doc, ...state.documents] })),
      updateDocumentStatus: (id, status, error) => set((state) => ({
        documents: state.documents.map(d => d.id === id ? { ...d, status, error } : d)
      })),
      deleteDocument: (id) => set((state) => ({
        documents: state.documents.filter(d => d.id !== id)
      })),
      renameDocument: (id, newName) => set((state) => ({
        documents: state.documents.map(d => d.id === id ? { ...d, fileName: newName } : d)
      })),
      updateDocumentMetadata: (id, metadata) => set((state) => ({
        documents: state.documents.map(d => d.id === id ? { ...d, ...metadata } : d)
      })),
      getProjectDocuments: (projectId) => {
        return get().documents.filter(d => (d.projectId || "proj-default") === projectId);
      },
      setHydrated: (state) => set({ isHydrated: state }),
      clearAll: () => set({ documents: [] }),
    }),
    {
      name: 'ventureverse-document-store',
      storage: createJSONStorage(() => idbStorage),
      onRehydrateStorage: () => (state) => {
        if (state) state.setHydrated(true);
      },
    }
  )
);
