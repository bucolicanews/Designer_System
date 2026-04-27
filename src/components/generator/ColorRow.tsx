import { hexToHsl, hslStringToHex } from "@/lib/color";
import { Input } from "@/components/ui/input";

type Props = {
  label: string;
  hslValue: string;
  onChange: (hsl: string) => void;
};

export function ColorRow({ label, hslValue, onChange }: Props) {
  const hex = hslStringToHex(hslValue);
  return (
    <div className="flex items-center gap-3 group">
      <label className="relative h-10 w-10 rounded-lg border border-hairline overflow-hidden cursor-pointer shrink-0 transition-transform hover:scale-105"
             style={{ background: `hsl(${hslValue})` }}>
        <input
          type="color"
          value={hex}
          onChange={(e) => onChange(hexToHsl(e.target.value))}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </label>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium text-foreground/90">{label}</span>
          <span className="font-mono text-[10px] text-muted-foreground">{hex.toUpperCase()}</span>
        </div>
        <Input
          value={hslValue}
          onChange={(e) => onChange(e.target.value)}
          className="h-7 font-mono text-[11px] bg-surface-2 border-hairline"
          placeholder="H S% L%"
        />
      </div>
    </div>
  );
}
