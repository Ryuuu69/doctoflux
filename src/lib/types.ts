export type CrowdLevel = "low" | "medium" | "high";

export type StructureCategory =
  | "generaliste"
  | "pharmacie"
  | "pediatre"
  | "dentiste"
  | "kine"
  | "ophtalmo"
  | "dermatologue"
  | "cardiologue";

export interface Structure {
  id: string;
  name: string;
  category: StructureCategory;
  address: string;
  city: string;
  phone: string;
  distance: number; // in meters
  latitude: number;
  longitude: number;
  isOpen: boolean;
  crowdLevel: CrowdLevel;
  waitTime: number; // in minutes
  occupancyRate: number; // 0-100
  openingHours: string;
  isPharmacy: boolean;
  services?: string[];
  isOnDuty?: boolean; // pharmacie de garde
  peakHours: { hour: number; level: number }[];
  bestSlots: string[];
}

export interface KpiData {
  label: string;
  value: string | number;
  change?: number; // percentage change
  trend?: "up" | "down" | "stable";
  icon?: string;
}

export interface HourlyData {
  hour: string;
  value: number;
}

export interface AdminStats {
  avgSaturation: number;
  tensionZones: number;
  activeStructures: number;
  avgWaitTime: number;
}
