import { visit } from "unist-util-visit";
import type { Plugin } from "unified";
import type { Root } from "mdast";

export const TerminalDirectivePlugin: Plugin<[], Root> = () => {
  return (tree) => {
    visit(tree, ["textDirective", "leafDirective", "containerDirective"], (node: any) => {
      const names = ["path", "command", "ready", "dim"];
      if (!names.includes(node.name)) return;

      const data = node.data || (node.data = {});
      
      const classMap: Record<string, string> = {
        path: "text-[#4ade80] font-mono leading-relaxed terminal-prefix-path",
        command: "text-white font-mono leading-relaxed terminal-prefix-command",
        ready: "text-white font-mono leading-relaxed terminal-prefix-ready",
        dim: "text-white/40 font-mono italic leading-relaxed",
      };

      data.hName = `terminal-${node.name}`;
      data.hProperties = {
        className: classMap[node.name] || "",
      };
    });
  };
};