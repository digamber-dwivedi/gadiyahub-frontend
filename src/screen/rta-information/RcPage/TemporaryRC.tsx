import { SectionWrapper } from "@/components/comman";

export default function TemporaryRC() {
    const info = [
        {
            icon: "📄",
            title: "What is a TRC?",
            desc: "When you buy a new vehicle, the permanent RC is not given immediately. Until then, the dealer or RTO gives you a Temporary RC so you can drive legally for a short time."
        },
        {
            icon: "ℹ️",
            title: "Who issues it?",
            desc: "Mostly, the vehicle dealer issues the TRC (they have RTO access). In some cases, the RTO (Regional Transport Office) can issue it directly."
        },
        {
            icon: "⏰",
            title: "How long is it valid?",
            desc: "Valid for 1 month (30 days). Some states allow extension up to 6 months with approval. But usually, permanent RC is issued within 1 month."
        },
        {
            icon: "💰",
            title: "What is the fee?",
            desc: `Depends on the state:
- Two Wheeler: ₹150 – ₹300
- Car (LMV): ₹300 – ₹500
- Commercial Vehicle: ₹1,000 – ₹1,500
Extra: Smart Card ₹200 + HSRP plate charges`
        }
    ];

    return (
        <SectionWrapper className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 rounded-2xl">
            {/* Header Section */}
            <div className="text-center mb-4 sm:mb-8 lg:mb-16">
                <div className="inline-flex items-center justify-center p-4 bg-blue-100 rounded-full mb-5">
                    <svg xmlns="http://www.w3.org/2000/svg" className="sm:h-10 w-7 sm:w-10 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <h2 className="text-xl lg:text-3xl font-bold text-primary mb-2 sm:mb-4">
                    Temporary RC (TRC) Explained
                </h2>
                <p className="text-sm lg:text-lg text-gray-600 max-w-2xl mx-auto">
                    A comprehensive guide to understanding your Temporary Registration Certificate
                </p>
            </div>

            {/* Info Grid */}
            <div className="sm:grid flex overflow-auto gap-2 py-1 sm:gap-4 lg:gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-4 sm:mb-10">
                {info.map((item, i) => (
                    <div
                        key={i}
                        className="group max-sm:flex-shrink-0 max-sm:max-w-[280px] flex flex-col items-center text-center p-2 sm:p-4 rounded-2xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 border border-blue-50 hover:border-blue-100 transform hover:-translate-y-1"
                    >
                        <div className="sm:mb-5 mb-2 text-2xl sm:text-4xl px-2 py-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors duration-300">
                            {item.icon}
                        </div>
                        <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">
                            {item.title}
                        </h3>
                        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                            {item.desc}
                        </p>
                    </div>
                ))}
            </div>

            {/* Important Note */}
            <div className="relative p-2 sm:p-5 bg-white rounded-2xl shadow-sm border-l-4 border-green-500 max-w-5xl mx-auto">
                <h4 className="sm:text-xl text-lg font-bold text-green-700 mb-2 sm:mb-4 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
                    </svg>
                    Important Notes
                </h4>
                <ul className="text-gray-700 space-y-1 sm:space-y-3 text-sm sm:text-base">
                    <li className="flex items-center">
                        <span className="text-green-500 mr-2 mt-1">•</span>
                        <span>TRC is valid only in the state where it is issued.</span>
                    </li>
                    <li className="flex items-center">
                        <span className="text-green-500 mr-2 mt-1">•</span>
                        <span>You cannot drive interstate without extension permission.</span>
                    </li>
                    <li className="flex items-center">
                        <span className="text-green-500 mr-2 mt-1">•</span>
                        <span>If TRC expires and you still drive, you may face fine & vehicle seizure.</span>
                    </li>
                </ul>
            </div>
        </SectionWrapper>
    );
}