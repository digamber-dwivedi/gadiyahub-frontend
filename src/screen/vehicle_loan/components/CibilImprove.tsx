import { SectionWrapper } from '@/components/comman'
import { SectionHeading } from '@/components/ui/heading'
import React from 'react'
import { fixesData, reasonsData } from '../constants/loanEligibilityData'

const CibilImprove = () => {
  return (
    <>
      {/* ✅ CIBIL Score Section */}
      <SectionWrapper className="rounded-xl">
        <SectionHeading
          subtitle="CIBIL Score"
          title="CIBIL Score Is Your Credit Health Report"
          showUnderline
          align="center"
        />
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {[
            {
              title: "❌ Poor CIBIL Reasons",
              data: reasonsData,
              icon: "✘",
              color: "red",
            },
            {
              title: "✅ Fix & Improve CIBIL Score",
              data: fixesData,
              icon: "✔",
              color: "green",
            },
          ].map((block, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition"
            >
              <h2 className="text-lg font-semibold mb-4">{block.title}</h2>
              <ul className="space-y-3">
                {block.data.map((item: any, idx: number) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <span className={`text-${block.color}-500 text-xl mt-1`}>
                      {block.icon}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        {item.reason || item.fix}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {item.impact || item.help}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  )
}

export default CibilImprove