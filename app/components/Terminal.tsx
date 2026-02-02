import { TerminalDirectivePlugin } from '@/app/markdown/terminalDirective';
import React, { useEffect, useState } from 'react';
import Markdown from 'react-markdown';
import remarkDirective from 'remark-directive';
import { client } from '../sanityClient';

interface TerminalProps {
  fileSystemData: FolderNode;
}


const Terminal: React.FC<TerminalProps> = () => {
  const [terminalContent, setTerminalContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const IDE_DATA_QUERY = `
    *[_type == "terminal"][0] {
      "id": _id,
      "type": "terminal",
      content
    }
  `;

      const options = { next: { revalidate: 60 } };
      try {
        const response = await client.fetch(IDE_DATA_QUERY, {}, options);
        setTerminalContent(response.content);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <footer className="h-32 md:h-48 bg-panel border-t border-border-base p-3 font-mono text-[10px] md:text-xs overflow-hidden flex flex-col">
      <div className="flex gap-4 mb-2 text-muted border-b border-border-base pb-2">
        <span className="text-white border-b border-white px-1 uppercase">Terminal</span>
        <span className="hidden md:inline uppercase">Debug Console</span>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {loading ? (
          <div className="flex items-center gap-2 text-muted">
            <span className="w-2 h-4 bg-surface-muted animate-pulse" />
            <span>Initializing session...</span>
          </div>
        ) : (
            <Markdown
              remarkPlugins={[remarkDirective, TerminalDirectivePlugin]}
              components={{
                p({ children }: any) {
                  return <div className='overflow-y-auto custom-scrollbar flex flex-col gap-1'>{children}</div>;
                },
              }}
            >
              {terminalContent}
            </Markdown>
        )}
      </div>
    </footer>
  );
};

export default Terminal;
