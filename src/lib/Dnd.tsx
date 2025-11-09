import { closestCenter, DndContext, type DragEndEvent } from '@dnd-kit/core';
import { arrayMove, horizontalListSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import type React from 'react';
import Sortable from './Sortable';
import { lazy, LazyExoticComponent, useContext, useEffect, useMemo, useState } from 'react';
import { usePageHeight } from '@/context/hooks/customhooks';

const TableTemplate = lazy(() => import('@/components/main/widgets/table/TableTemplate'));
const Gis = lazy(() => import('@/components/main/widgets/map/Gis'));

interface DndComponentProps {
  items: any[];
  activeTab: number;
  index?: number;
  setItems: React.Dispatch<React.SetStateAction<any[]>>;
  dashboardWidget?: any;
}

const COMPONENTS: Record<string, LazyExoticComponent<any>> = {
  'COM_GRID_TABLE': TableTemplate,
  'COM_GIS': Gis,
};

const Dnd = ({ items, activeTab, index, setItems, dashboardWidget }: DndComponentProps) => {
  const defaultComponent = (): React.ReactNode => <div>Wrong Widget :(</div>;
  const pageHeight = usePageHeight();
  const Component: React.ComponentType<any> = useMemo(() => {
    if (!dashboardWidget) {
      return defaultComponent;
    }
    return COMPONENTS[dashboardWidget.widget] || defaultComponent;
  }, [dashboardWidget]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      setItems((items: string[]) => {
        const oldIndex = items.findIndex(item => item === active.id);
        const newIndex = items.findIndex(item => item === over?.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <div
      key={`1-${index}`}
      className={`scrollbar-thin ${activeTab === index ? 'flex' : 'hidden'} flex-row flex-wrap overflow-y-auto overflow-x-hidden`}
      style={{ maxHeight: pageHeight }}
    >
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={items}
          strategy={horizontalListSortingStrategy}>
          {items.map((item) => (
            <Sortable key={item.id} id={item.id} title={item.title}>
              <Component dashboardWidget={dashboardWidget} />
            </Sortable>
          ))}
        </SortableContext>
      </DndContext>
    </div>
  )
}

export default Dnd