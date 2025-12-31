import { ArrowUpRight, Clock, XCircle, Activity, TrendingUp, RefreshCw, Plus, Power, SlidersHorizontal, FileUp, AlertCircle } from 'lucide-react';
export const DashboardView = ({stats , setCurrentView, setShowAddMakeModal, setShowAddVariantModal, setShowBulkActionModal}) => (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Total Masters</div>
          <div className="text-3xl font-black text-slate-800">{stats.totalRecords}</div>
          <div className="mt-4 flex items-center gap-2 text-emerald-500 text-xs font-bold">
            <ArrowUpRight size={14} /> +4 this week
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Pending Sync</div>
          <div className="text-3xl font-black text-amber-500">{stats.pendingSync}</div>
          <div className="mt-4 flex items-center gap-2 text-slate-400 text-xs">
            <Clock size={14} /> Across 3 partners
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Sync Health</div>
          <div className="text-3xl font-black text-slate-800">{stats.syncHealth}%</div>
          <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600" style={{width: `${stats.syncHealth}%`}}></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Inactive Records</div>
          <div className="text-3xl font-black text-rose-500">{stats.inactive}</div>
          <div className="mt-4 flex items-center gap-2 text-slate-400 text-xs">
            <XCircle size={14} /> Disabled in Quote Flow
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Partner Status Cards */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-800">Partner Mapping Coverage</h3>
              <button className="text-blue-600 text-xs font-bold hover:underline">View All</button>
            </div>
            <div className="space-y-6">
              {['RAMA', 'INK', 'MTT'].map(p => (
                <div key={p} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700">{p} Integration</span>
                    <span className="text-slate-500">92% Mapped</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full flex gap-1">
                    <div className="h-full bg-emerald-500 rounded-full w-[85%]" title="Synced"></div>
                    <div className="h-full bg-amber-400 rounded-full w-[10%]" title="Pending"></div>
                    <div className="h-full bg-slate-200 rounded-full w-[5%]" title="Unmapped"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Recent Sync Activities</h3>
                <Activity size={18} className="text-slate-400" />
             </div>
             <div className="divide-y divide-slate-50">
                {[
                  { user: 'Admin', action: 'Modified IDV Range', target: 'Toyota Camry 2024', time: '12 mins ago', icon: TrendingUp, color: 'text-blue-500' },
                  { user: 'System', action: 'Bulk Make Sync', target: 'RAMA Partner', time: '1 hour ago', icon: RefreshCw, color: 'text-emerald-500' },
                  { user: 'Editor', action: 'Added New Variant', target: 'Honda Civic Hybrid', time: '3 hours ago', icon: Plus, color: 'text-purple-500' },
                  { user: 'Admin', action: 'Status Toggle', target: 'Hyundai Brand', time: 'Yesterday', icon: Power, color: 'text-rose-500' },
                ].map((log, i) => (
                  <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-slate-50 ${log.color}`}><log.icon size={16} /></div>
                      <div>
                        <div className="text-sm font-bold text-slate-800">{log.action}</div>
                        <div className="text-[10px] text-slate-400">Target: {log.target} • by {log.user}</div>
                      </div>
                    </div>
                    <div className="text-[10px] font-medium text-slate-400">{log.time}</div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Quick Actions & Alerts */}
        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-2xl shadow-xl text-white">
            <h3 className="font-bold mb-4">Master Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => {setCurrentView('make-mgmt'); setShowAddMakeModal(true)}} className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all flex flex-col items-center gap-2">
                <Plus size={20} /> <span className="text-[10px] font-bold">Add Make</span>
              </button>
              <button onClick={() => {setCurrentView('variant-mgmt'); setShowAddVariantModal(true)}} className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all flex flex-col items-center gap-2">
                <SlidersHorizontal size={20} /> <span className="text-[10px] font-bold">Add Variant</span>
              </button>
              <button onClick={() => setShowBulkActionModal(true)} className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all flex flex-col items-center gap-2">
                <FileUp size={20} /> <span className="text-[10px] font-bold">Import CSV</span>
              </button>
              <button onClick={() => setCurrentView('sync')} className="p-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition-all flex flex-col items-center gap-2">
                <RefreshCw size={20} /> <span className="text-[10px] font-bold">Force Sync</span>
              </button>
            </div>
          </div>

          <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
             <div className="flex items-center gap-2 text-orange-600 font-bold mb-2">
               <AlertCircle size={18} />
               <span className="text-sm">Attention Required</span>
             </div>
             <div className="space-y-3">
               <div className="p-3 bg-white/60 rounded-lg text-xs border border-orange-100">
                 <div className="font-bold text-orange-900">Honda Civic</div>
                 <div className="text-orange-700">MTT ID mapping is missing required Care Value ID.</div>
               </div>
               <div className="p-3 bg-white/60 rounded-lg text-xs border border-orange-100">
                 <div className="font-bold text-orange-900">IDV Alert</div>
                 <div className="text-orange-700">3 variants have Max IDV less than Min IDV.</div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
