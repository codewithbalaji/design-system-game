import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { usePageMeta } from "@/app/usePageMeta";
import {
  Button,
  Icon,
  TextField,
  VisuallyHidden,
} from "@/design-system/components";
import { entries, getEntry } from "@/handbook/entries";
import { EntryCard, headingId } from "@/handbook/EntryCard";
import { groups } from "@/handbook/groups";
import type { HandbookId } from "@/handbook/ids";
import { searchEntries } from "@/handbook/search";
import { handbookText as text } from "@/handbook/text";
import styles from "./Handbook.module.css";

const ANCHORS = new Set<string>([
  ...entries.map(({ id }) => id),
  ...groups.map(({ id }) => id),
]);
const SUGGESTIONS: HandbookId[] = ["design-system", "token", "component"];
/** Long enough that the count is read after a word, not after each letter. */
const ANNOUNCE_MS = 600;

export function Handbook() {
  usePageMeta(text.title, text.description);
  const { hash, key } = useLocation();
  const anchor = ANCHORS.has(hash.slice(1)) ? hash.slice(1) : null;

  // Following a link to an entry ends the search, so the entry is on the page.
  const [search, setSearch] = useState({ query: "", key });
  const query = anchor && search.key !== key ? "" : search.query;
  const setQuery = (next: string) => setSearch({ query: next, key });
  const trimmed = query.trim();
  const found = searchEntries(entries, query);
  const summary = trimmed
    ? text.results(found.length, trimmed)
    : text.count(entries.length);

  useEffect(() => {
    if (!anchor) return;
    const target = document.getElementById(anchor);
    const details = target?.querySelector("details");
    if (details) details.open = true;
    target?.scrollIntoView();
    const focusHeading = () =>
      document
        .getElementById(headingId(anchor))
        ?.focus({ preventScroll: true });
    focusHeading();
    // With Back, the browser jumps to the entry after this and drops the focus.
    window.addEventListener("hashchange", focusHeading);
    return () => window.removeEventListener("hashchange", focusHeading);
    // The key changes when the same link is used again.
  }, [anchor, key]);

  return (
    <div className={styles.page}>
      <h1 tabIndex={-1}>{text.title}</h1>
      <p className={styles.lead}>{text.lead}</p>

      <search className={styles.search}>
        <TextField
          type="search"
          label={text.search}
          description={text.searchHint}
          value={query}
          onValueChange={setQuery}
          autoComplete="off"
          className={styles.field}
        />
        {query && (
          <Button
            variant="ghost"
            onClick={(event) => {
              // The button disappears, so focus goes back to the field.
              event.currentTarget
                .closest("search")
                ?.querySelector("input")
                ?.focus();
              setQuery("");
            }}
          >
            <Icon icon={X} />
            {text.clear}
          </Button>
        )}
        <p className={styles.count}>{summary}</p>
        <Announcement message={trimmed ? summary : ""} />
      </search>

      {trimmed ? (
        <section aria-labelledby="results-heading" className={styles.group}>
          <h2 id="results-heading">
            {found.length > 0 ? text.resultsTitle : text.emptyTitle(trimmed)}
          </h2>
          {found.length === 0 && <NoResults />}
          <div className={styles.entries}>
            {found.map((entry) => (
              <EntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        </section>
      ) : (
        <div className={styles.browse}>
          <nav aria-label={text.topicsNav} className={styles.topics}>
            <ul>
              {groups.map(({ id, title }) => (
                <li key={id}>
                  <Link to={{ hash: `#${id}` }}>{title}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.groups}>
            {groups.map((group) => (
              <section
                key={group.id}
                id={group.id}
                aria-labelledby={headingId(group.id)}
                className={styles.group}
              >
                <h2 id={headingId(group.id)} tabIndex={-1}>
                  {group.title}
                </h2>
                <p>{group.intro}</p>
                <div className={styles.entries}>
                  {group.entries.map((id) => (
                    <EntryCard key={id} entry={getEntry(id)} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function NoResults() {
  return (
    <>
      <p>{text.emptyBody}</p>
      <ul className={styles.suggestions}>
        {SUGGESTIONS.map((id) => (
          <li key={id}>
            <Link to={{ hash: `#${id}` }}>{getEntry(id).term}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Reads the message out once it stops changing. */
function Announcement({ message }: { message: string }) {
  const [spoken, setSpoken] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setSpoken(message), ANNOUNCE_MS);
    return () => clearTimeout(timer);
  }, [message]);
  return <VisuallyHidden role="status">{spoken}</VisuallyHidden>;
}
