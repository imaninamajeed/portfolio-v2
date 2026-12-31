"use client";

import { Check, Moon, Sun } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";

import {
  readPreference,
  restoreTheme,
  setPreference,
  subscribeTheme,
  toggleTheme,
  watchTheme,
  type ThemePreference,
} from "@/lib/theme";

import { THEME_OPTIONS } from "./theme-options";

import styles from "./theme-toggle.module.css";

const serverPreference = (): ThemePreference => "system";

/** Places where a plain "d" is typing or menu type-ahead, not the shortcut. */
const TYPING = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="menu"]';

/** Header theme menu (Light / Dark / System). Also owns the D shortcut. */
export function ThemeToggle() {
  const preference = useSyncExternalStore(subscribeTheme, readPreference, serverPreference);

  useLayoutEffect(() => {
    restoreTheme();
    return watchTheme();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "d" || e.defaultPrevented || e.repeat) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest(TYPING)) return;
      toggleTheme();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    // Non-modal, so opening it doesn't lock scroll and shift the page
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger className="icon-btn" aria-label="Theme" title="Theme (D to switch)">
        {/* Both icons are server-rendered; CSS picks one so the page never flashes the wrong icon. */}
        <Moon className={styles.moon} />
        <Sun className={styles.sun} />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className={styles.menu} align="end" sideOffset={10} collisionPadding={8}>
          <DropdownMenu.RadioGroup
            value={preference}
            onValueChange={(value) => setPreference(value as ThemePreference)}
          >
            {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
              <DropdownMenu.RadioItem key={value} value={value} className={styles.item}>
                <Icon />
                {label}
                <DropdownMenu.ItemIndicator className={styles.check}>
                  <Check />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
