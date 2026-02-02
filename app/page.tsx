'use client';

import { useState, useEffect } from 'react';
import { X, Menu, Loader2, Frown } from 'lucide-react';
import { client } from './sanityClient';
import ActivityBar from './components/ActivityBar';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import EditorContent from './components/EditorContent';
import Terminal from './components/Terminal';


const findDefaultFile = (node: FileNode | FolderNode): FileNode | null => {
  if (node.type === 'file') {
    return node.isDefault ? node : null;
  }

  if (node.children) {
    for (const child of node.children) {
      const found = findDefaultFile(child);
      if (found) return found;
    }
  }

  return null;
}

const findFirstFile = (node: FolderNode): FileNode | null => {
  if (!node.children) return null;
  for (const child of node.children) {
    if (child.type === 'file') return child;
    if (child.type === 'folder') {
      const found = findFirstFile(child);
      if (found) return found;
    }
  }
  return null;
};



export default function IDEContainer() {
  const [fileSystemData, setFileSystemData] = useState<FolderNode | null>(null);
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const IDE_DATA_QUERY = `
  *[_type == "folderNode" && name == "yana-pridannikova"][0] {
    "id": _id,
    "type": "folder",
    name,
    isDefault,
    extension,
    "children": children[]-> {
      "id": _id,
      "type": select(_type == "folderNode" => "folder", "file"),
      name,
      isDefault,
      content,
      extension,
      "children": children[]-> {
        "id": _id,
        "type": select(_type == "folderNode" => "folder", "file"),
        name,
        isDefault,
        content,
        extension,
        "children": children[]-> {
          "id": _id,
          "type": select(_type == "folderNode" => "folder", "file"),
          name,
          isDefault,
          content,
          extension
        }
      }
    }
  }
`;

      const options = { next: { revalidate: 60 } };
      try {
        const response = await client.fetch<FolderNode>(IDE_DATA_QUERY, {}, options);
        setFileSystemData(response);
        setSelectedFile(findDefaultFile(response))
      } catch (error) {
        console.error("Error loading data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleFileClick = (file: FileNode) => {
    setSelectedFile(file);
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-panel text-muted-opaque">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-accent-orange" size={48} />
          <span className="text-sm font-mono">Booting System...</span>
        </div>
      </div>
    )
  }

  if (!fileSystemData) {
    return (
      <div className="flex h-screen w-full flex-col gap-3 items-center justify-center bg-panel text-muted-opaque">
        <Frown size={48} className="text-accent-peach mb-4" />
        <span className="text-sm font-mono text-accent-peach">Something went wrong:( Failed to load data.</span>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-panel text-muted-opaque font-sans antialiased overflow-hidden relative">
      <button
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        className="md:hidden absolute bottom-6 right-6 z-50 p-3 bg-accent-orange rounded-full shadow-lg text-white"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      <ActivityBar isSidebarOpen={isSidebarOpen} onToggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        fileSystemData={fileSystemData}
        selectedFile={selectedFile}
        onFileClick={handleFileClick}
        onCloseSidebar={() => setSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Header selectedFile={selectedFile} onCloseFile={() => setSelectedFile(null)} />
        <EditorContent selectedFile={selectedFile} />
        <Terminal fileSystemData={fileSystemData} />
      </main>
    </div>
  );
}