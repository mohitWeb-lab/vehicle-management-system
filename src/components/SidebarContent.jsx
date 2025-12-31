import {
  Car,
  Copy,
  Fuel,
  LayoutDashboard,
  Link2,
  Power,
  RefreshCw,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";
import { SidebarItem } from "./SidebarItem";

const MAIN_ITEMS = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    view: "dashboard",
  },
  {
    icon: Link2,
    label: "Make Master",
    view: "make-mgmt",
  },
  {
    icon: Copy,
    label: "Model Master",
    view: "model-mgmt",
  },
  {
    icon: SlidersHorizontal,
    label: "Variant Master",
    view: "variant-mgmt",
  },
  {
    icon: Fuel,
    label: "Type Master",
    view: "type-mgmt",
  },
  {
    icon: TrendingUp,
    label: "Vehicle IDVs",
    view: "vehicle-mgmt",
  },
];

const SYSTEM_ITEMS = [
  {
    icon: RefreshCw,
    label: "System Sync",
    view: "sync",
  },
];

export const SidebarContent = ({
  currentView,
  setCurrentView,
  setIsSidebarOpen,
}) => (
  <div className="flex flex-col h-full">
    {/* Header */}
    <div className="flex items-center gap-3 mb-10 px-3">
      <div className="p-2 bg-blue-600 rounded-lg shadow-lg">
        <Car size={24} />
      </div>
      <div className="text-left">
        <h1 className="text-lg font-bold tracking-tight">VMS Master</h1>
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
          Enterprise Suite
        </span>
      </div>
    </div>

    {/* Navigation */}
    <div className="flex-1 space-y-1">
      {MAIN_ITEMS.map(({ icon, label, view }) => (
        <SidebarItem
          key={view}
          icon={icon}
          label={label}
          view={view}
          active={currentView === view}
          setCurrentView={setCurrentView}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      ))}

      <p className="text-[10px] font-bold text-slate-500 uppercase px-3 mt-6 mb-2 tracking-widest text-left">
        System
      </p>

      {SYSTEM_ITEMS.map(({ icon, label, view }) => (
        <SidebarItem
          key={view}
          icon={icon}
          label={label}
          view={view}
          active={currentView === view}
          setCurrentView={setCurrentView}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      ))}
    </div>

    {/* Logout */}
    <div className="mt-auto pt-6 border-t border-slate-800">
      <button className="flex items-center gap-3 w-full p-3 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
        <Power size={18} />
        Logout
      </button>
    </div>
  </div>
);
