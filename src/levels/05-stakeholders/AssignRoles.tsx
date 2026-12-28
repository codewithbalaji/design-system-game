import { useId, useRef, useState, type MouseEvent } from "react";
import {
  Avatar,
  Banner,
  Button,
  Card,
  VisuallyHidden,
} from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { Continue } from "@/game/interactions/Answer";
import { ModalMock } from "./ModalMock";
import {
  assignText as text,
  people,
  roles,
  type PersonId,
  type RoleId,
} from "./content";
import {
  assign,
  isCovered,
  missingRoles,
  rolesOf,
  type Assignment,
} from "./logic";
import styles from "./controls.module.css";

/** No answer here is wrong: a blocked move only says why it is blocked. */
export function AssignRoles({ onSolved }: { onSolved: () => void }) {
  const id = useId();
  const announce = useAnnounce();
  const roleList = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<RoleId | null>(null);
  const [assignment, setAssignment] = useState<Assignment>({});
  const [note, setNote] = useState<{ person: PersonId; text: string } | null>(
    null,
  );
  const missing = missingRoles(Object.keys(assignment)).map((role) => role.id);
  const done = isCovered(assignment);

  function select(role: RoleId, name: string) {
    const isOn = selected !== role;
    setSelected(isOn ? role : null);
    setNote(null);
    if (isOn) announce(text.selected(name));
  }

  function give(person: (typeof people)[number], event: MouseEvent) {
    const explain = (reason: string) => {
      setNote({ person: person.id, text: reason });
      announce(reason);
    };
    const role = roles.find((other) => other.id === selected);
    if (!role) return explain(text.selectFirst);
    const result = assign(assignment, role.id, person.id);
    if ("blocked" in result)
      return explain(
        result.blocked === "full"
          ? text.full(person.name)
          : text.alreadyHas(role.name, person.name),
      );

    setAssignment(result.assignment);
    setSelected(null);
    setNote(null);
    const left = missingRoles(Object.keys(result.assignment));
    if (!left[0]) return announce(text.done);
    announce(text.given(role.name, person.name, left.length));
    // Saves a trip back through the people.
    roleList.current
      ?.querySelectorAll("button")
      .item(roles.indexOf(left[0]))
      .focus({ preventScroll: event.detail > 0 });
  }

  return (
    <SceneLayout
      instructions={<p>{text.instructions}</p>}
      scene={<ModalMock missing={missing} />}
      controls={
        <>
          {!done && (
            <div
              role="group"
              aria-labelledby={`${id}-roles`}
              className={styles.stack}
            >
              <p id={`${id}-roles`} className={styles.legend}>
                {text.roles}
              </p>
              <p className={styles.muted}>
                {text.covered(roles.length - missing.length)}
              </p>
              <div ref={roleList} className={styles.row}>
                {roles.map((role) => {
                  const owner = people.find(
                    (person) => person.id === assignment[role.id],
                  );
                  return (
                    <Button
                      key={role.id}
                      aria-pressed={selected === role.id}
                      className={styles.role}
                      onClick={() => select(role.id, role.name)}
                    >
                      {role.name}
                      {owner && (
                        <span className={styles.muted}>({owner.name})</span>
                      )}
                    </Button>
                  );
                })}
              </div>
            </div>
          )}
          <div className={styles.people}>
            {!done && <p className={styles.legend}>{text.people}</p>}
            {people.map((person) => {
              const mine = rolesOf(assignment, person.id);
              return (
                <Card key={person.id} className={styles.stack}>
                  <div className={styles.person}>
                    <Avatar name={person.name} />
                    <div className={styles.personText}>
                      <p className={styles.legend}>{person.name}</p>
                      <p className={styles.muted}>{text.load(mine.length)}</p>
                    </div>
                    {!done && (
                      <Button onClick={(event) => give(person, event)}>
                        {text.give}
                        <VisuallyHidden>
                          {text.giveTo(person.name)}
                        </VisuallyHidden>
                      </Button>
                    )}
                  </div>
                  <p>{mine.map((role) => role.name).join(", ") || text.none}</p>
                  {note?.person === person.id && (
                    <Banner tone="info">{note.text}</Banner>
                  )}
                </Card>
              );
            })}
          </div>
          {done && (
            <>
              <Banner tone="success">{text.done}</Banner>
              <Continue onClick={onSolved} />
            </>
          )}
        </>
      }
    />
  );
}
