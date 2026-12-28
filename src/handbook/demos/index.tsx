import { Check, Pencil, Search, Trash2, TriangleAlert } from "lucide-react";
import { useEffect, useId, useState, type ComponentType } from "react";
import {
  Avatar,
  Badge,
  Banner,
  Button,
  Card,
  Checkbox,
  Icon,
  IconButton,
  Modal,
  RadioGroup,
  Select,
  Switch,
  Tabs,
  Textarea,
  TextField,
  ToastProvider,
  Tooltip,
  useToast,
} from "@/design-system/components";
import type { COMPONENT_IDS } from "../ids";
import { Carousel } from "./Carousel";
import styles from "./demos.module.css";
import { Dropdown } from "./Dropdown";
import { List } from "./List";
import { demoText } from "./text";

const PAYMENT_MS = 1500;

function AvatarDemo() {
  return demoText.avatar.map((name) => (
    <span key={name} className={styles.pair}>
      <Avatar name={name} />
      {name}
    </span>
  ));
}

function InputDemo() {
  const { value: initial, error, ...text } = demoText.input;
  const [value, setValue] = useState(initial);
  const [left, setLeft] = useState(false);
  return (
    <TextField
      {...text}
      value={value}
      onValueChange={setValue}
      onBlur={() => setLeft(true)}
      autoComplete="off"
      error={left && value.trim() === "" ? error : undefined}
      className={styles.field}
    />
  );
}

function BannerDemo() {
  return (
    <Banner tone="warning" title={demoText.banner.title}>
      {demoText.banner.body}
    </Banner>
  );
}

function BadgeDemo() {
  const { done, late, draft } = demoText.badge;
  return (
    <>
      <Badge tone="success" icon={Check}>
        {done}
      </Badge>
      <Badge tone="warning" icon={TriangleAlert}>
        {late}
      </Badge>
      <Badge>{draft}</Badge>
    </>
  );
}

function ButtonDemo() {
  const { pressed, ...labels } = demoText.button;
  const [last, setLast] = useState<string | null>(null);
  return (
    <>
      {(["primary", "secondary", "danger"] as const).map((variant) => (
        <Button
          key={variant}
          variant={variant}
          onClick={() => setLast(labels[variant])}
        >
          {labels[variant]}
        </Button>
      ))}
      <span role="status">{last && pressed(last)}</span>
    </>
  );
}

function CardDemo() {
  const text = demoText.card;
  const [opened, setOpened] = useState(false);
  return (
    <Card className={styles.card}>
      <strong>{text.title}</strong>
      <span>{text.body}</span>
      <Button onClick={() => setOpened(true)}>{text.action}</Button>
      <span role="status">{opened && text.opened}</span>
    </Card>
  );
}

function IconDemo() {
  const { edit, remove, search } = demoText.icon;
  return [
    { icon: Pencil, name: edit },
    { icon: Trash2, name: remove },
    { icon: Search, name: search },
  ].map(({ icon, name }) => (
    <span key={name} className={styles.pair}>
      <Icon icon={icon} size={24} />
      {name}
    </span>
  ));
}

function CheckboxDemo() {
  const { label, options } = demoText.checkbox;
  const id = useId();
  const [chosen, setChosen] = useState(options.slice(0, 2));
  return (
    <div role="group" aria-labelledby={id} className={styles.stack}>
      <strong id={id}>{label}</strong>
      {options.map((option) => (
        <Checkbox
          key={option}
          label={option}
          checked={chosen.includes(option)}
          onCheckedChange={(checked) =>
            setChosen(
              checked
                ? [...chosen, option]
                : chosen.filter((name) => name !== option),
            )
          }
        />
      ))}
    </div>
  );
}

function RadioDemo() {
  const { legend, options } = demoText.radio;
  const [value, setValue] = useState<string | null>(null);
  return (
    <RadioGroup
      legend={legend}
      value={value}
      onValueChange={setValue}
      options={options.map((name) => ({ value: name, label: name }))}
      className={styles.field}
    />
  );
}

function SwitchDemo() {
  const { rows, ...text } = demoText.switch;
  const [compact, setCompact] = useState(false);
  return (
    <div className={styles.stack}>
      <Switch {...text} checked={compact} onCheckedChange={setCompact} />
      <div className={styles.rows} data-compact={compact}>
        {rows.map((row) => (
          <span key={row}>{row}</span>
        ))}
      </div>
    </div>
  );
}

function SelectDemo() {
  const { options, ...text } = demoText.select;
  const [value, setValue] = useState("");
  return (
    <Select
      {...text}
      value={value}
      onValueChange={setValue}
      options={options.map((name) => ({ value: name, label: name }))}
      className={styles.field}
    />
  );
}

function TextareaDemo() {
  const { label, value: initial } = demoText.textarea;
  const [value, setValue] = useState(initial);
  return (
    <Textarea
      label={label}
      value={value}
      onValueChange={setValue}
      rows={3}
      className={styles.field}
    />
  );
}

function LoadingDemo() {
  const { action, done } = demoText.loading;
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  useEffect(() => {
    if (state !== "loading") return;
    const timer = setTimeout(() => setState("done"), PAYMENT_MS);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <>
      <Button
        variant="primary"
        loading={state === "loading"}
        onClick={() => setState("loading")}
      >
        {action}
      </Button>
      <span role="status">{state === "done" && done}</span>
    </>
  );
}

function ModalDemo() {
  const text = demoText.modal;
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{text.open}</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title={text.title}
        description={text.body}
        footer={
          <>
            <Button onClick={close}>{text.cancel}</Button>
            <Button variant="danger" onClick={close}>
              {text.confirm}
            </Button>
          </>
        }
      />
    </>
  );
}

function TabsDemo() {
  const { label, items } = demoText.tabs;
  return (
    <Tabs
      label={label}
      items={items.map(({ body, ...item }) => ({ ...item, content: body }))}
      className={styles.field}
    />
  );
}

function ToastButton() {
  const toast = useToast();
  const { action, message } = demoText.toast;
  return (
    <Button onClick={() => toast({ title: message, tone: "success" })}>
      {action}
    </Button>
  );
}

function ToastDemo() {
  return (
    <ToastProvider>
      <ToastButton />
    </ToastProvider>
  );
}

function TooltipDemo() {
  const { label, hint, note } = demoText.tooltip;
  return (
    <>
      <Tooltip content={hint}>
        <IconButton icon={Pencil} label={label} variant="secondary" />
      </Tooltip>
      <span>{note}</span>
    </>
  );
}

const componentDemos: Record<(typeof COMPONENT_IDS)[number], ComponentType> = {
  avatar: AvatarDemo,
  "input-text": InputDemo,
  banner: BannerDemo,
  badge: BadgeDemo,
  button: ButtonDemo,
  card: CardDemo,
  carousel: Carousel,
  dropdown: Dropdown,
  icon: IconDemo,
  checkbox: CheckboxDemo,
  radio: RadioDemo,
  switch: SwitchDemo,
  select: SelectDemo,
  textarea: TextareaDemo,
  list: List,
  "loading-indicator": LoadingDemo,
  modal: ModalDemo,
  tabs: TabsDemo,
  toast: ToastDemo,
  tooltip: TooltipDemo,
};

/** A live example for every component entry. Topics have none. */
export const demos: Partial<Record<string, ComponentType>> = componentDemos;
