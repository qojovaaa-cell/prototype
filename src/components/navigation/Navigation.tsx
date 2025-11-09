import entropy from '@/assets/img/logo_negativo.png';
import { useDrawer } from '@/context/DrawerProvider';
import {
  Drawer,
  IconButton,
  ListItemText,
  Toolbar,
  MenuItem
} from '@mui/material';
import { KeySquare, Menu, Settings, LayoutPanelLeft, Star } from 'lucide-react';

import { Accordion, AccordionDetails, AccordionSummary } from '@/lib/mui';
import { useNavigate } from 'react-router';
import { auth } from '@/api/api';
import { NavItem } from './type';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useToast } from '@/context/hooks/customhooks';

const NavIcons: Record<string, React.ReactElement> = {
  'wdna-ico-icon-star': <Star />,
  'wdna-ico-icon-admin': <KeySquare />,
  'wdna-ico-icon-config': <Settings />,
  'wdna-ico-icon-dashboard': <LayoutPanelLeft style={{ transform: 'rotate(90deg)' }} />
}

const Navigation = () => {
  const { toast } = useToast();
  const { isDrawerOpen, toggleDrawer, drawerWidth, miniDrawerWidth } = useDrawer();
  const navigate = useNavigate();
  const { data: userNavigation, isLoading, isError, error } = useQuery<NavItem[]>({
    queryKey: ['navigation'],
    queryFn: async () => {
      const { data } = await auth('mynavigation');
      return data;
    },
    retry: 1,
  });

  const handleNavigate = (route: string) => {
    navigate(route);
  }

  const getIcon = (iconName: string) => NavIcons[iconName] || <LayoutPanelLeft style={{ transform: 'rotate(90deg)' }} />;

  const renderAccordionDetails = (items: any) => (
    <AccordionDetails>
      <div className="pl-2 py-1">
        {items.map((item: any, index: number) => (
          item.items ? renderMenuItem(item) :
            (
              <MenuItem key={item.title} onClick={() => handleNavigate(item.route)}>{item.title}</MenuItem>
            )
        ))}
      </div>
    </AccordionDetails>
  )

  const renderMenuItem = (navigation: any) => {
    return (
      <Accordion key={navigation.title} disableGutters >
        <AccordionSummary
          sx={{
            padding: isDrawerOpen ? '0 14px' : '0',
            justifyContent: isDrawerOpen ? 'flex-start' : 'center',
            minHeight: '38px !important',
            '& .MuiAccordionSummary-content': {
              margin: '0 !important',
              alignItems: 'center',
              justifyContent: isDrawerOpen ? 'flex-start' : 'center',
            },
            '& .MuiAccordionSummary-expandIconWrapper': {
              display: isDrawerOpen ? 'block' : 'none',
            },
          }}
        >
          <div className='flex items-center w-full'
            style={{
              justifyContent: isDrawerOpen ? 'flex-start' : 'center',
            }}>
            <div className='flex items-center justify-center'
              style={{
                marginLeft: isDrawerOpen ? '8px' : '0', // Slightly right when open
                marginRight: isDrawerOpen ? '16px' : '0',
                transition: 'margin 0.3s cubic-bezier(0.4, 0, 0.6, 1)',
              }}>
              {getIcon(navigation.icon)}
            </div>
            {isDrawerOpen && (
              <div className='nowrap overflow-hidden flex-1'
                style={{
                  opacity: isDrawerOpen ? 1 : 0,
                  transform: isDrawerOpen ? 'translateX(0)' : 'translateX(-20px)',
                  transition: 'opacity 0.3s cubic-bezier(0.4, 0, 0.6, 1) 0.05s, transform 0.3s cubic-bezier(0.4, 0, 0.6, 1) 0.05s',
                }}
              >
                <ListItemText
                  primary={navigation.title}
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontSize: '0.775rem',
                      fontWeight: 'medium',
                    }
                  }}
                />
              </div>
            )}
          </div>
        </AccordionSummary>
        {isDrawerOpen && navigation.items && renderAccordionDetails(navigation.items)}
      </Accordion>
    )
  }

  useEffect(() => {
    if (isError) {
      console.error('Navigation loading error:', error);
    }
  }, [isError, error]);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: isDrawerOpen ? drawerWidth : miniDrawerWidth,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        '& .MuiDrawer-paper': {
          width: isDrawerOpen ? drawerWidth : miniDrawerWidth,
          boxSizing: 'border-box',
          backgroundColor: '#0e1928',
          color: 'white',
          zIndex: 1000,
          transition: 'width 0.3s cubic-bezier(0.4, 0, 0.6, 1)',
          overflowX: 'hidden',
          overflowY: 'auto',
        },
      }}
    >
      <Toolbar />
      {/* Drawer Button */}
      <div
        className={`flex p-1 h-[50px] border-b border-white/10 transition-all duration-300 ${isDrawerOpen ? 'justify-end' : 'justify-center'}`}
      >
        <IconButton
          onClick={toggleDrawer}
          className=" transition-transform duration-200 hover:bg-blue-500/10 hover:scale-110"
        >
          <Menu size={20} color='white' />
        </IconButton>
      </div>
      {/* Navigation Items */}
      <div
        className="overflow-auto flex-1 h-[100px] scrollbar-hide"
      >
        {userNavigation?.map((item) => renderMenuItem(item))}
      </div>
      {/* entropy nav footer */}
      <div
        className={`absolute bottom-0 w-full py-4 bg-[#0e1928] text-center border-t border-white/10 transition-opacity duration-300`}
        style={{
          opacity: isDrawerOpen ? 1 : 0,
        }}
      >
        <img
          src={entropy}
          alt="Entropy Logo"
          className="mx-auto w-[100px]"
        />
      </div>
    </Drawer>
  );
};

export default Navigation;