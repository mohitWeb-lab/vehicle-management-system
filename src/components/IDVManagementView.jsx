import { FileUp, Plus, CheckSquare, Square } from 'lucide-react';
import { BulkActionBar } from './BulkActionBar';
import { FilterBar } from './FilterBar';
import { SyncIcon } from './SyncIcon';
export const IDVManagementView = ({
  filterIDVs,
  types,
  variants,
  models,
  selectedIds,
  globalSearch,
  setGlobalSearch,
  setShowBulkActionModal,
  setShowAddIDVModal,
  updateIDVRange,
  handleBulkStatus,
  toggleAll,
  isSyncing,
  toggleSelection
}) => {
  const visibleData = filterIDVs();
  return (
    <div className="space-y-6 text-left animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Vehicle IDV Master
          </h2>
          <p className="text-slate-500 text-sm">
            Manage Min-Max Recommended IDV ranges per Year & Variant.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowBulkActionModal(true)}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 bg-white text-slate-600 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors"
          >
            <FileUp size={16} /> Bulk Import
          </button>
          <button
            onClick={() => setShowAddIDVModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-600/10 hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} /> Add IDV Range
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <BulkActionBar selectedIds={selectedIds} handleBulkStatus={handleBulkStatus} isSyncing={isSyncing}  />
          <FilterBar category="idv" globalSearch={globalSearch} setGlobalSearch={setGlobalSearch} />
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-4 w-10">
                    <button onClick={() => toggleAll(visibleData)} className="text-slate-400 hover:text-blue-600">
                      {selectedIds.length === visibleData.length && visibleData.length > 0 ? <CheckSquare size={18} /> : <Square size={18} />}
                    </button>
                  </th>
                  <th className="px-6 py-4 text-[15px] font-black text-slate-400 uppercase">Variant Details</th>
                  <th className="px-6 py-4 text-[15px] font-black text-slate-400 uppercase text-center">Year</th>
                  <th className="px-6 py-4 text-[15px] font-black text-slate-400 uppercase text-center">Usage</th>
                  {['RAMA', 'INK', 'MTT'].map(c => <th key={c} className="px-6 py-4 text-[15px] font-black text-slate-400 uppercase border-l border-slate-100">{c} Range</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {visibleData.map(v => {
                  const variant = variants.find(varItem => varItem.id === v.variantId);
                  const model = models.find(m => m.id === variant?.modelId);
                  const isSelected = selectedIds.includes(v.id);
                  return (
                    <tr key={v.id} className={`hover:bg-slate-50/30 transition-colors ${isSelected ? 'bg-blue-50/40' : ''}`}>
                      <td className="px-6 py-4">
                        <button onClick={() => toggleSelection(v.id)} className={`${isSelected ? 'text-blue-600' : 'text-slate-300'}`}>
                          {isSelected ? <CheckSquare size={18} /> : <Square size={18} />}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <SyncIcon status={v.syncStatus} />
                          <div className="font-bold text-slate-800 text-sm md:text-lg">{variant?.name || 'Unknown'}</div>
                        </div>
                        <div className="text-[12px] text-slate-400">{model?.name} • {types.find(t => t.id === variant?.typeId)?.name}</div>
                      </td>
                      <td className="px-6 py-4 text-center font-bold text-slate-600 text-sm md:text-lg">{v.year}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-1 rounded text-[16px] font-bold uppercase ${v.usageType === 'unused' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>{v.usageType}</span>
                      </td>
                      {['rama', 'ink', 'mtt'].map(c => (
                        <td key={c} className="px-6 py-4 border-l border-slate-100">
                          <div className="flex items-center gap-1">
                            <input type="number" className="w-24 p-1 text-[12px] bg-slate-50 border rounded font-mono text-center outline-none focus:border-blue-300" value={v.companies[c].min} onChange={e => updateIDVRange(v.id, c, 'min', e.target.value)} />
                            <span className="text-slate-300">-</span>
                            <input type="number" className="w-24 p-1 text-[12px] bg-slate-50 border rounded font-mono text-center outline-none focus:border-blue-300" value={v.companies[c].max} onChange={e => updateIDVRange(v.id, c, 'max', e.target.value)} />
                          </div>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
    </div>
  );
};
