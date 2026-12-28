import { appText } from "@/app/text";
import { usePageMeta } from "@/app/usePageMeta";
import { ButtonLink } from "@/design-system/components";
import styles from "./pages.module.css";

export function NotFound() {
  const text = appText.notFound;
  usePageMeta(text.title);
  return (
    <div className={styles.message}>
      {/* The host answers every address with the app, so say it here. */}
      <meta name="robots" content="noindex" />
      <h1 tabIndex={-1}>{text.title}</h1>
      <p>{text.body}</p>
      <ButtonLink variant="primary" to="/">
        {text.home}
      </ButtonLink>
    </div>
  );
}
