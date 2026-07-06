"use client";
import React from "react";
import { CategoryCompProps } from "@/types";
import ResponsiveCategories from "./CategoryLists";
export default function NewVehicleCategoryClient({
  categories,
}: CategoryCompProps) {
  const safeCategories = categories ?? [];
  return <ResponsiveCategories categories={safeCategories} />;
}
