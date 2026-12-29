import { Eraser, Plus, Trash2, X } from "lucide-react";
import { PROJECTS, say, UI, type Project } from "../data";
import {
  Banner,
  ButtonRow,
  Confirmation,
  cx,
  driftOf,
  PlankButton,
  PlankIcon,
  ScreenFrame,
  SearchBox,
  StatusTag,
  textClass,
  type Drift,
  type ScreenProps,
} from "./parts";
import messy from "./ProjectsList.messy.module.css";
import clean from "./ProjectsList.module.css";

const messyDeleteIcons = { 1: Trash2, 2: Eraser, 3: X, 4: Trash2 };

export function ProjectsList({ look }: ScreenProps) {
  const copy = UI.projects;
  return (
    <ScreenFrame
      look={look}
      current="projects"
      title={say(look.copy, copy.title)}
      intro={say(look.copy, copy.intro)}
    >
      <Banner
        look={look}
        text={copy.trial}
        action={say(look.copy, copy.trialAction)}
      />
      <ButtonRow look={look}>
        <SearchBox look={look} />
        <PlankButton
          look={look}
          drift={2}
          label={say(look.buttons, copy.create)}
          icon={look.buttons && <PlankIcon look={look} icon={Plus} drift={1} />}
        />
      </ButtonRow>
      <ul className={look.spacing ? clean.grid : messy.grid}>
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.name}
            look={look}
            project={project}
            drift={driftOf(index)}
          />
        ))}
      </ul>
      <Confirmation look={look} text={copy.copied} />
    </ScreenFrame>
  );
}

interface ProjectCardProps extends ScreenProps {
  project: Project;
  drift: Drift;
}

function ProjectCard({ look, project, drift }: ProjectCardProps) {
  return (
    <li
      className={cx(
        clean.card,
        look.color ? clean.cardPaint : messy[`paint${drift}`],
        look.spacing ? clean.cardSpace : messy[`space${drift}`],
      )}
    >
      <h4 className={textClass(look, "heading", "text", drift)}>
        {project.name}
      </h4>
      <div className={clean.meta}>
        <StatusTag
          look={look}
          status={project.status}
          text={project.statusText}
          drift={drift}
        />
        <span className={textClass(look, "caption", "muted", drift)}>
          {say(look.copy, UI.projects.due)} {say(look.audit, project.due)}
        </span>
      </div>
      <div className={look.brandColor ? clean.track : messy[`track${drift}`]}>
        <div
          className={look.brandColor ? clean.bar : messy[`bar${drift}`]}
          style={{ inlineSize: `${project.progress}%` }}
        />
      </div>
      <ButtonRow look={look}>
        <PlankButton
          look={look}
          small
          drift={drift}
          label={say(look.buttons, project.openLabel)}
        />
        <PlankButton
          look={look}
          small
          variant="danger"
          drift={drift}
          label={say(look.copy, project.deleteLabel)}
          icon={
            <PlankIcon
              look={look}
              icon={Trash2}
              messyIcon={messyDeleteIcons[drift]}
              drift={drift}
            />
          }
        />
      </ButtonRow>
    </li>
  );
}
