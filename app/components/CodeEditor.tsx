import React from 'react';
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import Image from 'next/image';

interface CodeEditorProps {
  content: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ content }) => {
  return (
    <div className="h-full overflow-auto p-8 prose prose-invert max-w-none bg-panel no-scrollbar">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={(url) => (url.startsWith('tel:') ? url : defaultUrlTransform(url))}
        components={{
          h1: ({ node, ...props }: any) => <h1 className="text-2xl font-bold border-b border-border-base pb-2 mb-2" {...props} />,
          h2: ({ node, ...props }: any) => <h2 className="text-xl font-semibold mb-3" {...props} />,
          h3: ({ node, ...props }: any) => <h3 className="font-bold" {...props} />,
          p: ({ node, ...props }: any) => {
            const hasImage = React.Children.toArray(props.children).some(
              (child) =>
                React.isValidElement<{ src?: string }>(child) &&
                Boolean(child.props.src)
            );

            return hasImage
              ? <>{props.children}</>
              : <p className="mb-4 leading-relaxed text-muted-opaque" {...props}>{props.children}</p>
          },
          strong: ({ node, ...props }: any) => <strong className="text-accent-orange font-bold" {...props} />,
          li: ({ node, ...props }: any) => <li className="list-disc ml-6 mb-1" {...props} />,
          code: ({ node, ...props }: any) => <code className="bg-surface-muted px-1 rounded text-sm" {...props} />,
          a: ({ node, ...props }: any) => {
            const { href, ...rest } = props;
            if (!href) return <a {...props} />;
            return (
              <Link
                href={href}
                {...rest}
                className="text-accent-orange hover:underline underline-offset-4 transition-all"
                target="_blank"
                rel="noopener noreferrer"
              />
            );
          },
          img: ({ node, ...props }: any) => {
            return props?.src &&
              typeof props.src === 'string' && (
                <figure
                  className="relative flex justify-center max-h-screen max-w-full"
                >
                  <Image
                    src={props.src}
                    alt={props?.alt ? props.alt : ''}
                    sizes="100vw, 1176px"
                    className="w-auto h-auto"
                    width={0}
                    height={0}
                    priority={
                      !!(
                        props?.node?.position?.end?.offset &&
                        props?.node?.position?.end?.offset < 1500
                      )
                    }
                  />
                </figure>
              );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default CodeEditor;
