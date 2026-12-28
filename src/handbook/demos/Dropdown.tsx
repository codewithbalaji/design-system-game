import { ChevronDown } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { useState } from "react";
import { Button, Icon } from "@/design-system/components";
import styles from "./demos.module.css";
import { demoText } from "./text";

/** When to use: only as the Handbook example. The game itself has no menu. */
export function Dropdown() {
  const text = demoText.dropdown;
  const [chosen, setChosen] = useState<string | null>(null);
  return (
    <>
      <DropdownMenu.Root modal={false}>
        <DropdownMenu.Trigger asChild>
          <Button>
            {text.button}
            <Icon icon={ChevronDown} />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="start"
            sideOffset={8}
            className={styles.menu}
          >
            {text.items.map((item) => (
              <DropdownMenu.Item
                key={item}
                onSelect={() => setChosen(item)}
                className={styles.menuItem}
              >
                {item}
              </DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
      <span role="status">{chosen && text.chosen(chosen)}</span>
    </>
  );
}
