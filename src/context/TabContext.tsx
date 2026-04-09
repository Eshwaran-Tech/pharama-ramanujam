'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface Tab {
  id: string;
  title: string;
  href: string;
  active: boolean;
}

interface TabContextType {
  tabs: Tab[];
  activeTabId: string | null;
  addTab: (title: string, href: string) => void;
  removeTab: (id: string, e?: React.MouseEvent) => void;
  setActiveTab: (id: string) => void;
}

const TabContext = createContext<TabContextType | undefined>(undefined);

export function TabProvider({ children }: { children: ReactNode }) {
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Sync with initial pathname
  useEffect(() => {
    if (tabs.length === 0 && pathname !== '/login') {
      const title = getTitleFromPath(pathname);
      addTab(title, pathname);
    }
  }, []);

  const getTitleFromPath = (path: string) => {
    if (path === '/') return 'Dashboard';
    const parts = path.split('/').filter(Boolean);
    return parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
  };

  const addTab = (title: string, href: string) => {
    const existingTab = tabs.find(t => t.href === href);
    if (existingTab) {
      setActiveTabId(existingTab.id);
      router.push(href);
      return;
    }

    const newTab: Tab = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      href,
      active: true
    };

    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
    router.push(href);
  };

  const removeTab = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    setTabs(prev => {
      const newTabs = prev.filter(t => t.id !== id);
      if (activeTabId === id && newTabs.length > 0) {
        const lastTab = newTabs[newTabs.length - 1];
        setActiveTabId(lastTab.id);
        router.push(lastTab.href);
      } else if (newTabs.length === 0) {
        setActiveTabId(null);
        router.push('/');
      }
      return newTabs;
    });
  };

  const setActiveTab = (id: string) => {
    const tab = tabs.find(t => t.id === id);
    if (tab) {
      setActiveTabId(id);
      router.push(tab.href);
    }
  };

  return (
    <TabContext.Provider value={{ tabs, activeTabId, addTab, removeTab, setActiveTab }}>
      {children}
    </TabContext.Provider>
  );
}

export function useTabs() {
  const context = useContext(TabContext);
  if (context === undefined) {
    throw new Error('useTabs must be used within a TabProvider');
  }
  return context;
}
