import { Link, type LinkProps } from "@tanstack/react-router";

interface PageLinkProps {
  to: LinkProps["to"];
  children: string;
  className?: string;
}

export const PageLink = ({ to, children, className = "" }: PageLinkProps) => (
  <Link
    to={to}
    className={`page-link ${className}`}
  >
    {children}
  </Link>
);
