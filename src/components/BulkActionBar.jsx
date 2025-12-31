import { CheckCircle2, Loader2, Power, RefreshCw } from 'lucide-react';
export const BulkActionBar = ({ selectedIds, handleBulkStatus, handleBulkSync, isSyncing }) => {
  if (selectedIds.length === 0) return null;
  return (
    <div className="flex items-center justify-between px-6 py-3 bg-blue-600 text-white animate-in slide-in-from-top duration-300">
      <div className="flex items-center gap-4">
        <span className="text-sm font-bold md:text-base">
          {selectedIds.length} items selected
        </span>
        <div className="h-4 w-px bg-blue-400"></div>
        <div className="flex gap-2">
          <button
            onClick={() => handleBulkStatus("active")}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-xs md:text-sm font-bold transition-colors flex items-center gap-1"
          >
            <CheckCircle2 size={14} /> Mark Active
          </button>
          <button
            onClick={() => handleBulkStatus("inactive")}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-xs md:text-sm font-bold transition-colors flex items-center gap-1"
          >
            <Power size={14} /> Mark Inactive
          </button>
        </div>
      </div>
      <button
        onClick={handleBulkSync}
        disabled={isSyncing}
        className="px-4 py-1.5 bg-white text-blue-600 rounded-lg text-xs md:text-sm font-bold shadow-lg flex items-center gap-2 hover:bg-blue-50 transition-colors disabled:opacity-50"
      >
        {isSyncing ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <RefreshCw size={14} />
        )}
        Sync Selected to Partners
      </button>
    </div>
  );
};
