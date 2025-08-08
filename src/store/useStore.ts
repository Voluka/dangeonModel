import { create } from 'zustand';
import type { Component, Connection, Threat } from '../types/types';

interface StoreState {
  components: Component[];
  connections: Connection[];
  threats: Threat[];
  selectedComponent: Component | null;
  addComponent: (component: Omit<Component, 'id'>) => void;
  updateComponent: (id: string, updates: Partial<Component>) => void;
  deleteComponent: (id: string) => void;
  addConnection: (connection: Omit<Connection, 'id'>) => void;
  setSelectedComponent: (component: Component | null) => void;
  setThreats: (threats: Threat[]) => void;
  exportToJson: () => string;
  importFromJson: (data: any) => void;
}

export const useStore = create<StoreState>((set, get) => ({
  components: [],
  connections: [],
  threats: [],
  selectedComponent: null,

  addComponent: (component) => set((state) => ({
    components: [...state.components, { ...component, id: Date.now().toString() }]
  })),

  updateComponent: (id, updates) => set((state) => ({
    components: state.components.map(comp =>
      comp.id === id ? { ...comp, ...updates } : comp
    )
  })),

  deleteComponent: (id) => set((state) => ({
    components: state.components.filter(comp => comp.id !== id),
    connections: state.connections.filter(
      conn => conn.source !== id && conn.target !== id
    )
  })),

  addConnection: (connection) => set((state) => ({
    connections: [...state.connections, {
      ...connection,
      id: Date.now().toString()
    }]
  })),

  setSelectedComponent: (component) => set({ selectedComponent: component }),

  setThreats: (threats) => set({ threats }),

  exportToJson: () => {
    const state = get();
    return JSON.stringify({
      components: state.components,
      connections: state.connections
    }, null, 2);
  },

  importFromJson: (data) => set({
    components: data.components || [],
    connections: data.connections || []
  })
}));