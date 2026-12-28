import { useRef, useState, type ChangeEvent } from "react";
import { summarizeProgress } from "@/app/progress";
import { appText } from "@/app/text";
import { Banner, Button, Modal } from "@/design-system/components";
import { useGame } from "@/game/state/useGame";
import type { SaveError } from "@/game/storage/parseSave";
import {
  MAX_IMPORT_LENGTH,
  parseImport,
  serializeSave,
} from "@/game/storage/transfer";
import type { SaveData } from "@/game/types";
import styles from "./pages.module.css";

type Message =
  | { tone: "success"; text: string }
  | { tone: "danger"; error: SaveError | "unreadable" };

/** Export, import and reset. */
export function SettingsProgress() {
  const text = appText.settings;
  const { save, levels, replaceSave, resetProgress } = useGame();
  const fileInput = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<Message | null>(null);
  const [isResetting, setIsResetting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  // Kept after closing, so the text does not change while the modal goes away.
  const [imported, setImported] = useState<SaveData | null>(null);

  const describe = (data: SaveData) => {
    const { done, stars } = summarizeProgress(levels, data);
    return text.summary(done, stars);
  };

  function exportProgress() {
    download(serializeSave(save), fileName(new Date()));
    setMessage({ tone: "success", text: text.exported });
  }

  async function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    setMessage(null);
    try {
      // Checked before reading, so a huge file can't freeze the page.
      const result =
        file.size > MAX_IMPORT_LENGTH
          ? ({ ok: false, error: "invalid" } as const)
          : parseImport(await file.text());
      if (result.ok) {
        setImported(result.save);
        setIsImporting(true);
      } else {
        setMessage({ tone: "danger", error: result.error });
      }
    } catch {
      setMessage({ tone: "danger", error: "unreadable" });
    }
    // Lets the player choose the same file again.
    input.value = "";
  }

  function confirmImport() {
    if (!imported) return;
    replaceSave(imported);
    setIsImporting(false);
    setMessage({ tone: "success", text: text.imported(describe(imported)) });
  }

  function confirmReset() {
    resetProgress();
    setIsResetting(false);
    setMessage({ tone: "success", text: text.resetDone });
  }

  return (
    <section aria-labelledby="progress" className={styles.settingsGroup}>
      <h2 id="progress">{text.progress}</h2>
      <p>{text.progressBody}</p>
      <div className={styles.actions}>
        <Button onClick={exportProgress}>{text.export}</Button>
        <Button onClick={() => fileInput.current?.click()}>
          {text.import}
        </Button>
        <Button
          variant="danger"
          onClick={() => {
            setMessage(null);
            setIsResetting(true);
          }}
        >
          {text.reset}
        </Button>
      </div>
      {/* The button above opens it, so it stays out of the way of keyboard and screen reader. */}
      <input
        ref={fileInput}
        type="file"
        accept=".json,application/json"
        aria-label={text.import}
        hidden
        onChange={(event) => void chooseFile(event)}
      />
      <div role="status" className={styles.settingsMessage}>
        {message?.tone === "success" && (
          <Banner tone="success">{message.text}</Banner>
        )}
        {message?.tone === "danger" && (
          <Banner tone="danger" title={text.importErrorTitle}>
            {text.importErrors[message.error]} {text.importUnchanged}
          </Banner>
        )}
      </div>

      <Modal
        open={isImporting}
        onOpenChange={setIsImporting}
        title={text.importConfirm.title}
        description={text.importConfirm.body}
        footer={
          <>
            <Button onClick={() => setIsImporting(false)}>{text.cancel}</Button>
            <Button variant="danger" onClick={confirmImport}>
              {text.importConfirm.confirm}
            </Button>
          </>
        }
      >
        {imported && (
          <div>
            <p>{text.importConfirm.file(describe(imported))}</p>
            <p>{text.importConfirm.now(describe(save))}</p>
          </div>
        )}
      </Modal>

      <Modal
        open={isResetting}
        onOpenChange={setIsResetting}
        title={text.resetConfirm.title}
        description={text.resetConfirm.body(describe(save))}
        footer={
          <>
            <Button onClick={() => setIsResetting(false)}>{text.cancel}</Button>
            <Button variant="danger" onClick={confirmReset}>
              {text.resetConfirm.confirm}
            </Button>
          </>
        }
      />
    </section>
  );
}

/** Local date, so the name matches the player's calendar. */
function fileName(date: Date): string {
  const parts = [date.getFullYear(), date.getMonth() + 1, date.getDate()];
  const day = parts.map((part) => String(part).padStart(2, "0")).join("-");
  return `design-system-game-${day}.json`;
}

function download(content: string, name: string) {
  const url = URL.createObjectURL(
    new Blob([content], { type: "application/json" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  // Safari still reads the address after the click.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
