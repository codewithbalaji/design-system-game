import { Check } from "lucide-react";
import { useId, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Banner, Button, Icon } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { Continue, FeedbackBanner } from "./Answer";
import { interactionText } from "./text";
import type { Feedback, SortIntoGroupsProps } from "./types";
import { useShuffled } from "./useShuffled";
import styles from "./interactions.module.css";

const text = interactionText.sort;

/** The last placement, shown in the group it was about. No feedback: nothing was selected. */
interface Attempt {
  group: string;
  itemId?: string;
  feedback?: Feedback;
}

/**
 * When to use: sorting many items into a few groups, when seeing them together
 * helps. Each placement is checked at once. Wrong ones keep the item selected.
 */
export function SortIntoGroups({
  legend,
  items,
  groups,
  check,
  onMistake,
  onSolved,
  onPlaced,
  renderItem,
  shuffle = true,
}: SortIntoGroupsProps) {
  const id = useId();
  const announce = useAnnounce();
  const shown = useShuffled(items, shuffle);
  const [selected, setSelected] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [missed, setMissed] = useState<string[]>([]);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());

  const remaining = shown.filter((item) => !(item.id in placed));
  const done = remaining.length === 0;

  function select(itemId: string) {
    setSelected(selected === itemId ? null : itemId);
    setAttempt(null);
  }

  function place(group: string, event: MouseEvent) {
    if (selected === null) {
      setAttempt({ group });
      announce(text.pickFirst);
      return;
    }
    const feedback = check(selected, group);
    const title = feedback.correct
      ? interactionText.right
      : interactionText.wrong;

    if (!feedback.correct) {
      const repeated = attempt?.itemId === selected && attempt.group === group;
      setAttempt({ group, itemId: selected, feedback });
      announce(`${title}. ${feedback.text}`);
      if (repeated) return;
      setMissed((ids) => [...new Set([...ids, selected])]);
      onMistake();
      return;
    }

    const index = remaining.findIndex((item) => item.id === selected);
    const next = remaining[index + 1] ?? remaining[index - 1];
    flushSync(() => {
      setPlaced({ ...placed, [selected]: group });
      setSelected(null);
      setAttempt({ group, itemId: selected, feedback });
    });
    announce(
      next
        ? `${title}. ${feedback.text} ${text.remaining(remaining.length - 1)}.`
        : `${title}. ${feedback.text}`,
    );
    // Saves a trip back through the groups. With a mouse or finger the page
    // stays where it is.
    if (next) {
      buttons.current.get(next.id)?.focus({ preventScroll: event.detail > 0 });
    }
    onPlaced?.(selected, group);
  }

  return (
    <div role="group" aria-labelledby={`${id}-legend`} className={styles.root}>
      <p id={`${id}-legend`} className={styles.legend}>
        {legend}
      </p>

      {!done && (
        <div className={styles.options}>
          <div className={styles.row}>
            <p id={`${id}-items`} className={styles.note}>
              {text.items}
            </p>
            <p className={styles.note}>{text.remaining(remaining.length)}</p>
          </div>
          <ul
            role="list"
            aria-labelledby={`${id}-items`}
            className={styles.items}
          >
            {remaining.map((item) => (
              <li key={item.id}>
                <button
                  ref={(element) => {
                    if (!element) return;
                    buttons.current.set(item.id, element);
                    return () => {
                      buttons.current.delete(item.id);
                    };
                  }}
                  type="button"
                  aria-pressed={selected === item.id}
                  aria-label={item.label}
                  aria-describedby={
                    item.detail && !renderItem
                      ? `${id}-${item.id}-detail`
                      : undefined
                  }
                  onClick={() => select(item.id)}
                  className={styles.item}
                >
                  <span aria-hidden="true" className={styles.dot} />
                  <span className={styles.itemText}>
                    {renderItem ? (
                      renderItem(item)
                    ) : (
                      <>
                        <span>{item.label}</span>
                        {item.detail && (
                          <span
                            id={`${id}-${item.id}-detail`}
                            className={styles.note}
                          >
                            {item.detail}
                          </span>
                        )}
                      </>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.options}>
        {!done && <p className={styles.note}>{text.groups}</p>}
        {groups.map((group) => {
          const labelId = `${id}-${group.value}-label`;
          const content = shown.filter(
            (item) => placed[item.id] === group.value,
          );
          const here = attempt?.group === group.value ? attempt : null;
          return (
            <div
              key={group.value}
              role="group"
              aria-labelledby={labelId}
              className={styles.group}
            >
              <div className={styles.row}>
                <div className={styles.groupText}>
                  <p id={labelId} className={styles.itemLabel}>
                    {group.label}
                  </p>
                  {group.description && (
                    <p className={styles.note}>{group.description}</p>
                  )}
                </div>
                {!done && (
                  <Button
                    aria-label={text.placeIn(group.label)}
                    onClick={(event) => place(group.value, event)}
                  >
                    {text.place}
                  </Button>
                )}
              </div>
              {content.length > 0 ? (
                <ul role="list" className={styles.placed}>
                  {content.map((item) => (
                    <li key={item.id}>
                      <Icon icon={Check} className={styles.check} />
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.note}>{text.empty}</p>
              )}
              {here && !done && here.feedback && (
                <FeedbackBanner feedback={here.feedback} />
              )}
              {here && !here.feedback && (
                <Banner tone="info">{text.pickFirst}</Banner>
              )}
            </div>
          );
        })}
      </div>

      {done && attempt?.feedback && (
        <>
          <FeedbackBanner feedback={attempt.feedback} />
          <Continue
            onClick={() =>
              onSolved({
                firstTry: items.length - missed.length,
                total: items.length,
              })
            }
          />
        </>
      )}
    </div>
  );
}
