import { CheckCircle2, History, AlertCircle } from 'lucide-react';
export const SyncIcon = ({ status }) => {
  if (status === "synced")
    return (
      <CheckCircle2 size={12} className="text-emerald-500" title="Synced" />
    );
  if (status === "pending")
    return (
      <History
        size={12}
        className="text-amber-500"
        title="Changes Pending Sync"
      />
    );
  return (
    <AlertCircle size={12} className="text-rose-500" title="Sync Failed" />
  );
};
