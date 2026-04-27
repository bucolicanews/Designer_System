import { useState } from "react";
import { AppHeader } from "@/components/generator/AppHeader";
import { FormPanel } from "@/components/generator/FormPanel";
import { PreviewCanvas } from "@/components/generator/PreviewCanvas";
import { ExportDialog } from "@/components/generator/ExportDialog";
import { GithubDialog } from "@/components/generator/GithubDialog";
import { Sliders, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

const Index = () => {
  const [exportOpen, setExportOpen] = useState(false);
  const [githubOpen, setGithubOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<"form" | "preview">("form");

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader onExport={() => setExportOpen(true)} onGithub={() => setGithubOpen(true)} />

      {/* Mobile / tablet tab switcher (hidden on lg+) */}
      <div className="lg:hidden sticky top-16 z-30 glass border-b border-hairline px-4 py-2 flex gap-1">
        <TabButton active={mobileTab === "form"} onClick={() => setMobileTab("form")} icon={<Sliders className="h-3.5 w-3.5" />} label="Configurar" />
        <TabButton active={mobileTab === "preview"} onClick={() => setMobileTab("preview")} icon={<Eye className="h-3.5 w-3.5" />} label="Preview" />
      </div>

      <main className="flex-1 lg:grid lg:grid-cols-[420px_1fr] min-h-0">
        {/* Form panel */}
        <aside
          className={cn(
            "border-r border-hairline bg-surface-1/40 backdrop-blur-sm overflow-y-auto",
            "lg:h-[calc(100vh-4rem)] lg:sticky lg:top-16 lg:block",
            mobileTab === "form" ? "block" : "hidden"
          )}
        >
          <FormPanel />
        </aside>

        {/* Preview */}
        <section
          className={cn(
            "relative overflow-y-auto",
            "lg:h-[calc(100vh-4rem)] lg:block",
            mobileTab === "preview" ? "block" : "hidden"
          )}
        >
          <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
          <div className="relative">
            <PreviewCanvas />
          </div>
        </section>
      </main>

      <ExportDialog open={exportOpen} onOpenChange={setExportOpen} />
      <GithubDialog open={githubOpen} onOpenChange={setGithubOpen} />
    </div>
  );
};

function TabButton({
  active, onClick, icon, label,
}: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex-1 flex items-center justify-center gap-2 text-xs font-medium px-3 py-2 rounded-md transition-all",
        active
          ? "bg-gradient-accent text-primary-foreground shadow-glow"
          : "bg-surface-2 text-muted-foreground hover:text-foreground border border-hairline"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

export default Index;
