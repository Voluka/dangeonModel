export interface Component {
  id: string;
  type: string;
  name: string;
  position: { x: number; y: number };
  properties: Record<string, any>;
}

export interface Connection {
  id: string;
  source: string;
  target: string;
  type: string;
}

export interface ThreatModel {
  components: Component[];
  connections: Connection[];
}

export interface Threat {
  id: string;
  componentId: string;
  component: string;
  threat: string;
  type: string;
  risk: 'Low' | 'Medium' | 'High';
  recommendation: string;
}