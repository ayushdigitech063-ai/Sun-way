import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3 text-[#5A687A]">
      <Loader2 className="w-7 h-7 animate-spin text-[#D99A20]" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}
