
import React from "react";

export interface EmiDetails {
  amount: string;
  interest: string;
}

export interface Specification {
  label: string;
  value: string;
  icon: React.ReactNode;
}

export interface TopSellingVariantType {
  id: number;
  tag: string;
  title: string;
  fuelType: string;
  image: string;
  price: string;
  emi: EmiDetails;
  specifications: Specification[];
}


// variants emi by city types

export interface Varianttype {
  id: number;
  name: string;
  image: string;
  price: number;
  emi: number;
  fuel: "petrol" | "diesel";
  transmission: "manual" | "automatic";
}


// emi calculator types 
export interface VariantEmi {
  id: string;
  name: string;
  price: number;
}

export interface EmiResult {
  monthlyEmi: number;
  loanAmount: number;
  totalInterest: number;
  totalPayable: number;
}


// types of impact emis 


import { IconType } from "react-icons";

export interface EmiImpactItem {
  id: number;
  title: string;
  description: string;
  icon: IconType;
  iconColor: string;
  bgColor: string;
  titleColor: string;
}

export interface EmiVehicle {
  id: number;
  name: string;
  image: string;
  emi: number;
  slug: string;
}