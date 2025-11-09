import { createContext, lazy, useEffect, useMemo, useState, type LazyExoticComponent } from 'react';
import Dnd from '@/lib/Dnd';
import MainWrapper from '../MainWrapper';
import Sidebar from '../sidebar/Sidebar';
import Tabs from './tabs/Tabs';
import { DashboardContextType } from '@/context/DashboardProvider';

export const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

interface MainDashboardProps {
  widget: any;
  id: string;
}

const MainDashboard = ({ widget, id }: MainDashboardProps) => {
  const [dashboardWidgets, setDashboardWidgets] = useState<string[]>([]);
  const [tabs, setTabs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState(0);

  const handleNewTab = (item: string) => {
    if (tabs.includes(item)) {
      const index = tabs.indexOf(item);
      setActiveTab(index);
    } else {
      setTabs([...tabs, item]);
      setActiveTab(tabs.length);
    }
  };

  useEffect(() => {
    const fetchWidgetData = async () => {
      setTabs([widget.title]);
      setDashboardWidgets(widget.items);
    }
    if (widget) {
      fetchWidgetData();
    }
  }, [widget]);

  return (
    <MainWrapper>
      <Tabs
        tabs={tabs}
        setTabs={setTabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        id={id}
      />
      <DashboardContext.Provider value={{ handleNewTab, mainWidgetData: widget }}>
        {dashboardWidgets.map((widgetItem, index) => (
          <Dnd
            key={index}
            items={dashboardWidgets}
            setItems={setDashboardWidgets}
            activeTab={activeTab}
            index={index}
            dashboardWidget={widgetItem}
          />
        ))}
      </DashboardContext.Provider>
      <Sidebar />
    </MainWrapper>
  )
}

export default MainDashboard;