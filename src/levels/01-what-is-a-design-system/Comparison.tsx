import { VisuallyHidden } from "@/design-system/components";
import { Plank } from "@/plank/Plank";
import { comparisonText, newPage, pages, sharedShape } from "./content";
import { PageBody } from "./SavePages";
import styles from "./SavePages.module.css";

/** The four Save pages in Result. A picture: nothing in it can be pressed. */
function Comparison({ fixed }: { fixed: boolean }) {
  const text = fixed ? comparisonText.after : comparisonText.before;
  return (
    <figure aria-label={text.scene}>
      <Plank
        data-simulation=""
        aria-hidden="true"
        inert
        className={styles.plank}
      >
        <div className={styles.pages}>
          {[...pages, newPage].map((page) => (
            <div key={page.id} className={styles.page}>
              <PageBody
                name={page.name}
                look={
                  fixed
                    ? { ...sharedShape, label: page.specificLabel }
                    : { ...page.start, label: page.teamLabel }
                }
              />
            </div>
          ))}
        </div>
      </Plank>
      <VisuallyHidden>
        <figcaption>{text.description}</figcaption>
      </VisuallyHidden>
    </figure>
  );
}

export const Before = () => <Comparison fixed={false} />;
export const After = () => <Comparison fixed />;
