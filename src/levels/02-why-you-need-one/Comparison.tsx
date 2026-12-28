import { VisuallyHidden } from "@/design-system/components";
import { Plank } from "@/plank/Plank";
import { HiddenPlaces, MiniScreen } from "./BrandScreens";
import { comparisonText, sceneText, screens } from "./content";
import styles from "./BrandScreens.module.css";

/** Every place with the brand color in Result. A picture: nothing can be pressed. */
function Comparison({ isNew }: { isNew: boolean }) {
  const text = isNew ? comparisonText.after : comparisonText.before;
  return (
    <figure aria-label={text.scene}>
      <Plank
        data-simulation=""
        aria-hidden="true"
        inert
        className={styles.root}
      >
        <div className={styles.grid}>
          {screens.map((screen, index) => (
            <MiniScreen
              key={screen.name}
              screen={screen}
              index={index}
              isNew={isNew}
            />
          ))}
        </div>
        <HiddenPlaces isNew={isNew} oldText={sceneText.waiting} compact />
      </Plank>
      <VisuallyHidden>
        <figcaption>{text.description}</figcaption>
      </VisuallyHidden>
    </figure>
  );
}

export const Before = () => <Comparison isNew={false} />;
export const After = () => <Comparison isNew />;
