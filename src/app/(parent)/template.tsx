export default function ParentTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="tp-page-enter">{children}</div>;
}
