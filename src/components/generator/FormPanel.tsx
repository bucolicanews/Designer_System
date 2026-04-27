import { useDS } from "@/lib/ds-store";
import { FormSection } from "./FormSection";
import { ColorRow } from "./ColorRow";
import { SliderRow } from "./SliderRow";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RotateCcw, Palette, Type, Ruler, Square, Layers, Tag } from "lucide-react";

const FONTS = [
  "Inter",
  "Space Grotesk",
  "DM Sans",
  "Manrope",
  "Sora",
  "IBM Plex Sans",
  "Geist",
  "Playfair Display",
  "JetBrains Mono",
];

const PRESET_PALETTES = [
  { name: "Vercel", primary: "0 0% 9%", accent: "221 83% 53%" },
  { name: "Linear", primary: "248 39% 39%", accent: "262 83% 58%" },
  { name: "Stripe", primary: "252 95% 60%", accent: "190 95% 50%" },
  { name: "Emerald", primary: "158 84% 39%", accent: "200 95% 50%" },
  { name: "Sunset", primary: "20 90% 55%", accent: "340 82% 60%" },
];

export function FormPanel() {
  const ds = useDS();

  return (
    <div className="space-y-4 p-5 pb-32">
      <FormSection number="01" title="Marca" description="Identifique seu design system">
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-foreground/90 mb-1.5 block">Nome</label>
            <Input
              value={ds.meta.name}
              onChange={(e) => ds.setMeta({ name: e.target.value })}
              className="bg-surface-2 border-hairline"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-foreground/90 mb-1.5 block">Descrição</label>
            <Textarea
              value={ds.meta.description}
              onChange={(e) => ds.setMeta({ description: e.target.value })}
              className="bg-surface-2 border-hairline min-h-[60px] text-sm"
              rows={2}
            />
          </div>
        </div>
      </FormSection>

      <FormSection number="02" title="Cores" description="Defina a paleta semântica em HSL">
        <div className="flex flex-wrap gap-1.5 mb-2">
          {PRESET_PALETTES.map((p) => (
            <button
              key={p.name}
              onClick={() => {
                ds.setColor("primary", p.primary);
                ds.setColor("accent", p.accent);
                ds.setColor("ring", p.primary);
              }}
              className="text-[11px] font-medium px-2.5 py-1 rounded-md border border-hairline bg-surface-2 hover:bg-surface-3 hover:border-primary/40 transition-colors flex items-center gap-1.5"
            >
              <span className="flex">
                <span className="h-2.5 w-2.5 rounded-l-sm" style={{ background: `hsl(${p.primary})` }} />
                <span className="h-2.5 w-2.5 rounded-r-sm" style={{ background: `hsl(${p.accent})` }} />
              </span>
              {p.name}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-2.5">
          {(Object.keys(ds.colors) as (keyof typeof ds.colors)[]).map((k) => (
            <ColorRow
              key={k}
              label={k}
              hslValue={ds.colors[k]}
              onChange={(v) => ds.setColor(k, v)}
            />
          ))}
        </div>
      </FormSection>

      <FormSection number="03" title="Tipografia" description="Famílias e escala modular">
        <div className="space-y-3">
          {(["fontDisplay", "fontBody", "fontMono"] as const).map((field) => (
            <div key={field}>
              <label className="text-xs font-medium text-foreground/90 mb-1.5 block">
                {field === "fontDisplay" ? "Display" : field === "fontBody" ? "Body" : "Mono"}
              </label>
              <Select
                value={ds.typography[field]}
                onValueChange={(v) => ds.setTypography({ [field]: v })}
              >
                <SelectTrigger className="bg-surface-2 border-hairline">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONTS.map((f) => (
                    <SelectItem key={f} value={f} style={{ fontFamily: f }}>
                      {f}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
          <SliderRow label="Tamanho base" value={ds.typography.baseSize} min={12} max={20} unit="px"
            onChange={(v) => ds.setTypography({ baseSize: v })} />
          <SliderRow label="Escala modular" value={ds.typography.scale} min={1.1} max={1.6} step={0.05}
            onChange={(v) => ds.setTypography({ scale: v })} />
          <SliderRow label="Line height" value={ds.typography.lineHeight} min={1.2} max={2} step={0.05}
            onChange={(v) => ds.setTypography({ lineHeight: v })} />
          <SliderRow label="Letter spacing" value={ds.typography.letterSpacing} min={-0.05} max={0.1} step={0.005} unit="em"
            onChange={(v) => ds.setTypography({ letterSpacing: v })} />
          <div className="grid grid-cols-2 gap-3">
            <SliderRow label="Peso body" value={ds.typography.weightBody} min={300} max={700} step={100}
              onChange={(v) => ds.setTypography({ weightBody: v })} />
            <SliderRow label="Peso heading" value={ds.typography.weightHeading} min={400} max={900} step={100}
              onChange={(v) => ds.setTypography({ weightHeading: v })} />
          </div>
        </div>
      </FormSection>

      <FormSection number="04" title="Espaçamento" description="Grid base × passos">
        <div className="grid grid-cols-2 gap-4">
          <SliderRow label="Base" value={ds.spacing.base} min={2} max={8} unit="px"
            onChange={(v) => ds.setSpacing({ base: v })} />
          <SliderRow label="Passos" value={ds.spacing.steps} min={6} max={24}
            onChange={(v) => ds.setSpacing({ steps: v })} />
        </div>
      </FormSection>

      <FormSection number="05" title="Border Radius">
        <div className="space-y-3">
          {(["sm", "md", "lg", "xl"] as const).map((k) => (
            <SliderRow key={k} label={k.toUpperCase()} value={ds.radius[k]} min={0} max={32} unit="px"
              onChange={(v) => ds.setRadius({ [k]: v })} />
          ))}
        </div>
      </FormSection>

      <FormSection number="06" title="Sombras" description="Edite as elevações em CSS puro">
        {(["sm", "md", "lg", "xl", "glow"] as const).map((k) => (
          <div key={k}>
            <label className="text-xs font-medium text-foreground/90 mb-1.5 block uppercase font-mono">{k}</label>
            <Input
              value={ds.shadows[k]}
              onChange={(e) => ds.setShadow(k, e.target.value)}
              className="bg-surface-2 border-hairline font-mono text-[11px] h-8"
            />
          </div>
        ))}
      </FormSection>

      <Button
        variant="outline"
        size="sm"
        onClick={ds.reset}
        className="w-full gap-2 border-hairline bg-surface-2 hover:bg-surface-3 text-muted-foreground hover:text-foreground"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Restaurar padrão
      </Button>
    </div>
  );
}
