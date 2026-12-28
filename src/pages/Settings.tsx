import { appText } from "@/app/text";
import { usePageMeta } from "@/app/usePageMeta";
import { RadioGroup, Switch } from "@/design-system/components";
import { useGame } from "@/game/state/useGame";
import type { Settings as SettingsData } from "@/game/types";
import { SettingsProgress } from "./SettingsProgress";
import styles from "./pages.module.css";

export function Settings() {
  const text = appText.settings;
  usePageMeta(text.title, text.description);
  const { save, updateSettings } = useGame();
  const { settings } = save;

  return (
    <div className={styles.settings}>
      <h1 tabIndex={-1}>{text.title}</h1>

      <section aria-labelledby="display" className={styles.settingsGroup}>
        <h2 id="display">{text.display}</h2>
        <RadioGroup
          legend={text.theme}
          value={settings.theme}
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
          value={settings.reducedMotion}
          onValueChange={(value) =>
            updateSettings({
              reducedMotion: value as SettingsData["reducedMotion"],
            })
          }
          options={[
            { value: "system", label: text.motions.system },
            {
              value: "on",
              label: text.motions.on,
              description: text.motionHint,
            },
          ]}
        />
      </section>

      <section aria-labelledby="play" className={styles.settingsGroup}>
        <h2 id="play">{text.play}</h2>
        <Switch
          label={text.hideTimer}
          description={text.hideTimerHint}
          checked={settings.hideTimer}
          onCheckedChange={(hideTimer) => updateSettings({ hideTimer })}
        />
        <Switch
          label={text.unlockAll}
          description={text.unlockAllHint}
          checked={settings.unlockAll}
          onCheckedChange={(unlockAll) => updateSettings({ unlockAll })}
        />
      </section>

      <SettingsProgress />
    </div>
  );
}
