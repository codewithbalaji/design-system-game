import { useState } from "react";
import { Button, Banner, RadioGroup } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { Continue } from "@/game/interactions/Answer";
import { FivePages } from "./FivePages";
import { Simulation } from "./Simulation";
import {
  EDITS,
  editText as text,
  pages,
  styleOptions,
  type ButtonStyle,
} from "./content";
import { MiniButton, sharedLook } from "./pieces";
import styles from "./EditAtom.module.css";

const doneText = text.done(pages.length * EDITS.length);

/** Any style is fine. The point is that one save reaches every page. */
export function EditAtom({ onSolved }: { onSolved: () => void }) {
  const announce = useAnnounce();
  const [style, setStyle] = useState<ButtonStyle | null>(null);
  const [saved, setSaved] = useState(false);
  const pageLook = sharedLook(saved && style ? style : "gray");
  const chosen = styleOptions.find((option) => option.value === style);

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={
        <Simulation
          label={text.sceneLabel}
          description={saved && chosen ? text.after(chosen.label) : text.before}
        >
          <div className={styles.atom}>
            <span>{text.atom}</span>
            <MiniButton look={sharedLook(style ?? "gray")} />
          </div>
          <FivePages looks={pages.map(() => pageLook)} />
        </Simulation>
      }
      controls={
        <>
          <RadioGroup
            legend={text.legend}
            options={styleOptions}
            value={style}
            disabled={saved}
            onValueChange={(value) => setStyle(value as ButtonStyle)}
          />
          {saved ? (
            <>
              <Banner tone="success">{doneText}</Banner>
              <Continue onClick={onSolved} />
            </>
          ) : (
            <Button
              variant="primary"
              disabled={!style}
              onClick={() => {
                setSaved(true);
                announce(doneText);
              }}
            >
              {text.save}
            </Button>
          )}
        </>
      }
    />
  );
}
