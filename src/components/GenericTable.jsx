import { FileUp, Plus, CheckSquare, Square} from 'lucide-react';
import { BulkActionBar } from './BulkActionBar';
import { FilterBar } from './FilterBar';
import { SyncIcon } from './SyncIcon';
export const GenericTable = ({
  data,
  category,
  onAdd,
  filterData,
  selectedIds,
  globalSearch,
  setGlobalSearch,
  setSelectedIds,
  handleBulkStatus,
  handleBulkSync,
  isSyncing,
  setShowBulkActionModal,
  toggleStatus,
    updateNestedCareValue
}) => {
  const visibleData = filterData(data, category);
  return (
    <div className="space-y-6 text-left animate-in fade-in duration-500">
     <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 capitalize">{category} Master</h2>
            <p className="text-slate-500 text-sm">Manage {category} configurations and mappings.</p>
          </div>
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
             <button onClick={() => setShowBulkActionModal(true)} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 bg-white text-slate-600 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors">
               <FileUp size={16} /> Bulk
             </button>
             <button onClick={onAdd} className="flex-2 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-600/10 hover:bg-blue-700 transition-colors">
               <Plus size={16} /> Add {category}
             </button>
          </div>
        </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <BulkActionBar
          selectedIds={selectedIds}
          handleBulkStatus={handleBulkStatus}
          handleBulkSync={handleBulkSync}
          isSyncing={isSyncing}
        />
        <FilterBar
          category={category}
          globalSearch={globalSearch}
          setGlobalSearch={setGlobalSearch}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 w-10">
                  <button
                    onClick={() => {
                      if (selectedIds.length === visibleData.length)
                        setSelectedIds([]);
                      else setSelectedIds(visibleData.map((d) => d.id));
                    }}
                    className="text-slate-400 hover:text-blue-600"
                  >
                    {selectedIds.length === visibleData.length &&
                    visibleData.length > 0 ? (
                      <CheckSquare size={18} />
                    ) : (
                      <Square size={18} />
                    )}
                  </button>
                </th>
                <th className="px-6 py-4 text-[15px] font-black text-slate-400 uppercase">
                  {category} Info
                </th>
                <th className="px-6 py-4 text-[15px] font-black text-slate-400 uppercase text-center">
                  Status
                </th>
                {["RAMA", "INK", "MTT"].map((c) => (
                  <th
                    key={c}
                    className="px-6 py-4 text-[15px] font-black text-slate-400 uppercase border-l border-slate-100"
                  >
                    {c} Mapping
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {visibleData.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <tr
                    key={item.id}
                    className={`hover:bg-slate-50/30 transition-colors ${
                      isSelected ? "bg-blue-50/40" : ""
                    }`}
                  >
                    <td className="px-6 py-4">
                      <button
                        onClick={() =>
                          setSelectedIds((prev) =>
                            prev.includes(item.id)
                              ? prev.filter((i) => i !== item.id)
                              : [...prev, item.id]
                          )
                        }
                        className={`${
                          isSelected ? "text-blue-600" : "text-slate-300"
                        }`}
                      >
                        {isSelected ? (
                          <CheckSquare size={18} />
                        ) : (
                          <Square size={18} />
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <SyncIcon status={item.syncStatus} />
                        <div className="font-bold text-slate-800">
                          {item.name}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => toggleStatus(item.id, category)}
                        className={`px-3 py-1 rounded-full text-[12px] font-black uppercase transition-colors ${
                          item.status === "active"
                            ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                            : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                        }`}
                      >
                        {item.status}
                      </button>
                    </td>
                    {["rama", "ink", "mtt"].map((c) => (
                      <td
                        key={c}
                        className="px-6 py-4 border-l border-slate-100 space-y-1"
                      >
                        <div className="flex gap-1">
                          <input
                            className="w-1/2 p-1 text-[12px] bg-slate-50 border rounded font-mono"
                            value={item.careValues[c].id}
                            onChange={(e) =>
                              updateNestedCareValue(
                                item.id,
                                c,
                                "id",
                                e.target.value,
                                category
                              )
                            }
                          />
                          <input
                            className="w-1/2 p-1 text-[12px] bg-slate-50 border rounded font-mono"
                            value={item.careValues[c].valueId}
                            onChange={(e) =>
                              updateNestedCareValue(
                                item.id,
                                c,
                                "valueId",
                                e.target.value,
                                category
                              )
                            }
                          />
                        </div>
                        <input
                          className="w-full p-1 text-[12px] bg-slate-50 border rounded italic"
                          value={item.careValues[c].description}
                          onChange={(e) =>
                            updateNestedCareValue(
                              item.id,
                              c,
                              "description",
                              e.target.value,
                              category
                            )
                          }
                        />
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
