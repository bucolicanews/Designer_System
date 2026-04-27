import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { ChevronDown, Code2, Sliders } from "lucide-react";

type ShadowParts = {
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: string; // hex
  opacity: number; // 0-1
  inset: boolean;
};

const DEFAULT_PARTS: ShadowParts = {
  x: 0,
  y: 4,
  blur: 12,
  spread: 0,
  color: "#000000",
  opacity: 0.15,
  inset: false,
};

// Try to parse a single-layer "x y blur spread color" string. Falls back to defaults.
function parseShadow(css: string): ShadowParts {
  const s = css.trim();
  if (!s || s === "none") return { ...DEFAULT_PARTS };
  const inset = /\binset\b/.test(s);
  const cleaned = s.replace(/\binset\b/, "").trim();

  // Extract color (hsl(...), rgb(...), rgba(...), #hex, named)
  const colorMatch = cleaned.match(/(hsla?\([^)]+\)|rgba?\([^)]+\)|#[0-9a-fA-F]{3,8})/);
  const colorStr = colorMatch?.[0] ?? "rgba(0,0,0,0.15)";
  const numsPart = cleaned.replace(colorStr, "").trim();
  const nums = numsPart.match(/-?\d+\.?\d*/g)?.map(Number) ?? [];
  const [x = 0, y = 4, blur = 12, spread = 0] = nums;

  // Try to extract opacity from the color
  let opacity = DEFAULT_PARTS.opacity;
  let hex = "#000000";
  const rgba = colorStr.match(/rgba?\(([^)]+)\)/);
  const hsla = colorStr.match(/hsla?\(([^)]+)\)/);
  if (rgba) {
    const parts = rgba[1].split(/[, \s/]+/).filter(Boolean);
    const [r, g, b, a] = parts.map(Number);
    if (!Number.isNaN(r)) hex = rgbToHex(r, g, b);
    if (parts.length >= 4 && !Number.isNaN(a)) opacity = a;
  } else if (hsla) {
    const parts = hsla[1].split(/[, \s/]+/).filter(Boolean);
    const a = parts.find((p) => p.includes("%") === false && Number(p) <= 1 && Number(p) >= 0);
    if (a !== undefined) opacity = Number(a);
    // keep default hex; user can tweak via picker
  } else if (colorStr.startsWith("#")) {
    hex = colorStr.length === 4
      ? "#" + [...colorStr.slice(1)].map((c) => c + c).join("")
      : colorStr.slice(0, 7);
  }

  return { x, y, blur, spread, color: hex, opacity, inset };
}

function rgbToHex(r: number, g: number, b: number) {
  const h = (n: number) => n.toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function buildShadow(p: ShadowParts) {
  const { r, g, b } = hexToRgb(p.color);
  const a = Math.round(p.opacity * 1000) / 1000;
  return `${p.inset ? "inset " : ""}${p.x}px ${p.y}px ${p.blur}px ${p.spread}px rgba(${r}, ${g}, ${b}, ${a})`;
}

const PRESETS: { name: string; value: string }[] = [
  { name: "None", value: "none" },
  { name: "Soft", value: "0px 1px 2px 0px rgba(0, 0, 0, 0.05)" },
  { name: "Subtle", value: "0px 2px 4px 0px rgba(0, 0, 0, 0.08)" },
  { name: "Card", value: "0px 4px 12px 0px rgba(0, 0, 0, 0.1)" },
  { name: "Lifted", value: "0px 10px 24px -6px rgba(0, 0, 0, 0.15)" },
  { name: "Float", value: "0px 20px 40px -12px rgba(0, 0, 0, 0.25)" },
  { name: "Inner", value: "inset 0px 2px 4px 0px rgba(0, 0, 0, 0.1)" },
  { name: "Sharp", value: "4px 4px 0px 0px rgba(0, 0, 0, 1)" },
];

type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
};

export function ShadowEditor({ label, value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const [parts, setParts] = useState<ShadowParts>(() => parseShadow(value));

  // Re-sync if external value changes (e.g. preset / reset)
  useEffect(() => {
    setParts(parseShadow(value));
  }, [value]);

  const update = (patch: Partial<ShadowParts>) => {
    const next = { ...parts, ...patch };
    setParts(next);
    onChange(buildShadow(next));
  };

  return (
    <div className="rounded-lg border border-hairline bg-surface-2 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-surface-3 transition-colors"
      >
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground w-10 text-left">
          {label}
        </span>
        <div
          className="h-7 w-12 rounded-md bg-card flex-shrink-0"
          style={{ boxShadow: value }}
        />
        <span className="flex-1 text-left font-mono text-[10px] text-muted-foreground truncate">
          {value || "none"}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="border-t border-hairline p-3 space-y-3 bg-surface-1/50">
          {/* Presets */}
          <div>
            <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-2">
              Presets
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => onChange(p.value)}
                  className={`text-[10px] font-medium px-2 py-1 rounded-md border transition-colors ${
                    value === p.value
                      ? "border-primary/60 bg-primary/10 text-primary"
                      : "border-hairline bg-surface-2 hover:bg-surface-3"
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Mode toggle */}
          <div className="flex gap-1 p-0.5 rounded-md bg-surface-2 border border-hairline w-fit">
            <button
              type="button"
              onClick={() => setAdvanced(false)}
              className={`text-[10px] font-medium px-2 py-1 rounded flex items-center gap-1 ${
                !advanced ? "bg-primary/15 text-primary" : "text-muted-foreground"
              }`}
            >
              <Sliders className="h-3 w-3" /> Visual
            </button>
            <button
              type="button"
              onClick={() => setAdvanced(true)}
              className={`text-[10px] font-medium px-2 py-1 rounded flex items-center gap-1 ${
                advanced ? "bg-primary/15 text-primary" : "text-muted-foreground"
              }`}
            >
              <Code2 className="h-3 w-3" /> CSS
            </button>
          </div>

          {!advanced ? (
            <div className="space-y-2.5">
              <SmallSlider label="X" value={parts.x} min={-40} max={40} onChange={(v) => update({ x: v })} />
              <SmallSlider label="Y" value={parts.y} min={-40} max={60} onChange={(v) => update({ y: v })} />
              <SmallSlider label="Blur" value={parts.blur} min={0} max={80} onChange={(v) => update({ blur: v })} />
              <SmallSlider label="Spread" value={parts.spread} min={-20} max={20} onChange={(v) => update({ spread: v })} />

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground w-12">
                  Cor
                </span>
                <input
                  type="color"
                  value={parts.color}
                  onChange={(e) => update({ color: e.target.value })}
                  className="h-7 w-10 rounded border border-hairline bg-transparent cursor-pointer"
                />
                <Input
                  value={parts.color}
                  onChange={(e) => update({ color: e.target.value })}
                  className="h-7 bg-surface-2 border-hairline font-mono text-[11px] flex-1"
                />
              </div>

              <SmallSlider
                label="Opac."
                value={Math.round(parts.opacity * 100)}
                min={0}
                max={100}
                unit="%"
                onChange={(v) => update({ opacity: v / 100 })}
              />

              <label className="flex items-center gap-2 text-[11px] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={parts.inset}
                  onChange={(e) => update({ inset: e.target.checked })}
                  className="accent-primary"
                />
                <span className="text-foreground/80">Inset (sombra interna)</span>
              </label>
            </div>
          ) : (
            <Input
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="bg-surface-2 border-hairline font-mono text-[11px] h-8"
              placeholder="0px 4px 12px 0px rgba(0,0,0,0.1)"
            />
          )}
        </div>
      )}
    </div>
  );
}

function SmallSlider({
  label,
  value,
  min,
  max,
  unit = "px",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground w-12">
        {label}
      </span>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={1}
        onValueChange={(v) => onChange(v[0])}
        className="flex-1"
      />
      <span className="font-mono text-[10px] text-primary w-10 text-right">
        {value}
        {unit}
      </span>
    </div>
  );
}
