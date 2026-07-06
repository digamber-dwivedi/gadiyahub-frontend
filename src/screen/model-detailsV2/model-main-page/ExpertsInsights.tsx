"use client";

import React, { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import BtnTabs, { Tab } from "@/components/ui/tabs/BtnTabs";
import { IoIosArrowDroprightCircle } from "react-icons/io";

type Props = {
  name?: string;
  expertData?: any;
  isLoading?: boolean;
};

const ExpertsInsights = ({ name, expertData, isLoading }: Props) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeTab =
    searchParams.get("tab") || expertData?.firstSection?.slug || "";

  // useEffect must be before any early returns to satisfy React Rules of Hooks
  // useEffect(() => {
  //   if (!activeTab || !expertData?.firstSection) return;
  //   if (activeTab !== expertData.firstSection.slug) {
  //     router.push(`/blogs/${activeTab}`);
  //   }
  // }, [activeTab, expertData, router]);

  if (isLoading) {
    return (
      <section className="w-full p-4 lg:p-6 rounded-xl drop-shadow-lg bg-white flex flex-col gap-4 animate-pulse">
        <div className="h-7 bg-gray-200 rounded w-2/3" />
        <div className="flex gap-2">
          <div className="h-8 bg-gray-200 rounded-full w-24" />
          <div className="h-8 bg-gray-200 rounded-full w-24" />
          <div className="h-8 bg-gray-200 rounded-full w-24" />
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-4/5" />
        </div>
        <div className="flex justify-end">
          <div className="h-4 bg-gray-200 rounded w-24" />
        </div>
      </section>
    );
  }

  if (!expertData?.firstSection) return null;

  const tabs: Tab[] =
    expertData.tabs?.map((t: any) => ({
      label: t.title,
      value: t.slug,
    })) || [];

  const content = expertData.firstSection?.body || "";
  return (
    <section className="w-full p-3 lg:p-5 bg-white rounded-xl shadow-sm flex flex-col gap-4">
      <h2 className="text-lg md:text-2xl font-bold leading-[150%]">
        <span className="text-primary">{name}</span> expert Insights
      </h2>

      <BtnTabs tabs={tabs} />

      <div
        className="ck-rendered !prose-sm sm:!prose-base max-sm:!prose-xs"
        dangerouslySetInnerHTML={{ __html: content }}
      />

      <div className="flex justify-end">
        <button
          onClick={() => router.push(`/blogs/${expertData.firstSection.slug}`)}
          className="text-primary text-sm font-semibold inline-flex items-center gap-2"
        >
          Read More expert Insights
          <IoIosArrowDroprightCircle className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default ExpertsInsights;
