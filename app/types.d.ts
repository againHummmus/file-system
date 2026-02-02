interface FileProps {
  file: FileNode;
  active: boolean;
  onClick: (f: FileNode) => void;
}

interface FolderProps {
  folder: FolderNode;
  activeFileId?: string;
  onFileClick: (f: FileNode) => void;
}

type FileType = 'ts' | 'tsx' | 'css' | 'json' | 'ico';

interface FileNode {
  id: string;
  name: string;
  isDefault: boolean;
  type: 'file';
  extension: FileType;
  content: string; 
}

interface FolderNode {
  id: string;
  name: string;
  type: 'folder';
  isOpen?: boolean;
  children: (FileNode | FolderNode)[];
}
