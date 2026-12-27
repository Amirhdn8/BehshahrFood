"use client";

import NextLink from "next/link";
import { usePathname, useParams as useNextParams } from "next/navigation";
import { useRouter as useCompatRouter } from "next/compat/router";
import { useEffect, useState } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";

const STATE_KEY = "__behshahr_food_navigation_state__";

export function useNavigate() {
  const router = useCompatRouter();

  return (href: string | number, options?: { state?: unknown }) => {
    if (typeof href === "number") {
      if (router) {
        router.back();
      } else if (typeof window !== "undefined") {
        window.history.back();
      }
      return;
    }

    if (typeof window !== "undefined") {
      try {
        if (options?.state !== undefined) {
          sessionStorage.setItem(STATE_KEY, JSON.stringify(options.state));
        } else {
          sessionStorage.removeItem(STATE_KEY);
        }
      } catch {
        // ادامه مسیریابی حتی در صورت در دسترس نبودن sessionStorage
      }
    }

    if (router) {
      void router.push(href);
    } else if (typeof window !== "undefined") {
      window.location.assign(href);
    }
  };
}

export function useLocation() {
  const pathname = usePathname();
  const router = useCompatRouter();

  const currentPath =
    pathname ?? router?.asPath?.split("?")[0]?.split("#")[0] ?? null;

  const [state, setState] = useState<any>(undefined);

  useEffect(() => {
    try {
      setState(
        JSON.parse(sessionStorage.getItem(STATE_KEY) || "null") ?? undefined,
      );
    } catch {
      setState(undefined);
    }
  }, [currentPath]);

  return {
    pathname: currentPath,
    state,
  };
}

export function useParams<
  T extends Record<string, string | string[] | undefined> = Record<
    string,
    string | string[] | undefined
  >,
>() {
  const appParams = useNextParams<T>();
  const pagesRouter = useCompatRouter();

  const pagesParams = pagesRouter?.query ?? {};

  return {
    ...(appParams ?? {}),
    ...pagesParams,
  } as T;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string;
  children?: ReactNode;
};

export function Link({ to, ...props }: LinkProps) {
  return <NextLink href={to} {...props} />;
}

type NavLinkProps = Omit<LinkProps, "className" | "children"> & {
  end?: boolean;
  className?: string | ((args: { isActive: boolean }) => string);
  children?: ReactNode | ((args: { isActive: boolean }) => ReactNode);
};

export function NavLink({
  to,
  end,
  className,
  children,
  ...props
}: NavLinkProps) {
  const pathname = usePathname();
  const router = useCompatRouter();

  const currentPath =
    pathname ?? router?.asPath?.split("?")[0]?.split("#")[0] ?? null;

  const isActive =
    currentPath !== null &&
    (end
      ? currentPath === to
      : currentPath === to || currentPath.startsWith(`${to}/`));

  const resolvedClass =
    typeof className === "function" ? className({ isActive }) : className;

  return (
    <NextLink
      href={to}
      className={resolvedClass}
      aria-current={isActive ? "page" : undefined}
      {...props}
    >
      {typeof children === "function" ? children({ isActive }) : children}
    </NextLink>
  );
}

export function Outlet({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}
