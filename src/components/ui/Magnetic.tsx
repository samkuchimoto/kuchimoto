/**
 * Was a hover drift toward the cursor. The institutional site (3 Dec 2026) keeps controls still, so this is now a
 * plain wrapper; callers keep their layout classes.
 */
export function Magnetic({
  children,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
