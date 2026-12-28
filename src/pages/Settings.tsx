import { appText } from "@/app/text";
import { usePageMeta } from "@/app/usePageMeta";
import { RadioGroup } from "@/design-system/components";
import { useGame } from "@/game/state/useGame";
import type { Settings as SettingsData } from "@/game/types";
import styles from "./pages.module.css";

export function Settings() {
  const text = appText.settings;
  usePageMeta(text.title, text.description);
  const { save, updateSettings } = useGame();

  return (
    <div className={styles.settings}>
      <h1 tabIndex={-1}>{text.title}</h1>
      <RadioGroup
        legend={text.theme}
        value={save.settings.theme}
        onValueChange={(value) =>
          updateSettings({ theme: value as SettingsData["theme"] })
        }
        options={[
          { value: "system", label: text.themes.system },
          { value: "light", label: text.themes.light },
          { value: "dark", label: text.themes.dark },
        ]}
      />
      <RadioGroup
        legend={text.motion}
        value={save.settings.reducedMotion}
        onValueChange={(value) =>
          updateSettings({
            reducedMotion: value as SettingsData["reducedMotion"],
          })
        }
        options={[
          { value: "system", label: text.motions.system },
          { value: "on", label: text.motions.on, description: text.motionHint },
        ]}
      />
    </div>
  );
}
