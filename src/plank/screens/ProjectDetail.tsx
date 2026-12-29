import { Pencil, Settings2, Trash2, X } from "lucide-react";
import { PROJECTS, say, TASKS, UI } from "../data";
import {
  ButtonRow,
  Confirmation,
  cx,
  driftOf,
  ErrorText,
  PlankButton,
  PlankIcon,
  ScreenFrame,
  StatusTag,
  textClass,
  type ScreenProps,
} from "./parts";
import messy from "./ProjectDetail.messy.module.css";
import clean from "./ProjectDetail.module.css";

export function ProjectDetail({ look }: ScreenProps) {
  const copy = UI.detail;
  return (
    <ScreenFrame
      look={look}
      current="projects"
      title={PROJECTS[0]?.name ?? ""}
      intro={say(look.copy, copy.intro)}
    >
      <ButtonRow look={look}>
        <PlankButton
          look={look}
          drift={4}
          label={say(look.buttons, copy.edit)}
          icon={
            <PlankIcon
              look={look}
              icon={Pencil}
              messyIcon={Settings2}
              drift={2}
            />
          }
        />
        <PlankButton
          look={look}
          variant="danger"
          drift={2}
          label={say(look.copy, copy.remove)}
          icon={<PlankIcon look={look} icon={Trash2} messyIcon={X} drift={1} />}
        />
      </ButtonRow>
      <ErrorText look={look} drift={2}>
        {say(look.copy, copy.syncProblem)}
      </ErrorText>
      <h4 className={textClass(look, "heading", "text", 3)}>
        {say(look.copy, copy.tasks)}
      </h4>
      <ul className={look.spacing ? clean.tasks : messy.tasks}>
        {TASKS.map((task, index) => {
          const drift = driftOf(index);
          return (
            <li
              key={task.name}
              className={cx(
                look.color ? clean.taskPaint : messy[`paint${drift}`],
                look.spacing ? clean.taskSpace : messy[`space${drift}`],
              )}
            >
              <p className={textClass(look, "body", "text", drift)}>
                {task.name}
              </p>
              <div className={clean.meta}>
                <StatusTag
                  look={look}
                  status={task.status}
                  text={task.statusText}
                  drift={drift}
                />
                <span className={textClass(look, "caption", "muted", drift)}>
                  {task.person}, {say(look.audit, task.due)}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <Confirmation look={look} text={copy.copied} />
    </ScreenFrame>
  );
}
