import React from 'react'
import { Tab, Tabs as MuiTabs } from '@mui/material';
import { IconButton } from '@/lib/mui';
import { X } from 'lucide-react';

interface TabsProps {
  tabs: string[];
  activeTab: number;
  setTabs: React.Dispatch<React.SetStateAction<string[]>>;
  setActiveTab: React.Dispatch<React.SetStateAction<number>>;
  id: string
}

const Tabs = ({ tabs, setTabs, activeTab, setActiveTab, id }: TabsProps) => {

  const handleCloseTab = (event: React.MouseEvent, tabIndex: number) => {
    event.stopPropagation(); // Prevent tab selection when clicking close

    if (tabs.length === 1) return; // Don't close if it's the last tab

    const newTabs = tabs.filter((_, index) => index !== tabIndex);
    setTabs(newTabs);

    // Adjust active tab if necessary
    if (activeTab === tabIndex) {
      setActiveTab(Math.max(0, tabIndex - 1));
    } else if (activeTab > tabIndex) {
      setActiveTab(activeTab - 1);
    }
  };
  return (
    <MuiTabs
      key={id}
      value={activeTab}
      onChange={(_, newValue) => setActiveTab(newValue)}
      sx={{
        borderBottom: 1,
        borderColor: 'grey.800',
        minHeight: 'unset',
        '& .MuiTab-root': { minHeight: 35, paddingY: 0.5 },
      }}
    >
      {tabs.map(tab => (
        <Tab
          key={tab}
          label={
            <div className="flex items-center gap-1">
              <span>{tab}</span>
              {tabs.length > 1 && ( // Only show close button if more than 1 tab
                <IconButton
                  size="small"
                  onClick={(e) => handleCloseTab(e, tabs.indexOf(tab))}
                  sx={{
                    padding: '2px',
                    marginLeft: '8px',
                  }}
                >
                  <X color="#fff" size={14} strokeWidth={3} />
                </IconButton>
              )}
            </div>
          }
          id={`tab-${tab}`}
          sx={{
            color: '#fff',
            bgcolor: '#0e1928',
            borderTopLeftRadius: 5,
            borderTopRightRadius: 5,
            marginTop: 1,
            minWidth: 150,
            marginRight: 0.2,
            fontWeight: 'bold',
            '&.Mui-selected': {
              color: '#00728a',
            },
            textTransform: 'none',
          }}
        />
      ))}
    </MuiTabs>
  )
}

export default Tabs