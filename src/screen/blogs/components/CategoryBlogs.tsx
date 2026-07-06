import { CustomSwiper, SectionWrapper } from '@/components/comman'
import React from 'react'
import CommonCard from '../common/CommonCard';
import { SectionHeading } from '@/components/ui/heading';
import Link from 'next/link';

const CategoryBlogs = () => {
    // Mock News Data
    const newsData = [
        {
            id: 1,
            imagePath: "/assets/images/ic_home/sell-vehicle-bg.webp",
            date: "12/09/2025",
            title: "Government Announces Complete GST Exemption on All Electric Vehicles",
            description:
                "Experience the ultimate in comfort and technology with the latest luxury vehicles.",
            link: "#",
        },
        {
            id: 2,
            imagePath: "/assets/images/ic_home/sell-vehicle-bg.webp",
            date: "10/09/2025",
            title: "Top 10 Electric Bikes That Are Changing the Market in 2025",
            description:
                "From performance to sustainability, see which bikes are leading the charge.",
            link: "#",
        },
        {
            id: 3,
            imagePath: "/assets/images/ic_home/sell-vehicle-bg.webp",
            date: "05/09/2025",
            title: "EV Charging Infrastructure Expands Across Major Cities",
            description:
                "Government plans to build fast charging stations every 5km in metro areas.",
            link: "#",
        },
        {
            id: 4,
            imagePath: "/assets/images/ic_home/sell-vehicle-bg.webp",
            date: "01/09/2025",
            title: "Luxury EVs Become More Affordable with New Subsidies",
            description: "Premium car ownership gets easier with upcoming government policies.",
            link: "#",
        },
    ];
    return (
        <>
            <SectionWrapper className='!bg-white !border-0'>
                <SectionHeading
                    title="Two Wheeler Blogs"
                    subtitle="Explore Now"
                />
                {/* Custom Swiper with renderSlide */}
                <CustomSwiper
                    data={newsData}
                    loading={false}
                    breakpoints={{
                    320: { slidesPerView: 1.2, spaceBetween: 10 },
                    374: { slidesPerView: 1.7, spaceBetween: 10 },
                    575: { slidesPerView: 2, spaceBetween:15 },
                    768: { slidesPerView: 2.3, spaceBetween:15 },
                    904: { slidesPerView: 3, spaceBetween: 20 },
                    1280: { slidesPerView: 4, spaceBetween: 30 },
                }}
                    renderSlide={(item, index) => (
                        <CommonCard
                            key={item.id}
                            imagePath={item.imagePath}
                            title={item.title}
                            description={item.description}
                            link={item.link}
                            className='rounded-2xl shadow-sm'
                        />
                    )}
                />
                <div className="mt-4">
                    <Link href="#" className='text-primary max-sm:text-sm font-semibold'>View Two Wheeler All Blogs list »</Link>
                </div>
            </SectionWrapper>
        </>
    )
}

export default CategoryBlogs