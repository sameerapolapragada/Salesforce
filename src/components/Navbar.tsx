"use client";

import { Calendar, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { PrimaryButton } from "@/components/PrimaryButton";
import { containerClass } from "@/components/Container";
import { SubscribeButton } from "@/components/subscription/SubscribeButton";
import { navigation, siteConfig } from "@/data/site";
import { cn, isExternalUrl } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const menuId = useId();
  const titleId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    function closeOnDesktop() {
      if (media.matches) {
        setMenuPath(null);
      }
    }

    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panelItems = panelRef.current
      ? Array.from(
          panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
        )
      : [];
    const focusable = [buttonRef.current, ...panelItems].filter(
      (item): item is HTMLElement => item !== null,
    );
    (panelItems[0] ?? buttonRef.current)?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuPath(null);
        buttonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
    };
  }, [open]);

  function closeMenu(restoreFocus = true) {
    setMenuPath(null);
    if (restoreFocus) buttonRef.current?.focus();
  }

  function openMenu() {
    setMenuPath(pathname);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas">
      <div className={cn(containerClass, "relative")}>
        <div className="grid h-[4.5rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Link href="/" className="min-w-0 justify-self-start rounded-sm">
            <span className="block truncate text-[15px] font-medium leading-tight tracking-tight text-ink">
              {siteConfig.name}
            </span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
              {siteConfig.role}
            </span>
          </Link>

          <nav className="hidden justify-self-center lg:block" aria-label="Primary">
            <ul className="flex items-center gap-5 xl:gap-7">
              {navigation.map((item) => {
                const active = isActive(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex py-1 text-[13px] text-muted transition-colors duration-200 hover:text-ink xl:text-sm",
                        active && "text-ink",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -bottom-1.5 left-0 h-px w-full bg-accent transition-opacity duration-200",
                          active ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-50 justify-self-end">
            <div className="hidden items-center gap-4 lg:flex">
              <SubscribeButton variant="nav" sourcePage={pathname} />
              <PrimaryButton
                href={siteConfig.bookingUrl}
                external={isExternalUrl(siteConfig.bookingUrl)}
                size="sm"
                icon={<Calendar size={16} strokeWidth={1.5} />}
              >
                {siteConfig.bookingLabel}
              </PrimaryButton>
            </div>
            <button
              ref={buttonRef}
              type="button"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-ink lg:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => (open ? closeMenu() : openMenu())}
            >
              {open ? (
                <X size={22} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>

        {open ? (
          <div className="lg:hidden">
            <button
              type="button"
              className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 cursor-pointer bg-ink/20"
              aria-label="Close menu"
              onClick={() => closeMenu()}
            />
            <div
              id={menuId}
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="absolute inset-x-0 top-full z-50 border-b border-line bg-canvas"
            >
              <p id={titleId} className="sr-only">
                Menu
              </p>
              <nav aria-label="Mobile" className="px-6 py-4">
                <ul className="flex flex-col">
                  {navigation.map((item) => {
                    const active = isActive(pathname, item.href);

                    return (
                      <li key={item.href} className="border-b border-line last:border-b-0">
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "inline-flex py-3.5 text-base text-muted",
                            active && "text-ink",
                          )}
                        >
                          <span
                            className={cn(
                              "border-b pb-0.5",
                              active ? "border-accent" : "border-transparent",
                            )}
                          >
                            {item.label}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex flex-col items-start gap-4 pt-4 pb-2">
                  <SubscribeButton
                    variant="nav"
                    sourcePage={pathname}
                    className="px-1 py-1"
                    onPress={() => closeMenu(false)}
                  />
                  <PrimaryButton
                    href={siteConfig.bookingUrl}
                    external={isExternalUrl(siteConfig.bookingUrl)}
                    className="w-full"
                    icon={<Calendar size={16} strokeWidth={1.5} />}
                  >
                    {siteConfig.bookingLabel}
                  </PrimaryButton>
                </div>
              </nav>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
