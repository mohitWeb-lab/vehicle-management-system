export const SidebarItem = ({
  icon: Icon,
  label,
  view,
  active,
  setCurrentView,
  setIsSidebarOpen
}) => (
  <button
    onClick={() => {
      setCurrentView(view)
      setIsSidebarOpen(false)
    }}
      className={`flex items-center gap-3 w-full p-3 rounded-lg text-sm md:text-lg font-medium transition-all cursor-pointer ${
        active ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`} 
  >
    {Icon && <Icon size={22} />} {label}
  </button>
);
