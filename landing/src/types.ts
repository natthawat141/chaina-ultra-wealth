export type Language = "th" | "en" | "zh";
export type NavigationId = "programme" | "experience" | "approach" | "enquire";
export type PanelId = NavigationId | "menu" | "language" | "team";
export type OpenPanel = (panel: PanelId) => void;
export type Navigate = (key: NavigationId) => void;
export interface SectionProps {
  onOpen: OpenPanel;
}
export interface PanelDetails {
  title: string;
  text: string;
  items?: string[];
  note?: string;
}
export interface Director {
  name: string;
  portrait: string;
  role: string;
  organisation: string;
  credentials: string;
  alternateName?: string;
}
