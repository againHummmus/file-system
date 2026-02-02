import React from 'react';
import { Files } from 'lucide-react';
import CodeEditor from './CodeEditor';

interface EditorContentProps {
  selectedFile: FileNode | null;
}

const EditorContent: React.FC<EditorContentProps> = ({ selectedFile }) => {
  return (
    <section className="flex-1 overflow-auto bg-panel">
      {selectedFile ? (
        <div className="p-4 md:p-8">
          <CodeEditor content={selectedFile.content} />
        </div>
      ) : (
        <div className="h-full flex flex-col items-center justify-center text-muted italic p-4 text-center">
          <Files size={48} className="mb-4 opacity-20" />
          Select a file
        </div>
      )}
    </section>
  );
};

export default EditorContent;
