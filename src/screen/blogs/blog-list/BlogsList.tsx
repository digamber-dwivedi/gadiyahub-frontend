"use client"
import React, { useEffect, useState } from 'react'
import Blogheader from '../components/Blogheader'
import ListCard from './ListCard'
import NewsUpdates from './NewsUpdates'
import { BlogSearchParams } from '@/redux/services/blog/types'
import { useSearchParams } from 'next/navigation'

const BlogsList = () => {
    const [searchParams, setSearchParams] = useState<BlogSearchParams>({
        ContentLang: "hi",
        SearchTerm: "",
    });
    const params = useSearchParams();

    useEffect(() => {
        const lang = params.get("ContentLang") || "hi";
        const search = params.get("SearchTerm") || "";

        setSearchParams({
            ContentLang: lang,
            ...(search ? { SearchTerm: search } : {}),
        });
    }, [params]);

    const handleSearch = (p: { ContentLang: string; SearchTerm?: string }) => {
        // ✅ Filter out empty or undefined SearchTerm before setting
        const filteredParams = Object.fromEntries(
            Object.entries(p).filter(
                ([, value]) => value !== ""
            )
        ) as { ContentLang: string; SearchTerm?: string };

        setSearchParams(filteredParams);
    };
    return (
        <>
            <Blogheader onSearch={handleSearch} bgImage="/assets/ic_blog/bg-blog-list.png" customClass='max-sm:!bg-[linear-gradient(281.43deg,_#20569C_2.47%,_rgba(32,_86,_156,_0.73)_97.53%)]' />
            <div className="grid grid-cols-1 lg:grid-cols-[69%_29%] sm:mb-8 gap-4 mb-4 px-1">
                <ListCard searchParams={searchParams} />
                <NewsUpdates lang={searchParams.ContentLang} />
            </div>
        </>
    )
}

export default BlogsList