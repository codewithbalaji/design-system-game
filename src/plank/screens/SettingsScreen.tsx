import { EMAIL_TOPICS, say, UI } from "../data";
import {
  ButtonRow,
  Confirmation,
  cx,
  driftOf,
  Field,
  PlankButton,
  ScreenFrame,
  textClass,
  type ScreenProps,
} from "./parts";
import formMessy from "./form.messy.module.css";
import form from "./form.module.css";
import messy from "./SettingsScreen.messy.module.css";
import clean from "./SettingsScreen.module.css";

export function SettingsScreen({ look }: ScreenProps) {
  const copy = UI.settings;
  const section = look.spacing ? form.section : formMessy.section;
  return (
    <ScreenFrame
      look={look}
      current="settings"
      title={say(look.copy, copy.title)}
    >
      <div className={look.spacing ? form.form : formMessy.form}>
        <div className={section}>
          <h4 className={textClass(look, "heading", "text", 1)}>
            {say(look.copy, copy.profile)}
          </h4>
          <Field
            look={look}
            label={say(look.copy, copy.name)}
            value={copy.nameValue}
          />
          <Field
            look={look}
            drift={2}
            label={say(look.copy, copy.email)}
            value={copy.emailValue}
          />
        </div>
        <div className={section}>
          <h4 className={textClass(look, "heading", "text", 2)}>
            {say(look.copy, copy.topics)}
          </h4>
          <div className={look.spacing ? form.options : formMessy.options}>
            {EMAIL_TOPICS.map((topic, index) => {
              const drift = driftOf(index);
              return (
                <label
                  key={topic.name.fixed}
                  className={cx(
                    look.spacing ? form.option : formMessy[`option${drift}`],
                    textClass(look, "body", "text", drift),
                  )}
                >
                  <input
                    type="checkbox"
                    readOnly
                    checked={topic.on}
                    className={
                      look.brandColor ? form.box : formMessy[`box${drift}`]
                    }
                  />
                  {say(look.copy, topic.name)}
                </label>
              );
            })}
          </div>
          <DarkModeSwitch look={look} />
        </div>
        <ButtonRow look={look}>
          <PlankButton
            look={look}
            drift={4}
            label={say(look.buttons, copy.save)}
          />
        </ButtonRow>
      </div>
      <Confirmation look={look} text={copy.saved} />
    </ScreenFrame>
  );
}

/** Before the states are designed, nothing shows whether it is on. */
function DarkModeSwitch({ look }: ScreenProps) {
  const label = say(look.copy, UI.settings.darkMode);
  return (
    <div className={clean.switchRow}>
      <span className={textClass(look, "body", "text", 4)}>{label}</span>
      {look.componentStates && (
        <span className={textClass(look, "caption", "muted")}>
          {UI.settings.off}
        </span>
      )}
      <button
        type="button"
        role="switch"
        aria-checked="false"
        aria-label={label}
        className={look.componentStates ? clean.switch : messy.switch}
      >
        <span className={look.componentStates ? clean.thumb : messy.thumb} />
      </button>
    </div>
  );
}
