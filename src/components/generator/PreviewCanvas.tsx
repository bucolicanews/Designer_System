import { useDS, type DesignSystem, type ColorTokens } from "@/lib/ds-store";
import { getTypeScale, getSpacingScale } from "@/lib/exporters";
import { AlignJustify, Leaf } from "lucide-react";
import { useMemo } from "react";
import { text } from "stream/consumers";

/**
 * Live preview rendered in a scoped container that injects the user's tokens
 * as CSS variables, then renders sample components using inline styles
 * (avoiding any conflict with the app's own Tailwind theme).
 */
export function PreviewCanvas() {
  const ds = useDS();
  const c = ds.colors;
  const type = useMemo(() => getTypeScale(ds.typography.baseSize, ds.typography.scale), [ds.typography]);
  const spacing = useMemo(() => getSpacingScale(ds.spacing.base, ds.spacing.steps), [ds.spacing]);

  const styleVars = {
    "--ds-background": c.background,
    "--ds-foreground": c.foreground,
    "--ds-font-body": `"${ds.typography.fontBody}", system-ui, sans-serif`,
    "--ds-font-display": `"${ds.typography.fontDisplay}", system-ui, sans-serif`,
    "--ds-font-mono": `"${ds.typography.fontMono}", ui-monospace, monospace`,
  } as React.CSSProperties;

  const card: React.CSSProperties = {
    background: `hsl(${c.card})`,
    color: `hsl(${c.cardForeground})`,
    border: `1px solid hsl(${c.border})`,
    borderRadius: ds.radius.lg,
    boxShadow: ds.shadows.md,
  };

  return (
    <div
      className="ds-preview min-h-full"
  style = {{
    justifcontent: "center",
      AlignJustify: "center",
        textAlign: "center",...styleVars, fontFamily: `"${ds.typography.fontBody}", sans-serif`
  }
}
    >
      <div className="p-8 space-y-8 max-w-4xl mx-auto">
        {/* HERO */}
        <div style={card} className="p-8 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(600px 300px at 0% 0%, hsl(${c.primary} / 0.4), transparent 60%), radial-gradient(500px 250px at 100% 100%, hsl(${c.accent} / 0.3), transparent 60%)`,
            }}
          />
          <div className="relative">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-medium"
              style={{
                background: `hsl(${c.primary} / 0.12)`,
                color: `hsl(${c.primary})`,
                borderRadius: ds.radius.full,
                border: `1px solid hsl(${c.primary} / 0.3)`,
                fontFamily: `"${ds.typography.fontMono}"`,
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: `hsl(${c.primary})` }} />
              {ds.meta.name}
            </div>
  < h2  style = {{ 
                fontFamily: `"${ds.typography.fontDisplay}"`,
                fontSize: `${type["4xl"]}px`,
                fontWeight: ds.typography.weightHeading,
                lineHeight: 1.1,
                letterSpacing: `${ds.typography.letterSpacing}em`,
    color: `hsl(${c.foreground})`, 

        }}
            >
              Componentes feitos para escalar.
            </h2>
            <p
              style={{
                fontSize: `${type.lg}px`,
                lineHeight: ds.typography.lineHeight,
    color: `hsl(${c.mutedForeground})`,
    fontFamily: `"${ds.typography.fontMono}"`,


              }}
            >
              {ds.meta.description}
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <button
                style={{
                  background: `hsl(${c.primary})`,
                  color: `hsl(${c.primaryForeground})`,
                  borderRadius: ds.radius.md,
                  padding: `${spacing[3]}px ${spacing[5]}px`,
                  fontWeight: 600,
                  boxShadow: ds.shadows.glow,
                  fontSize: `${type.sm}px`,
                }}
              >
                Começar agora
              </button>
              <button
                style={{
                  background: `hsl(${c.secondary})`,
                  color: `hsl(${c.secondaryForeground})`,
                  borderRadius: ds.radius.md,
                  padding: `${spacing[3]}px ${spacing[5]}px`,
                  fontWeight: 600,
                  border: `1px solid hsl(${c.border})`,
                  fontSize: `${type.sm}px`,
                }}
              >
                Documentação
              </button>
            </div>
          </div>
        </div>

        {/* TYPE SCALE */}
        <Section title="Escala tipográfica" c={c} type={type} ds={ds}>
          <div style={card} className="p-6 space-y-3">
            {(["4xl", "3xl", "2xl", "xl", "lg", "base", "sm"] as const).map((k) => (
              <div key={k} className="flex items-baseline gap-4 border-b last:border-0 pb-2 last:pb-0" style={{ borderColor: `hsl(${c.border})` }}>
                <span style={{ fontFamily: `"${ds.typography.fontMono}"`, fontSize: 11, color: `hsl(${c.mutedForeground})`, width: 40 }}>{k}</span>
                <span
                  style={{
                    fontFamily: k === "4xl" || k === "3xl" ? `"${ds.typography.fontDisplay}"` : `"${ds.typography.fontBody}"`,
                    fontSize: `${type[k]}px`,
                    fontWeight: k === "4xl" || k === "3xl" ? ds.typography.weightHeading : ds.typography.weightBody,
                    lineHeight: 1.2,
                    letterSpacing: `${ds.typography.letterSpacing}em`,
                  }}
                >
              Jota Design System 
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* COLORS */}
        <Section title="Tokens de cor" c={c} type={type} ds={ds}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(Object.keys(c) as (keyof typeof c)[]).map((k) => (
              <div key={k} style={card} className="p-3">
                <div
                  className="h-12 mb-2"
                  style={{ background: `hsl(${c[k]})`, borderRadius: ds.radius.sm, border: `1px solid hsl(${c.border})` }}
                />
                <div style={{ fontSize: 11, fontWeight: 600 }}>{k}</div>
                <div style={{ fontFamily: `"${ds.typography.fontMono}"`, fontSize: 10, color: `hsl(${c.mutedForeground})` }}>
                  {c[k]}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* COMPONENTS */}
        <Section title="Componentes" c={c} type={type} ds={ds}>
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Card */}
            <div style={card} className="p-5">
              <div style={{ fontSize: type.lg, fontWeight: ds.typography.weightHeading, fontFamily: `"${ds.typography.fontDisplay}"` }}>
                Card title
              </div>
              <p style={{ fontSize: type.sm, color: `hsl(${c.mutedForeground})`, marginTop: 6 }}>
                Esta é uma descrição usando seus tokens.
              </p>
              <div className="flex gap-2 mt-4">
                {["primary", "secondary", "accent", "destructive"].map((k) => (
                  <span
                    key={k}
                    style={{
                      fontSize: 10,
                      fontFamily: `"${ds.typography.fontMono}"`,
                      padding: "3px 8px",
                      borderRadius: ds.radius.full,
                      background: `hsl(${(c as any)[k]} / 0.15)`,
                      color: `hsl(${(c as any)[k]})`,
                      border: `1px solid hsl(${(c as any)[k]} / 0.3)`,
                    }}
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>

            {/* Input */}
            <div style={card} className="p-5">
              <label style={{ fontSize: type.sm, fontWeight: 500 }}>Email</label>
              <input
                placeholder="you@example.com"
                style={{
                  display: "block",
                  width: "100%",
                  marginTop: 6,
                  padding: `${spacing[2]}px ${spacing[3]}px`,
                  background: `hsl(${c.input} / 0.4)`,
                  border: `1px solid hsl(${c.border})`,
                  borderRadius: ds.radius.md,
                  fontSize: type.sm,
                  color: `hsl(${c.foreground})`,
                  outline: "none",
                }}
              />
              <button
                style={{
                  marginTop: spacing[3],
                  background: `hsl(${c.accent})`,
                  color: `hsl(${c.accentForeground})`,
                  borderRadius: ds.radius.md,
                  padding: `${spacing[2]}px ${spacing[4]}px`,
                  fontSize: type.sm,
                  fontWeight: 600,
                  width: "100%",
                  boxShadow: ds.shadows.sm,
                }}
              >
                Continuar
              </button>
            </div>
          </div>
        </Section>

        {/* SHADOWS */}
        <Section title="Elevações" c={c} type={type} ds={ds}>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {(["sm", "md", "lg", "xl", "glow"] as const).map((k) => (
              <div
                key={k}
                style={{
                  background: `hsl(${c.card})`,
                  borderRadius: ds.radius.lg,
                  boxShadow: ds.shadows[k],
                  padding: spacing[4],
                  textAlign: "center",
                  fontSize: 11,
                  fontFamily: `"${ds.typography.fontMono}"`,
                  border: `1px solid hsl(${c.border})`,
                }}
              >
                {k}
              </div>
            ))}
          </div>
        </Section>

        {/* RADIUS */}
        <Section title="Radius" c={c} type={type} ds={ds}>
          <div className="flex flex-wrap gap-3">
            {(["none", "sm", "md", "lg", "xl", "full"] as const).map((k) => (
              <div key={k} className="text-center">
                <div
                  className="h-16 w-16"
                  style={{
                    background: `hsl(${c.primary} / 0.15)`,
                    border: `1px solid hsl(${c.primary} / 0.4)`,
                    borderRadius: k === "full" ? 9999 : ds.radius[k],
                  }}
                />
                <div style={{ fontSize: 10, fontFamily: `"${ds.typography.fontMono}"`, marginTop: 4, color: `hsl(${c.mutedForeground})` }}>
                  {k}
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({
  title, children, c, ds,
}: {
  title: string; children: React.ReactNode;
  c: ColorTokens;
  type: ReturnType<typeof getTypeScale>;
  ds: DesignSystem;
}) {
  return (
    <div>
      <h2
        style={{
          fontFamily: `"${ds.typography.fontMono}"`,
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: "0.15em",
          color: `hsl(${c.mutedForeground})`,
          marginBottom: 12,
        }}
      >
        — {title}
      </h2>
      {children}
    </div>
  );
}
