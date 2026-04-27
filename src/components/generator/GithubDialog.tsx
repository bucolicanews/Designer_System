import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Github, ExternalLink, KeyRound, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDS } from "@/lib/ds-store";
import {
  generateCSS,
  generateTailwindConfig,
  generateW3CTokens,
  generateSCSS,
  generateReadme,
} from "@/lib/exporters";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Props = { open: boolean; onOpenChange: (v: boolean) => void };

type Result = {
  success: boolean;
  repoUrl?: string;
  results?: { path: string; status: string; message?: string }[];
  error?: string;
};

export function GithubDialog({ open, onOpenChange }: Props) {
  const ds = useDS();
  const [token, setToken] = useState("");
  const [repo, setRepo] = useState("");
  const [branch, setBranch] = useState("main");
  const [basePath, setBasePath] = useState("design-system");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const buildFiles = () => [
    { path: "tokens.json", content: generateW3CTokens(ds) },
    { path: "index.css", content: generateCSS(ds) },
    { path: "tailwind.config.ts", content: generateTailwindConfig(ds) },
    { path: "_variables.scss", content: generateSCSS(ds) },
    { path: "README.md", content: generateReadme(ds) },
    { path: "design-system.json", content: JSON.stringify(ds, null, 2) },
  ];

  const handlePush = async () => {
    if (!token.trim() || !repo.trim()) {
      toast.error("Token e repositório são obrigatórios");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const { data, error } = await supabase.functions.invoke("github-push", {
        body: {
          token: token.trim(),
          repo: repo.trim(),
          branch: branch.trim() || "main",
          basePath: basePath.trim(),
          commitMessage: `chore(${ds.meta.name.toLowerCase().replace(/\s+/g, "-")}): update design system tokens`,
          files: buildFiles(),
        },
      });

      if (error) throw new Error(error.message);
      setResult(data as Result);
      if ((data as Result).success) {
        toast.success("Arquivos enviados para o GitHub!");
      } else {
        toast.error("Alguns arquivos falharam — veja os detalhes abaixo");
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Erro desconhecido";
      setResult({ success: false, error: msg });
      toast.error("Falha ao enviar para o GitHub");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg bg-surface-1 border-hairline">
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            <Github className="h-5 w-5" />
            Enviar para o GitHub
          </DialogTitle>
          <DialogDescription>
            Faça commit dos tokens direto em um repositório usando um Personal Access Token.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="rounded-lg border border-hairline bg-surface-2 p-3 text-xs">
            <div className="flex items-start gap-2">
              <KeyRound className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
              <div className="space-y-1">
                <p className="font-medium text-foreground">Como obter um token</p>
                <p className="text-muted-foreground">
                  GitHub → Settings → Developer settings → <strong>Personal access tokens (Fine-grained)</strong> → selecione o repo, permissão{" "}
                  <code className="font-mono text-primary">Contents: Read and write</code>.
                </p>
                <a
                  href="https://github.com/settings/tokens?type=beta"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  Criar token <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          <Field label="Personal Access Token">
            <Input
              type="password"
              placeholder="github_pat_..."
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="bg-surface-2 border-hairline font-mono text-xs"
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Repositório (owner/name)">
              <Input
                placeholder="acme/website"
                value={repo}
                onChange={(e) => setRepo(e.target.value)}
                className="bg-surface-2 border-hairline font-mono text-xs"
              />
            </Field>
            <Field label="Branch">
              <Input
                placeholder="main"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="bg-surface-2 border-hairline font-mono text-xs"
              />
            </Field>
          </div>

          <Field label="Pasta de destino (opcional)">
            <Input
              placeholder="design-system"
              value={basePath}
              onChange={(e) => setBasePath(e.target.value)}
              className="bg-surface-2 border-hairline font-mono text-xs"
            />
          </Field>

          <Button
            onClick={handlePush}
            disabled={loading}
            className="w-full gap-2 bg-gradient-accent text-primary-foreground hover:opacity-90 shadow-glow"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Github className="h-4 w-4" />}
            {loading ? "Enviando..." : "Fazer commit"}
          </Button>

          {result && (
            <div
              className={`rounded-lg border p-3 text-xs space-y-1.5 ${
                result.success
                  ? "border-primary/40 bg-primary/5"
                  : "border-destructive/40 bg-destructive/5"
              }`}
            >
              <div className="flex items-center gap-2 font-medium">
                {result.success ? (
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-destructive" />
                )}
                {result.success ? "Commit realizado!" : "Falha"}
              </div>
              {result.repoUrl && (
                <a
                  href={result.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary hover:underline inline-flex items-center gap-1"
                >
                  Abrir no GitHub <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {result.error && <p className="text-destructive font-mono text-[11px]">{result.error}</p>}
              {result.results && (
                <ul className="space-y-0.5 font-mono text-[11px]">
                  {result.results.map((r) => (
                    <li key={r.path} className={r.status === "error" ? "text-destructive" : "text-muted-foreground"}>
                      {r.status === "error" ? "✗" : "✓"} {r.path} <span className="opacity-60">({r.status})</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-medium text-foreground/90 mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}
