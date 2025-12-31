import { Search } from 'lucide-react';
export const FilterBar = ({ category , globalSearch, setGlobalSearch, statusFilter, setStatusFilter}) => (
    <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-wrap gap-4 items-center">
      <div className="relative flex-1 min-w-[240px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input 
          type="text" 
          placeholder={`Search ${category}...`} 
          value={globalSearch} 
          onChange={e => setGlobalSearch(e.target.value)} 
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20" 
        />
      </div>

      <div className="flex gap-2 items-center">
        <span className="text-[10px] font-black text-slate-400 uppercase">Status</span>
        <select className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs outline-none" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
    </div>
  );
