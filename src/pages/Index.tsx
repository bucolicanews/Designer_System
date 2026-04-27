import { useState } from "react";
import { AppHeader } from "@/components/generator/AppHeader";
import { FormPanel } from "@/components/generator/FormPanel";
import { PreviewCanvas } from "@/components/generator/PreviewCanvas";
import { ExportDialog } from "@/components/generator/ExportDialog";
import { GithubDialog } from "@/components/generator/GithubDialog";

const Index = () => {
  const [exportOpen, setExportOpen] = useState(false);
  const [githubOpen, setGithubOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader onExport={() => setExportOpen(true)} onGithub={() => setGithubOpen(true)} />

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[420px_1fr] min-h-0">
        {/* Form panel */}
        <aside className="border-r border-hairline bg-surface-1/40 backdrop-blur-sm overflow-y-auto h-[calc(100vh-4rem)] lg:sticky lg:top-16">
          <FormPanel />
        </aside>

        {/* Preview */}
        <section className="relative overflow-y-auto h-[calc(100vh-4rem)]">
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

export default Index;
