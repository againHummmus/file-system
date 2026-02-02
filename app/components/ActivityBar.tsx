import React from 'react';
import { Files, Search, GitBranch } from 'lucide-react';

interface ActivityBarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

const ActivityBar: React.FC<ActivityBarProps> = ({ isSidebarOpen, onToggleSidebar }) => {
  return (
    <nav className={`
      fixed inset-y-0 left-0 z-40 w-12 bg-panel border-r border-border-base flex-col items-center py-4 space-y-6 transition-transform duration-300
      md:relative md:translate-x-0 md:flex
      ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <Files size={24} className="opacity-100 hover:opacity-100" />
      <Search size={24} className="opacity-40 hover:opacity-100 transition-all" />
      <GitBranch size={24} className="opacity-40 hover:opacity-100 transition-all" />
    </nav>
  );
};

export default ActivityBar;
