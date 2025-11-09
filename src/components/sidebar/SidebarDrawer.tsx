import { Drawer, Toolbar } from '@mui/material'
import { useDrawer } from '../../context/DrawerProvider';
import { Menu } from 'lucide-react';
import { IconButton } from '@/lib/mui';

interface SidebarDrawerProps {
  children?: React.ReactNode;
  // You can add props here if needed in the future
}

const SidebarDrawer = ({ children }: SidebarDrawerProps) => {
  const { isSidebarOpen, toggleSidebar, sidebarDrawerWidth, miniDrawerWidth } = useDrawer();

  return (
    <>
      {
        isSidebarOpen ? (
          <Drawer
            variant="permanent"
            anchor="right"
            sx={{
              width: isSidebarOpen ? sidebarDrawerWidth : miniDrawerWidth,
              flexShrink: 0,
              whiteSpace: 'nowrap',
              boxSizing: 'border-box',
              '& .MuiDrawer-paper': {
                width: isSidebarOpen ? sidebarDrawerWidth : miniDrawerWidth,
                boxSizing: 'border-box',
                backgroundColor: '#0e1928',
                opacity: 0.95,
                color: 'white',
                zIndex: 1000,
                transition: 'width 0.3s cubic-bezier(0.4, 0, 0.6, 1)',
                overflowX: 'hidden',
                overflowY: 'auto',
              },
            }}
          >
            <Toolbar />
            <div className="flex p-1 border-b border-white/10" style={{ justifyContent: isSidebarOpen ? 'flex-start' : 'center', transition: 'justify-content 0.3s cubic-bezier(0.4, 0, 0.6, 1)' }} >
              <IconButton
                onClick={toggleSidebar}
                sx={{
                  color: 'white',
                  transition: 'transform 0.2s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    transform: 'scale(1.1)',
                  }
                }}
              >
                <Menu size={20} />
              </IconButton>
            </div>
            {children}
          </Drawer >
        ) : (
          <div className='fixed top-[64px] right-0 z-[1300] p-2'>
            <IconButton
              onClick={toggleSidebar}
              sx={{
                color: 'white',
                transition: 'transform 0.2s ease',
                '&:hover': {
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  transform: 'scale(1.1)',
                }
              }}
            >
              <Menu size={20} />
            </IconButton>
          </div>
        )
      }
    </>
  )
}

export default SidebarDrawer