"use client";

import { FileText, Mail, Search, SunMoon } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import { CASES, NAV, SITE } from "@/data/portfolio";
import { resumePdfHref } from "@/data/resume";
import { readPreference, setPreference, subscribeTheme, toggleTheme, type ThemePreference } from "@/lib/theme";

import { openCase } from "./case-dialog";
import { Github, Icon, Linkedin } from "./icon";
import { SECTION_ICONS } from "./section-icons";
import { THEME_OPTIONS } from "./theme-options";

const PAGES = [
  ...NAV.map(({ href, label }) => ({ href: `/${href}`, label, icon: SECTION_ICONS[href] })),
  { href: "/#contact", label: "Contact", icon: SECTION_ICONS["#contact"] },
  { href: SITE.resume, label: "Résumé", icon: FileText },
];

const serverPreference = (): ThemePreference => "system";

const goTo = (href: string) => window.location.assign(href);
const openTab = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

/** Search button in the header plus the ⌘K / Ctrl+K command menu it opens. */
export function CommandMenu() {
  const [open, setOpen] = useState(false);
  // An open case study is a native modal, so the menu has to render inside it to be usable
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const preference = useSyncExternalStore(subscribeTheme, readPreference, serverPreference);
  const trigger = useRef<HTMLButtonElement>(null);
  const pending = useRef<(() => void) | null>(null);

  const show = () => {
    setContainer(document.querySelector<HTMLElement>("dialog[open]"));
    setOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (e.repeat) return;
      if (open) setOpen(false);
      else show();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  /** Closes the menu, then runs the action once its scroll lock and focus trap are gone. */
  const run = (action: () => void) => {
    pending.current = action;
    setOpen(false);
  };

  const onCloseAutoFocus = (e: Event) => {
    const action = pending.current;
    if (!action) return;
    pending.current = null;
    e.preventDefault();
    trigger.current?.focus({ preventScroll: true });
    action();
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="icon-btn"
        onClick={show}
        aria-label="Search"
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        title="Search (⌘K or Ctrl+K)"
      >
        <Search />
      </button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        container={container}
        onCloseAutoFocus={onCloseAutoFocus}
        title="Command menu"
        description="Search pages, projects, links and theme settings"
      >
        <Command loop>
          <CommandInput placeholder="Search pages, projects, theme…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Go to">
              {PAGES.map(({ href, label, icon: PageIcon }) => (
                <CommandItem key={href} value={label} keywords={href === SITE.resume ? ["resume", "cv"] : undefined} onSelect={() => run(() => goTo(href))}>
                  <PageIcon />
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Projects">
              {CASES.map((c) => (
                <CommandItem key={c.id} value={c.title} keywords={[c.short, c.domain, ...c.stack]} onSelect={() => run(() => openCase(c.id))}>
                  <Icon name={c.icon} />
                  {c.title}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Theme">
              <CommandItem value="Toggle theme" keywords={["dark", "light", "mode"]} onSelect={() => run(toggleTheme)}>
                <SunMoon />
                Toggle theme
                <CommandShortcut>D</CommandShortcut>
              </CommandItem>
              {THEME_OPTIONS.map(({ value, label, icon: ThemeIcon }) => (
                <CommandItem
                  key={value}
                  value={`${label} theme`}
                  keywords={["mode", "appearance"]}
                  data-checked={preference === value}
                  onSelect={() => run(() => setPreference(value))}
                >
                  <ThemeIcon />
                  {label}
                  {preference === value && <span className="sr-only">(current)</span>}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Links">
              <CommandItem value="Résumé PDF" keywords={["resume", "cv", "download"]} onSelect={() => run(() => openTab(resumePdfHref("ats")))}>
                <FileText />
                Résumé PDF
              </CommandItem>
              <CommandItem value="Email" keywords={["contact", "mail"]} onSelect={() => run(() => goTo(`mailto:${SITE.email}`))}>
                <Mail />
                Email
              </CommandItem>
              <CommandItem value="GitHub" onSelect={() => run(() => openTab(SITE.github))}>
                <Github />
                GitHub
              </CommandItem>
              <CommandItem value="LinkedIn" onSelect={() => run(() => openTab(SITE.linkedin))}>
                <Linkedin />
                LinkedIn
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
