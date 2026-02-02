import React from 'react';
import { X } from 'lucide-react';

interface HeaderProps {
  selectedFile: FileNode | null;
  onCloseFile: () => void;
}

const Header: React.FC<HeaderProps> = ({ selectedFile, onCloseFile }) => {
  return (
    <header className="flex bg-panel border-b border-border-base h-9 overflow-x-auto no-scrollbar">
      {selectedFile && (
        <div className="flex items-center px-3 bg-panel border-t border-t-accent-orange text-sm border-r border-border-base whitespace-nowrap">
          <span className="text-accent-blue text-[10px] mr-2">
            {selectedFile.extension ? selectedFile.extension.toUpperCase() : 'FILE'}
          </span>
          {selectedFile.name}
          <X
            size={14}
            className="ml-3 opacity-60 hover:bg-hover-bg rounded cursor-pointer"
            onClick={onCloseFile}
          />
        </div>
      )}
    </header>
  );
};

export default Header;
