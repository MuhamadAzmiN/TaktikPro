export default function DashboardTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="tp-page-enter">{children}</div>;
}
