export default function PublicTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="tp-page-enter">{children}</div>;
}
