import { AppBar, Divider, IconButton, ListItemIcon, Menu, MenuItem, Paper, Popover, Popper, Toolbar } from '@mui/material'
import { AppWindow, Globe, LogOut, Settings, UserRound, WifiHigh } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PLATFORMS } from '@/data/data'
import smart from '@/assets/img/wdna.png'
import { removeToken } from '@/api/service/tokenservice'

type MenuItemType = {
  icon: React.ReactNode
  label: string
  action: () => void,
  separator?: boolean
}

const Header = () => {
  const navigate = useNavigate()
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [notifAnchorEl, setNotifAnchorEl] = useState<null | HTMLElement>(null)
  const [platformAnchorEl, setPlatformAnchorEl] = useState<null | HTMLElement>(null)
  const [platformPopperOpen, setPlatformPopperOpen] = useState(false)
  const open = Boolean(anchorEl)
  const notifOpen = Boolean(notifAnchorEl)
  const handleLogout = () => {
    removeToken();
    navigate('/')
  }

  const MENU_ITEMS: MenuItemType[] = [
    {
      icon: <AppWindow color='white' />,
      label: 'Platform',
      action: () => { }
    }, {
      icon: <Settings color='white' />,
      label: 'Settings',
      action: () => { },
      separator: true
    }, {
      icon: <LogOut color='white' />,
      label: 'Logout',
      action: handleLogout,
    }
  ]

  const handlePlatformOpen = (event: React.MouseEvent<HTMLElement>) => {
    setPlatformAnchorEl(event.currentTarget);
    setPlatformPopperOpen(true)
  };

  const handlePlatformClose = () => {
    setPlatformPopperOpen(false)
    setPlatformAnchorEl(null)
  };

  const handlePopperEnter = () => {
    setPlatformPopperOpen(true)
  }

  const handlePopperLeave = () => {
    setTimeout(() => {
      setPlatformPopperOpen(false)
      setPlatformAnchorEl(null)
    }, 100)
  }

  return (
    <AppBar
      className='border-b border-gray-300/20'
      position="fixed"
      sx={{
        backgroundColor: '#0e1928',
        boxShadow: '0 3px 3px #0e1928',
        width: '100%'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Left side - Logo and title */}
        <div className='flex items-center gap-2'>
          <img
            src={smart}
            alt="Smart Logo"
            style={{ height: '32px', width: 'auto' }}
          />
        </div>

        {/* Right side - User actions */}
        <div className='flex items-center gap-2'>
          <IconButton
            size="small"
            onClick={(e) => setNotifAnchorEl(e.currentTarget)}
            sx={{
              '&:hover': {
                color: '#009bbb',
                backgroundColor: 'rgba(0,155,187,0.1)'
              }
            }}
          >
            <WifiHigh size={28} color='#fff' style={{ transform: 'rotate(90deg)' }} />
            <p
              className='w-4 h-4 flex items-center justify-center rounded-full text-[10px] font-medium text-white bg-red-500 -ml-4 -mt-4 z-10'
            >
              0
            </p>
          </IconButton>
          <IconButton
            size="small"
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{
              '&:hover': {
                borderColor: '#009bbb',
                backgroundColor: 'rgba(0,155,187,0.1)'
              }
            }}
          >
            <UserRound size={28} color='#fff' />
          </IconButton>
        </div>
        <Menu
          open={open}
          anchorEl={anchorEl}
          onClose={setAnchorEl.bind(null, null)}
          slotProps={{
            paper: {
              sx: {
                background: 'linear-gradient(to top left, #3f4457, rgba(6, 22, 40, 0.95))',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.1)',
                width: 200,
              }
            }
          }}
        >
          <MenuItem>
            <div>
              <p className='text-sm font-medium'>Admin User</p>
              <p className='text-xs text-gray-400'>admin@wdna.com</p>
            </div>
          </MenuItem>
          <Divider variant="middle" component="li" />
          {MENU_ITEMS.map((item: MenuItemType, index: number) => (
            <div key={index}>
              <MenuItem
                key={index}
                onClick={() => { item.action(); setAnchorEl(null); }}
                onMouseEnter={item.label === 'Platform' ? handlePlatformOpen : undefined}
                onMouseLeave={item.label === 'Platform' ? handlePlatformClose : undefined}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <p className='text-sm font-medium'>{item.label}</p>
              </MenuItem>
              {item.separator && <Divider variant="middle" component="li" />}
            </div>
          ))}
          <Popper
            className='z-[2000]'
            id="user-menu-popper"
            open={platformPopperOpen}
            anchorEl={platformAnchorEl}
            placement="right-start"
            onMouseEnter={() => setPlatformPopperOpen(true)}
            onMouseLeave={handlePopperLeave}
            modifiers={[{ options: { offset: [0, 0] } }]}
          >
            <Paper
              sx={{
                background: 'linear-gradient(to top left, #3f4457, rgba(6, 22, 40, 0.95))',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.1)',
                p: 1,
              }}
            >
              {PLATFORMS.map((platform, index) => (
                <MenuItem key={index}>
                  <ListItemIcon><Globe color='white' /></ListItemIcon>
                  <p className="text-sm font-medium">{platform}</p>
                </MenuItem>
              ))}
            </Paper>
          </Popper>
        </Menu>
        <Popover
          id="notif-popover"
          open={notifOpen}
          anchorEl={notifAnchorEl}
          onClose={() => setNotifAnchorEl(null)}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          PaperProps={{
            sx: {
              background: 'linear-gradient(to top left, #3f4457, rgba(6, 22, 40, 0.95))',
              width: 250,
              height: 300,
              mt: 1,
              color: 'white',
              border: '1px solid rgba(255,255,255,0.1)',
            }
          }}
        >
          <div className="flex flex-row p-2 justify-center font-medium">
            SAVE
            <p
              className='ml-1 mt-0.5 w-4 h-4 flex items-center justify-center rounded-full text-[10px] font-medium text-white'
              style={{ backgroundColor: '#3bb8eb63' }}
            >
              0
            </p>
          </div>
          <Divider />
        </Popover>
      </Toolbar>
    </AppBar>
  )
}

export default Header