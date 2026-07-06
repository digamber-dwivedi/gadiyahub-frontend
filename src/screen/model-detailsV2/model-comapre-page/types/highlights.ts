// tabs type
export type Tab = {
  label: string;
  value: string;
  count?: number;
};

export type BtnTabsProps = {
  tabs: Tab[];
  activeBgColor?: string;
  inactiveBgColor?: string;
  activeTextColor?: string;
  inactiveTextColor?: string;
  activeBorderColor?: string;
  inactiveBorderColor?: string;
};

// HighlightItem type
export interface HighlightItem {
  label: string;
  value: string;
    bgColor?: string;
}

export interface VehicleHighlight {
  vehicleName: string;
  highlights: HighlightItem[];
}

export interface CompareHighlightsProps {
  title: string;
  vehicles: VehicleHighlight[];
}

// Key differnces type
import { ReactNode } from "react";

export interface KeyDifferenceItem {
  id: number;
  title: string;
  description: ReactNode; 
  icon: ReactNode;
  borderColor: string;
}

export interface KeyDifferncesProps {
  title: string;
}

// Key sepecification type
export type SpecificationItem = {
  label: string;
  valueA: string;
  valueB: string;
};

export type VehicleComparison = {
  vehicleAName: string;
  vehicleBName: string;
  specs: SpecificationItem[];
};



// colorTypes.ts

export type VehicleColor = {
  name: string;
  hex: string;
};

export type VehicleColorData = {
  vehicleAName: string;
  vehicleBName: string;
  colorsA: VehicleColor[];
  colorsB: VehicleColor[];
  includesA: string[];
  includesB: string[]; 
};

// Proscons .ts
export interface VehicleProsCons {
  id: string;
  name: string;
  reviewScore: number;
  pros: string[];
  cons: string[];
}