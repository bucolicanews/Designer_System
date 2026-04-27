import { Hexagon, Github, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  onExport: () => void;
  onGithub: () => void;
};
const text = "Acompanhe o desenvolvimento "
export function AppHeader({ onExport, onGithub }: Props) {
  return (
    <header className="sticky top-0 z-40 glass border-b border-hairline">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-accent rounded-lg blur-md opacity-60" />
            <div className="relative h-9 w-9 rounded-lg bg-gradient-accent flex items-center justify-center shadow-glow">
              <Hexagon className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
            </div>
          </div>
          <div className="flex flex-col leading-none">
    <span className="font-display text-lg font-bold tracking-tight" > JotaDesignerSystem </span>
            <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest">
              Design System Generator
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-2 border border-hairline">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
    <span className="text-xs text-muted-foreground" > { text } </span>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onGithub} className="gap-2 border-hairline bg-surface-2 hover:bg-surface-3">
            <Github className="h-4 w-4" />
            <span className="hidden sm:inline">GitHub</span>
          </Button>
    < Button  size = "sm" onClick = { onExport }  className = "gap-2 bg-gradient-accent text-primary-foreground hover:opacity-90 shadow-glow font-semibold" >
            <Download className="h-4 w-4" />
    <span className="hidden sm:inline" > Exportar </span>
          </Button>
        </div>
      </div>
    </header>
  );
}
