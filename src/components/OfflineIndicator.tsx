import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../utils/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      data-testid="offline-indicator"
      className="fixed top-[68px] left-4 md:top-auto md:bottom-4 z-[80] inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-[#181B20]/95 px-3 py-1.5 md:px-3.5 md:py-2 text-xs font-medium text-amber-100 shadow-xl backdrop-blur-md"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
      <span className="sm:hidden">Mode offline</span>
      <span className="hidden sm:inline">Mode offline — data tersimpan ditampilkan</span>
    </div>
  );
}
