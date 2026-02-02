import React from 'react';
import Folder from './Folder';

interface SidebarProps {
  isSidebarOpen: boolean;
  fileSystemData: FolderNode;
  selectedFile: FileNode | null;
  onFileClick: (file: FileNode) => void;
  onCloseSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  isSidebarOpen,
  fileSystemData,
  selectedFile,
  onFileClick,
  onCloseSidebar,
}) => {
  return (
    <>
      <aside className={`
        fixed inset-y-0 left-12 z-40 w-64 bg-panel border-r border-border-base overflow-y-auto transition-transform duration-300
        md:relative md:left-0 md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-[calc(100%+48px)]'}
      `}>
        <div className="p-3 text-[11px] uppercase tracking-tighter font-bold text-muted">Explorer</div>
        <Folder
          folder={fileSystemData}
          activeFileId={selectedFile?.id}
          onFileClick={onFileClick}
        />
      </aside>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onCloseSidebar}
        />
      )}
    </>
  );
};

export default Sidebar;
