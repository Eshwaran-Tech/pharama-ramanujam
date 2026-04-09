import { useTabs } from '@/context/TabContext';
import { X, ChevronLeft, ChevronRight, Layout } from 'lucide-react';
import { UserButton } from '@clerk/nextjs';

export default function TabHeader() {
  const { tabs, activeTabId, setActiveTab, removeTab } = useTabs();

  if (tabs.length === 0) return (
    <div className="flex items-center justify-between bg-[#0f172a] border-b border-slate-800 px-4 h-10 shadow-inner">
      <div className="flex items-center gap-2">
        <Layout className="w-3.5 h-3.5 text-blue-400" />
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Workbench</span>
      </div>
      <UserButton />
    </div>
  );

  return (
    <div className="flex items-center gap-1 bg-[#0f172a] border-b border-slate-800 px-2 h-10 shadow-inner">
      <div className="flex items-center gap-2 px-3 border-r border-slate-800 mr-2">
        <Layout className="w-3.5 h-3.5 text-blue-400" />
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Workbench</span>
      </div>
      
      <div className="flex-1 flex items-center gap-1 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              group relative flex items-center gap-2 px-4 h-8 rounded-t-lg transition-all cursor-pointer border-t border-x
              ${activeTabId === tab.id 
                ? 'bg-[#1e293b] border-slate-700 text-white shadow-lg z-10' 
                : 'bg-transparent border-transparent text-slate-500 hover:text-slate-300 hover:bg-slate-900/50'}
            `}
          >
            <span className="text-xs font-medium whitespace-nowrap">{tab.title}</span>
            <button
              onClick={(e) => removeTab(tab.id, e)}
              className={`
                p-0.5 rounded-md hover:bg-slate-700 transition-colors
                ${activeTabId === tab.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
              `}
            >
              <X className="w-3 h-3" />
            </button>
            
            {activeTabId === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
            )}
          </div>
        ))}
      </div>

      <div className="pl-4 pr-2 flex items-center border-l border-slate-800 h-6">
        <UserButton />
      </div>
    </div>
  );
}
