import { useId } from "react";
import { PLANS, say, SELECTED_PLAN, UI } from "../data";
import {
  Banner,
  ButtonRow,
  cx,
  driftOf,
  Field,
  PlankButton,
  ScreenFrame,
  textClass,
  type ScreenProps,
} from "./parts";
import messy from "./Checkout.messy.module.css";
import clean from "./Checkout.module.css";
import formMessy from "./form.messy.module.css";
import form from "./form.module.css";

export function Checkout({ look }: ScreenProps) {
  const copy = UI.checkout;
  const group = useId();
  const section = look.spacing ? form.section : formMessy.section;
  return (
    <ScreenFrame look={look} current={null} title={say(look.copy, copy.title)}>
      <Banner look={look} text={copy.outage} />
      <div className={look.spacing ? form.form : formMessy.form}>
        <fieldset className={look.spacing ? form.options : formMessy.options}>
          <legend
            className={cx(
              textClass(look, "heading", "text", 4),
              look.spacing && clean.legend,
            )}
          >
            {say(look.copy, copy.plans)}
          </legend>
          {PLANS.map((plan, index) => {
            const drift = driftOf(index);
            const isSelected = plan.name === SELECTED_PLAN;
            return (
              <label
                key={plan.name}
                className={cx(
                  clean.plan,
                  look.color ? clean.planPaint : messy[`paint${drift}`],
                  look.spacing ? clean.planSpace : messy[`space${drift}`],
                  look.componentStates && isSelected && clean.selected,
                )}
              >
                <input
                  type="radio"
                  readOnly
                  name={group}
                  checked={isSelected}
                  className={
                    look.brandColor ? form.box : formMessy[`box${drift}`]
                  }
                />
                <span className={textClass(look, "body", "text", drift)}>
                  {plan.name}
                </span>
                <span
                  className={cx(
                    clean.price,
                    textClass(look, "caption", "muted", drift),
                  )}
                >
                  {plan.price}
                </span>
              </label>
            );
          })}
        </fieldset>
        <div className={section}>
          <Field
            look={look}
            drift={2}
            label={say(look.copy, copy.card)}
            value={copy.cardValue}
            error={
              look.componentStates ? undefined : say(look.copy, copy.error)
            }
          />
        </div>
        <ButtonRow look={look}>
          <PlankButton
            look={look}
            drift={3}
            loading={look.componentStates}
            label={
              look.componentStates ? copy.paying : say(look.buttons, copy.pay)
            }
          />
          <PlankButton
            look={look}
            variant="secondary"
            drift={4}
            label={say(look.buttons, copy.cancel)}
          />
        </ButtonRow>
      </div>
    </ScreenFrame>
  );
}
