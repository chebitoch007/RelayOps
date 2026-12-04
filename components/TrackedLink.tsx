"use client";

import type { AnchorHTMLAttributes } from "react";

declare global {
  interface Window {
    posthog?: {
      capture: (event: string, properties?: Record<string, string | number | boolean>) => void;
    };
  }
}

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: string;
  eventProperties?: Record<string, string | number | boolean>;
};

export default function TrackedLink({
  event,
  eventProperties,
  onClick,
  ...props
}: TrackedLinkProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) window.posthog?.capture(event, eventProperties);
      }}
    />
  );
}
