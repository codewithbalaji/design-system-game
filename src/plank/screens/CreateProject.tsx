import { say, UI } from "../data";
import {
  ButtonRow,
  Confirmation,
  Field,
  PlankButton,
  ScreenFrame,
  type ScreenProps,
} from "./parts";
import messy from "./form.messy.module.css";
import clean from "./form.module.css";

export function CreateProject({ look }: ScreenProps) {
  const copy = UI.create;
  return (
    <ScreenFrame look={look} current={null} title={say(look.copy, copy.title)}>
      <div className={look.spacing ? clean.form : messy.form}>
        <div className={look.spacing ? clean.section : messy.section}>
          <Field
            look={look}
            focused
            label={say(look.copy, copy.name)}
            value={copy.nameValue}
          />
          <Field
            look={look}
            drift={2}
            label={say(look.copy, copy.due)}
            value={say(look.audit, copy.dueValue)}
          />
          <Field
            look={look}
            drift={3}
            label={say(look.copy, copy.invite)}
            value={copy.inviteValue}
            error={say(look.copy, copy.inviteError)}
          />
        </div>
        <ButtonRow look={look}>
          <PlankButton
            look={look}
            drift={3}
            label={say(look.buttons, copy.submit)}
          />
          <PlankButton
            look={look}
            variant="secondary"
            drift={2}
            label={say(look.buttons, copy.cancel)}
          />
        </ButtonRow>
      </div>
      <Confirmation look={look} text={copy.saved} />
    </ScreenFrame>
  );
}
