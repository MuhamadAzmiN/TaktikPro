import { BrandLoader } from "@/components/ui/brand-loader";

export default function DashboardLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <BrandLoader label="Preparing club data" />
    </div>
  );
}
