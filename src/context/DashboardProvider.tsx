import React, { createContext, ReactNode } from 'react'

interface DashboardContextType {
  handleNewTab: (item: string) => void;
  mainWidgetData: any;
}

export { DashboardContextType }