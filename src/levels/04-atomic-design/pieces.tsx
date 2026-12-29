/** The search field and everything around it, as small pictures. */
import { cx } from "@/design-system/components/cx";
import { PROJECTS } from "@/plank/data";
import {
  EDITS,
  partText as text,
  type ButtonStyle,
  type Edit,
  type PieceId,
} from "./content";
import messy from "./buttons.messy.module.css";
import styles from "./pieces.module.css";

export interface ButtonLook {
  label: string;
  className: string | undefined;
}

export const sharedLook = (style: ButtonStyle | "gray"): ButtonLook => ({
  label: text.button,
  className: styles[style],
});

/** One of five accidental versions, with the edits made so far. */
export function driftedLook(
  index: number,
  messyLabel: string,
  edits: readonly Edit[],
): ButtonLook {
  const has = (edit: Edit) => edits.includes(edit);
  if (EDITS.every(has)) return sharedLook("rounded");
  return {
    label: has("label") ? text.button : messyLabel,
    className: cx(
      messy[`button${index + 1}`],
      has("color") && styles.fixedColor,
      has("corners") && styles.fixedCorners,
    ),
  };
}

const defaultLook = sharedLook("rounded");

export function MiniButton({ look = defaultLook }: { look?: ButtonLook }) {
  return (
    <span className={cx(styles.button, look.className)}>{look.label}</span>
  );
}

export function SearchRow({
  look = defaultLook,
}: {
  look?: ButtonLook | undefined;
}) {
  return (
    <span className={styles.searchRow}>
      <span className={styles.input}>{text.typed}</span>
      <MiniButton look={look} />
    </span>
  );
}

function SearchField() {
  return (
    <span className={styles.searchField}>
      <span className={styles.label}>{text.label}</span>
      <SearchRow />
    </span>
  );
}

const Logo = () => (
  <span className={styles.logo}>
    <span className={styles.logoMark} />
    {text.logo}
  </span>
);

const UserMenu = () => (
  <span className={styles.menu}>
    <span className={styles.avatar}>{text.menuInitial}</span>
    <span className={styles.menuName}>{text.menu}</span>
  </span>
);

function Header() {
  return (
    <div className={styles.header}>
      <Logo />
      <SearchField />
      <UserMenu />
    </div>
  );
}

const EmptyArea = () => <div className={styles.empty}>{text.empty}</div>;

function Projects() {
  return (
    <div className={styles.projects}>
      <span className={styles.pageTitle}>{text.projectsTitle}</span>
      <ul className={styles.list}>
        {PROJECTS.map((project) => (
          <li key={project.name} className={styles.project}>
            <span>{project.name}</span>
            <span className={styles.muted}>{project.due.fixed}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const Layout = () => (
  <div className={styles.stack}>
    <Header />
    <EmptyArea />
  </div>
);

export const ProjectsPage = () => (
  <div className={styles.stack}>
    <Header />
    <Projects />
  </div>
);

export function Piece({ id }: { id: PieceId }) {
  switch (id) {
    case "label":
      return <span className={styles.label}>{text.label}</span>;
    case "input":
      return <span className={styles.input}>{text.typed}</span>;
    case "button":
      return <MiniButton />;
    case "logo":
      return <Logo />;
    case "search":
      return <SearchField />;
    case "searchCopy":
      return (
        <SearchRow look={{ label: text.oldButton, className: messy.button1 }} />
      );
    case "menu":
      return <UserMenu />;
    case "header":
    case "secondHeader":
      return <Header />;
    case "empty":
      return <EmptyArea />;
    case "layout":
      return <Layout />;
    case "projects":
      return <Projects />;
  }
}

/** The layout with its empty area still waiting, or filled. */
export const LayoutTop = Header;
