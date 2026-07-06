"use client";
import { SectionWrapper } from "@/components/comman";
import React from "react";
import { helplines } from "../constant/helplines";

export default function HelplineTable() {
  return (
    <SectionWrapper className="w-full place-items-center !bg-white !border-0">
      {/* Heading */}
      <div className="text-center mb-6">
        <h1 className="lg:text-3xl text-lg md:text-xl font-bold text-primary">
          🚨 Road Safety & Traffic Helpline Numbers
        </h1>
        <p className="text-gray-500 mt-2">
          Stay safe. Use the correct helpline in emergencies.
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl w-full max-w-6xl">
        <table className="table w-full">
          <thead>
            <tr className="bg-base-200 text-base font-semibold">
              <th>Service / Subject</th>
              <th>Helpline Number</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {helplines?.map((item, i) => (
              <tr key={i} className="hover">
                <td className="font-medium">{item.service}</td>
                <td className="text-primary">
                  <span
                    className={`badge badge-${item.color} badge-lg font-bold`}
                  >
                    {item.number}
                  </span>
                </td>
                <td>{item.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Note Section */}
      <div className="mt-6 p-4 bg-base-200 rounded-xl">
        <h2 className="font-bold text-lg mb-2">📌 Note:</h2>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
          <li>
            Dialing <span className="font-semibold text-primary">1033</span> on
            National Highways connects to NHAI’s control room (crane, ambulance,
            police).
          </li>
          <li>
            <span className="font-semibold text-primary">112</span> is India’s{" "}
            <em>single emergency number</em> for road safety & all emergencies.
          </li>
        </ul>
      </div>
    </SectionWrapper>
  );
}
