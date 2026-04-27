import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Github, ExternalLink, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = { open: boolean; onOpenChange: (v: boolean) => void };

export function GithubDialog({ open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-surface-1 border-hairline">
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            <Github className="h-5 w-5" />
            Enviar para o GitHub
          </DialogTitle>
          <DialogDescription>
            Para fazer commit direto no seu repositório, precisamos ativar o backend (Lovable Cloud) e configurar o GitHub OAuth.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 text-sm">
          <div className="rounded-lg border border-hairline bg-surface-2 p-3">
            <div className="flex items-start gap-2">
              <Lock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">Próximos passos</p>
                <ol className="mt-1.5 space-y-1 text-xs text-muted-foreground list-decimal pl-4">
                  <li>Ativar Lovable Cloud (autenticação + edge functions).</li>
                  <li>Criar um GitHub OAuth App e armazenar o token.</li>
                  <li>Edge function que cria/atualiza arquivos no repo escolhido.</li>
                </ol>
              </div>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Por enquanto, baixe o ZIP e descompacte na raiz do seu repositório, ou peça no chat para
            <span className="text-foreground font-medium"> "ativar a integração GitHub"</span>.
          </p>

          <Button
            variant="outline"
            className="w-full gap-2 border-hairline bg-surface-2"
            asChild
          >
            <a href="https://docs.github.com/en/rest/repos/contents" target="_blank" rel="noreferrer">
              GitHub Contents API
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
