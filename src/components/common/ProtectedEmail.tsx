"use client";

import * as React from "react";

/**
 * Renders user and domain in separate <span> elements so Cloudflare's streaming
 * HTML Email Obfuscator never mutates React SSR markup into `[email protected]`
 * or injects un-nonced `/cdn-cgi/scripts/.../email-decode.min.js`, while keeping
 * the visual text and clipboard copy identical for humans.
 */
export function ProtectedEmailText({
  user,
  domain,
  className,
}: {
  user: string;
  domain: string;
  className?: string;
}) {
  return (
    <span className={className}>
      <span>{user}</span>
      <span>&#64;</span>
      <span>{domain}</span>
    </span>
  );
}

interface ProtectedEmailLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  user: string;
  domain: string;
}

export function ProtectedEmailLink({
  user,
  domain,
  children,
  onClick,
  ...rest
}: ProtectedEmailLinkProps) {
  const [href, setHref] = React.useState<string>("#contact");

  React.useEffect(() => {
    if (user && domain) {
      setHref(`mailto:${user}@${domain}`);
    }
  }, [user, domain]);

  return (
    <a
      href={href}
      onClick={(e) => {
        if (onClick) onClick(e);
        if (!e.defaultPrevented && href === "#contact" && user && domain) {
          e.preventDefault();
          window.location.href = `mailto:${user}@${domain}`;
        }
      }}
      {...rest}
    >
      {children ?? <ProtectedEmailText user={user} domain={domain} />}
    </a>
  );
}
