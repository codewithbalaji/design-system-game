import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Banner, Button } from "@/design-system/components";
import { useAnnounce } from "@/game/components/LiveRegion";
import { SceneLayout } from "@/game/components/SceneLayout";
import { Plank } from "@/plank/Plank";
import { checkoutText, payText } from "./content";
import { finishPayment, noPayment, pressPay } from "./logic";
import styles from "./level.module.css";

/** Slow enough for a second press at any speed. */
const PAY_TIME = 2500;

/** The player presses a real, fixed Pay button twice. */
export function PayTest({ onDone }: { onDone: () => void }) {
  const [payment, setPayment] = useState(noPayment);
  const announce = useAnnounce();
  const root = useRef<HTMLParagraphElement>(null);
  const { status, presses, payments } = payment;
  const passed = status === "paid" && presses >= 2;
  const result = passed
    ? `${payText.success} ${payText.server}`
    : payText.onePress;

  useEffect(() => root.current?.focus(), []);

  useEffect(() => {
    if (status !== "paying") return;
    const timer = setTimeout(() => setPayment(finishPayment), PAY_TIME);
    return () => clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (status === "paid") announce(result);
  }, [status, result, announce]);

  function press(times: 1 | 2) {
    let next = payment;
    for (let i = 0; i < times; i++) next = pressPay(next);
    setPayment(next);
    if (next.status === "paying")
      announce(
        next.presses > 1 ? payText.ignored(next.presses) : payText.first,
      );
  }

  const label = {
    idle: checkoutText.pay,
    paying: checkoutText.paying,
    paid: checkoutText.paid,
  }[status];

  return (
    <SceneLayout
      instructions={
        <p ref={root} tabIndex={-1}>
          {payText.instructions}
        </p>
      }
      scene={
        <section
          aria-label={payText.region}
          data-simulation=""
          className={styles.figure}
        >
          <Plank className={styles.window}>
            <div className={styles.screen}>
              <p className={styles.title}>{checkoutText.title}</p>
              <button
                type="button"
                className={styles.payButton}
                data-status={status}
                aria-disabled={status !== "idle"}
                onClick={() => press(1)}
              >
                {status === "paying" && (
                  <LoaderCircle
                    size={16}
                    aria-hidden="true"
                    className={styles.spin}
                  />
                )}
                {label}
              </button>
            </div>
          </Plank>
          <div className={styles.log}>
            <h3 className={styles.logTitle}>{payText.log}</h3>
            <ul>
              {presses === 0 && <li>{payText.idle}</li>}
              {presses > 0 && <li>{payText.first}</li>}
              {Array.from({ length: Math.max(0, presses - 1) }, (_, index) => (
                <li key={index}>{payText.ignored(index + 2)}</li>
              )).slice(-3)}
              {status === "paid" && payments === 1 && (
                <li>
                  <strong>{payText.done}</strong>
                </li>
              )}
            </ul>
          </div>
        </section>
      }
      controls={
        <>
          {passed && (
            <Banner tone="success" title={payText.success}>
              <p>
                <strong>{payText.server}</strong> {payText.serverWhy}
              </p>
            </Banner>
          )}
          {status === "paid" && !passed && (
            <Banner tone="info">{payText.onePress}</Banner>
          )}
          {passed ? (
            <Button variant="primary" onClick={onDone}>
              {payText.continue}
            </Button>
          ) : (
            <Button
              onClick={() =>
                status === "paid" ? setPayment(noPayment) : press(2)
              }
            >
              {status === "paid" ? payText.reset : payText.double}
            </Button>
          )}
        </>
      }
    />
  );
}
