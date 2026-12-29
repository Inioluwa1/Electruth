"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { SITE_STRINGS } from "./strings";
import type { PageMetadata } from "./types";

interface NavigationContextValue {
  pathname: string;
  search: string;
  push: (href: string) => void;
  replace: (href: string) => void;
}

const NavigationContext = createContext<NavigationContextValue>({
  pathname: "/",
  search: "",
  push: () => {},
  replace: () => {},
});

function readLocation(): { pathname: string; search: string } {
  if (typeof window === "undefined") {
    return { pathname: "/", search: "" };
  }
  return {
    pathname: window.location.pathname || "/",
    search: window.location.search || "",
  };
}

export function NavigationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loc, setLoc] = useState<{ pathname: string; search: string }>(
    readLocation
  );

  useEffect(() => {
    const handlePopState = () => {
      setLoc(readLocation());
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const navigate = useCallback((href: string, shouldReplace: boolean) => {
    if (typeof window === "undefined") {
      return;
    }
    const url = new URL(href, window.location.origin);
    const nextPath = url.pathname || "/";
    const nextSearch = url.search || "";
    const nextFull = `${nextPath}${nextSearch}${url.hash || ""}`;

    if (shouldReplace) {
      window.history.replaceState({}, "", nextFull);
    } else {
      window.history.pushState({}, "", nextFull);
    }

    setLoc({ pathname: nextPath, search: nextSearch });

    if (!shouldReplace) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  const push = useCallback(
    (href: string) => {
      navigate(href, false);
    },
    [navigate]
  );

  const replace = useCallback(
    (href: string) => {
      navigate(href, true);
    },
    [navigate]
  );

  const value = useMemo(
    () => ({
      pathname: loc.pathname,
      search: loc.search,
      push,
      replace,
    }),
    [loc.pathname, loc.search, push, replace]
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function usePathname(): string {
  return useContext(NavigationContext).pathname;
}

export function useSearchParams(): URLSearchParams {
  const { search } = useContext(NavigationContext);
  return useMemo(() => new URLSearchParams(search), [search]);
}

export function useRouter() {
  const { push, replace } = useContext(NavigationContext);
  return useMemo(() => ({ push, replace }), [push, replace]);
}

export function updateDocumentMetadata(metadata: PageMetadata): void {
  if (typeof document === "undefined") {
    return;
  }
  const formattedTitle =
    metadata.title === SITE_STRINGS.brandName
      ? `${SITE_STRINGS.brandName} | ${SITE_STRINGS.tagline}`
      : SITE_STRINGS.titleTemplate.replace("%s", metadata.title);
  document.title = formattedTitle;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", metadata.description);
  }
}

export interface LinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
}

export function Link({
  href,
  onClick,
  target,
  children,
  ...rest
}: LinkProps) {
  const { push } = useContext(NavigationContext);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(event);
    }
    if (
      event.defaultPrevented ||
      target === "_blank" ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#")
    ) {
      return;
    }
    event.preventDefault();
    push(href);
  };

  return (
    <a href={href} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
