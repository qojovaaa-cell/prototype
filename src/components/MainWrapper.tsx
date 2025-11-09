import { useDrawer } from '@/context/DrawerProvider';

interface WrapperProps {
  children: React.ReactNode;
}

const MainWrapper: React.FC<WrapperProps> = ({ children }) => {
  const { isDrawerOpen, isSidebarOpen, drawerWidth, miniDrawerWidth } = useDrawer();

  return (
    <main
      className="flex-grow mt-16"
      style={{
        marginLeft: isDrawerOpen ? `${drawerWidth}px` : `${miniDrawerWidth}px`,
        width: isDrawerOpen
          ? `calc(100vw - ${drawerWidth + 15}px)`
          : `calc(100vw - ${miniDrawerWidth + 15}px)`,
        minHeight: 'calc(100vh - 64px)',
      }}
    >
      {children}
    </main>
  )
}

export default MainWrapper