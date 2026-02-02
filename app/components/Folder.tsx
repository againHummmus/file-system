import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import File from './File';

export default function Folder ({ folder, activeFileId, onFileClick }: FolderProps) {
  const [isOpen, setIsOpen] = useState(folder.isOpen ?? true);

  return (
    <div>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center p-1 hover:bg-hover-bg cursor-pointer select-none"
      >
        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        <span className="ml-1 text-accent-blue font-semibold text-sm">{folder.name}</span>
      </div>
      {isOpen && (
        <div className="ml-3 border-l border-border-base">
          {folder.children.map((item: FolderNode | FileNode) => (
            item.type === 'folder' ? (
              <Folder key={item.id} folder={item} activeFileId={activeFileId} onFileClick={onFileClick} />
            ) : (
              <File key={item.id} file={item} active={activeFileId === item.id} onClick={onFileClick} />
            )
          ))}
        </div>
      )}
    </div>
  );
};
