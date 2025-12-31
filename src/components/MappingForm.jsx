import { Globe } from 'lucide-react';
export const MappingForm = ({ data, setData }) => (
  <div className="space-y-4">
    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-100">
      <div className="flex items-center gap-3 text-left">
        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
          <Globe size={18} />
        </div>
        <div>
          <div className="text-sm font-bold text-blue-900">
            Unified Care Values
          </div>
          <div className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">
            Auto-Sync Mapping
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() =>
          setData({ ...data, useDefaultCare: !data.useDefaultCare })
        }
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          data.useDefaultCare ? "bg-blue-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            data.useDefaultCare ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
    {!data.useDefaultCare && (
      <div className="space-y-3">
        {["rama", "ink", "mtt"].map((company) => (
          <div
            key={company}
            className="p-3 border border-slate-100 rounded-xl bg-white space-y-2 text-left"
          >
            <div className="text-[10px] font-black text-slate-800 uppercase tracking-widest">
              {company} Config
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Care ID"
                className="w-full p-2 border border-slate-200 rounded text-[11px]"
                value={data[company].id}
                onChange={(e) =>
                  setData({
                    ...data,
                    [company]: { ...data[company], id: e.target.value },
                  })
                }
              />
              <input
                type="text"
                placeholder="Value ID"
                className="w-full p-2 border border-slate-200 rounded text-[11px]"
                value={data[company].valueId}
                onChange={(e) =>
                  setData({
                    ...data,
                    [company]: { ...data[company], valueId: e.target.value },
                  })
                }
              />
              <input
                type="text"
                placeholder="Description"
                className="w-full p-2 border border-slate-200 rounded text-[11px] col-span-2"
                value={data[company].description}
                onChange={(e) =>
                  setData({
                    ...data,
                    [company]: {
                      ...data[company],
                      description: e.target.value,
                    },
                  })
                }
              />
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);
