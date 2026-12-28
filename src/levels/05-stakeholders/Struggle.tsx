import { Check, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Banner, Button, Icon } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import type { SceneProps } from "@/game/types";
import { ModalMock } from "./ModalMock";
import { roles, SEATS, struggleText as text, type RoleId } from "./content";
import { missingRoles, toggleSeat, tryModal } from "./logic";
import styles from "./controls.module.css";

export function Struggle({ onComplete }: SceneProps) {
  const announce = useAnnounce();
  const [picked, setPicked] = useState<RoleId[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [built, setBuilt] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (built) heading.current?.focus();
  }, [built]);

  function say(next: string) {
    setMessage(next);
    announce(next);
  }

  function toggle(role: RoleId) {
    const next = toggleSeat(picked, role);
    if (!next) return say(text.full);
    setPicked(next);
    setMessage(null);
  }

  const missing = missingRoles(picked);
  const missingIds = missing.map((role) => role.id);
  const note = message && <Banner tone="info">{message}</Banner>;

  if (!built)
    return (
      <SceneLayout
        instructions={<p>{text.pick}</p>}
        scene={<EmptySeats picked={picked} />}
        controls={
          <div role="group" aria-label={text.legend} className={styles.stack}>
            <p className={styles.legend}>{text.legend}</p>
            {roles.map((role) => (
              <Button
                key={role.id}
                aria-pressed={picked.includes(role.id)}
                className={styles.toggle}
                onClick={() => toggle(role.id)}
              >
                <span className={styles.mark}>
                  {picked.includes(role.id) && <Icon icon={Check} />}
                </span>
                {role.name}
              </Button>
            ))}
            {note}
            <div className={styles.row}>
              <Button
                variant="primary"
                disabled={picked.length < SEATS}
                onClick={() => {
                  setMessage(null);
                  setBuilt(true);
                }}
              >
                {text.build}
              </Button>
            </div>
          </div>
        }
      />
    );

  return (
    <SceneLayout
      instructions={<p>{text.look}</p>}
      scene={<ModalMock missing={missingIds} />}
      controls={
        <>
          <h3 ref={heading} tabIndex={-1}>
            {text.tryHeading}
          </h3>
          <div className={styles.row}>
            <Button onClick={() => say(tryModal("button", missingIds))}>
              {text.pressButton}
            </Button>
            <Button onClick={() => say(tryModal("tab", missingIds))}>
              {text.pressTab}
            </Button>
          </div>
          {note}
          <h3>{text.missed}</h3>
          <ul role="list" className={styles.defects}>
            {missing.map((role) => (
              <li key={role.id}>
                <Icon icon={TriangleAlert} />
                <span>{text.defect(role.name, role.defect)}</span>
              </li>
            ))}
          </ul>
          <Button variant="primary" onClick={() => onComplete()}>
            {text.continue}
          </Button>
        </>
      }
    />
  );
}

/** The two seats, filled as the player picks. */
function EmptySeats({ picked }: { picked: RoleId[] }) {
  return (
    <div className={styles.seats}>
      <p>{text.seats(picked.length)}</p>
      <ul role="list" className={styles.seatList}>
        {Array.from({ length: SEATS }, (_, index) => {
          const role = roles.find(({ id }) => id === picked[index]);
          return (
            <li key={index} className={styles.seat} data-taken={!!role}>
              {role ? role.name : text.emptySeat}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
