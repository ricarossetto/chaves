import { Moon, Sun } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface ThemeControlProps {
  /** Icon and switch only, for the lock screen header. */
  compact?: boolean;
  className?: string;
}

/**
 * One switch for light and dark, plus the option to hand the choice back to
 * the computer. The switch always acts: flipping it while following the system
 * turns that into an explicit choice, and the checkbox clears with it.
 */
export function ThemeControl({ compact = false, className }: ThemeControlProps) {
  const { t } = useI18n();
  const { resolved, toggleDark, followSystem, setFollowSystem } = useTheme();
  const dark = resolved === "dark";
  const Icon = dark ? Moon : Sun;

  const control = (
    <Switch
      checked={dark}
      onCheckedChange={toggleDark}
      aria-label={t("Dark mode")}
      title={dark ? t("Dark") : t("Light")}
    />
  );

  if (compact) {
    return (
      <div className={cn("flex items-center gap-1.5", className)}>
        <Icon className="size-3.5 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
        {control}
      </div>
    );
  }

  return (
    <div className={cn("grid gap-2.5", className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Icon className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          {t("Theme")}
        </span>
        <span className="flex items-center gap-2">
          <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            {dark ? t("Dark") : t("Light")}
          </span>
          {control}
        </span>
      </div>
      <label className="flex items-center gap-2 text-[11px] leading-relaxed text-muted-foreground">
        <input
          type="checkbox"
          checked={followSystem}
          onChange={(event) => setFollowSystem(event.target.checked)}
          className="size-3.5 accent-[var(--primary)]"
        />
        {t("Follow computer theme")}
      </label>
    </div>
  );
}
