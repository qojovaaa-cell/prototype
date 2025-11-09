import { createContext, type ReactNode, useContext, useState } from 'react';

interface DrawerContextType {
  isDrawerOpen: boolean;
  toggleDrawer: () => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  drawerWidth: number;
  sidebarDrawerWidth: number;
  miniDrawerWidth: number;
}

const DrawerContext = createContext<DrawerContextType | undefined>(undefined);

export const DrawerProvider = ({ children }: { children: ReactNode }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const drawerWidth = 240;
  const sidebarDrawerWidth = 350;
  const miniDrawerWidth = 50;

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <DrawerContext.Provider value={{
      isDrawerOpen,
      toggleDrawer,
      isSidebarOpen,
      toggleSidebar,
      drawerWidth,
      sidebarDrawerWidth,
      miniDrawerWidth
    }}>
      <div style={{ height: '100vh' }}>
        {children}
      </div>
    </DrawerContext.Provider>
  );
};

export const useDrawer = () => {
  const context = useContext(DrawerContext);
  if (!context) {
    throw new Error('useDrawer must be used within a DrawerProvider');
  }
  return context;
};