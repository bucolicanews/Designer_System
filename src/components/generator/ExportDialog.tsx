import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Download, Copy, Check, FileJson, FileCode, Package } from "lucide-react";
import { useDS } from "@/lib/ds-store";
import {
  generateCSS,
  generateTailwindConfig,
  generateW3CTokens,
  generateSCSS,
  buildZip,
} from "@/lib/exporters";
import { saveAs } from "file-saver";
import { toast } from "sonner";

type Props = { open: boolean; onOpenChange: (v: boolean) => void };

export function ExportDialog({ open, onOpenChange }: Props) {
  const ds = useDS();
  const [copied, setCopied] = useState<string | null>(null);

  const tokens = generateW3CTokens(ds);
  const css = generateCSS(ds);
  const tw = generateTailwindConfig(ds);
  const scss = generateSCSS(ds);

  const copy = async (id: string, content: string) => {
    await navigator.clipboard.writeText(content);
    setCopied(id);
    toast.success("Copiado para o clipboard");
    setTimeout(() => setCopied(null), 1500);
  };

  const downloadZip = async () => {
    const blob = await buildZip(ds);
    const filename = `${ds.meta.name.toLowerCase().replace(/\s+/g, "-")}.zip`;
    saveAs(blob, filename);
    toast.success("ZIP baixado", { description: filename });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh] flex flex-col bg-surface-1 border-hairline">
        <DialogHeader>
          <DialogTitle className="font-display text-xl flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            Exportar {ds.meta.name}
          </DialogTitle>
          <DialogDescription>
            Baixe o pacote completo ou copie cada arquivo individualmente.
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2">
          <Button onClick={downloadZip} className="gap-2 bg-gradient-accent text-primary-foreground hover:opacity-90 shadow-glow">
            <Download className="h-4 w-4" />
            Baixar ZIP completo
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              const blob = new Blob([tokens], { type: "application/json" });
              saveAs(blob, "tokens.json");
            }}
            className="gap-2 border-hairline bg-surface-2"
          >
            <FileJson className="h-4 w-4" />
            tokens.json
          </Button>
        </div>

        <Tabs defaultValue="tokens" className="flex-1 flex flex-col min-h-0">
          <TabsList className="bg-surface-2 border border-hairline">
            <TabsTrigger value="tokens">tokens.json</TabsTrigger>
            <TabsTrigger value="css">index.css</TabsTrigger>
            <TabsTrigger value="tailwind">tailwind.config.ts</TabsTrigger>
            <TabsTrigger value="scss">_variables.scss</TabsTrigger>
          </TabsList>

          {[
            { id: "tokens", content: tokens, label: "tokens.json" },
            { id: "css", content: css, label: "index.css" },
            { id: "tailwind", content: tw, label: "tailwind.config.ts" },
            { id: "scss", content: scss, label: "_variables.scss" },
          ].map((t) => (
            <TabsContent key={t.id} value={t.id} className="flex-1 min-h-0 mt-3">
              <div className="relative h-full rounded-lg border border-hairline bg-[#0a0d14] overflow-hidden">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => copy(t.id, t.content)}
                  className="absolute top-2 right-2 z-10 gap-1.5 h-7 text-xs bg-surface-2 hover:bg-surface-3"
                >
                  {copied === t.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied === t.id ? "Copiado" : "Copiar"}
                </Button>
                <pre className="h-full overflow-auto p-4 text-xs font-mono text-foreground/80 leading-relaxed">
                  <code>{t.content}</code>
                </pre>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
