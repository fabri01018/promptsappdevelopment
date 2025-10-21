import { Sidebar } from '@/components/sidebar';
import { useSidebar } from '@/contexts/sidebar-context';
import React from 'react';

export function SidebarWrapper() {
  const { isOpen, closeSidebar } = useSidebar();
  
  return <Sidebar isOpen={isOpen} onClose={closeSidebar} />;
}
