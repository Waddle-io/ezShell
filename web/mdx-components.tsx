import { CircleCheck, Download, SquareTerminal, Terminal } from "lucide-react";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import type { MDXComponents } from "mdx/types";

/** Touche de clavier : <Kbd>Alt</Kbd> */
function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded border border-b-2 border-fd-border bg-fd-card px-1.5 py-0.5 font-mono text-[0.85em] text-fd-foreground">
      {children}
    </kbd>
  );
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Tab,
    Tabs,
    Step,
    Steps,
    Kbd,
    // Icônes utilisées directement dans les pages (<Card icon={<Download />} />)
    CircleCheck,
    Download,
    SquareTerminal,
    Terminal,
    ...components,
  };
}

export const useMDXComponents = getMDXComponents;
