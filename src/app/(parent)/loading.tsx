import { BrandLoader } from "@/components/ui/brand-loader";

export default function ParentLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <BrandLoader label="Loading parent portal" />
    </div>
  );
}
