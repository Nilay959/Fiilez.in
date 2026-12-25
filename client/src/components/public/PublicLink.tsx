import React from "react";

interface PublicLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "onClick"> {
  href: string;
  onNavigate: (path: string) => void;
  onAfterClick?: () => void;
}

export function PublicLink({
  href,
  onNavigate,
  onAfterClick,
  children,
  ...rest
}: PublicLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Allow native browser behavior for Ctrl/Cmd-click, middle-click, Shift-click, Alt-click
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      onAfterClick?.();
      return;
    }
    e.preventDefault();
    onAfterClick?.();
    onNavigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
