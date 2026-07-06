"use client"
import React from 'react'
import BlogsDetailsHeader from './components/BlogsDetailsHeader'
import VehicleOverview from './components/VehicleOverview'
import VehicleExterior from './components/VehicleExterior'
import VehicleFeaturesSafety from './components/VehicleFeaturesSafety'
import VehicleVariants from './components/VehicleVariants'
import VehicleColors from './components/VehicleColors'
import VehicleComparison from './components/VehicleComparison'
import FinalVerdict from './components/FinalVerdict'
import BlogActions from './components/BlogActions'
import { useParams, useSearchParams } from 'next/navigation'
import { getBlogDetails } from '@/redux/services/blog'
import { CardLazyImage, SectionWrapper } from '@/components/comman'
import Head from 'next/head'

const BlogDetails = () => {
  const { id } = useParams(); // from URL /blog-details/[id]
  const searchParams = useSearchParams();

  // Default values (you can change based on your route)
  const type = Number(searchParams.get("contentType")) || 1;
  const lc = searchParams.get("lc") || "hi";

  const { data, isLoading, isError } = getBlogDetails({
    id: String(id),
    type,
    lc,
  });

  if (isLoading) return <p>Loading blog details...</p>;
  if (isError || !data?.data) return <p>Blog not found.</p>;

  const blog = data.data;
  const seo = blog.translation.seo;
  return (
    <div className='px-2'>
      <Head>
        <title>{seo?.metaTitle || blog.translation.title}</title>
        <meta
          name="description"
          content={seo?.metaDescription || blog.translation.preview}
        />
        <meta name="keywords" content={seo?.metaKeywords || ""} />
        <meta property="og:title" content={seo?.metaTitle || blog.translation.title} />
        <meta
          property="og:description"
          content={seo?.metaDescription || blog.translation.preview}
        />
        <meta property="og:image" content={blog.thumbnailUrl} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo?.metaTitle || blog.translation.title} />
        <meta
          name="twitter:description"
          content={seo?.metaDescription || blog.translation.preview}
        />
        <meta name="twitter:image" content={blog.thumbnailUrl} />
      </Head>
      <SectionWrapper className="mx-auto px-4 py-8">
        <CardLazyImage
          src={blog.thumbnailUrl}
          alt={blog.translation.title}
          className="w-full max-w-3xl max-h-[500px] rounded-2xl mb-6 shadow-md"
          wrapperClass='max-h-[500px] mx-auto max-w-[550px]'
        />
        <article
          className="text-gray-700 leading-relaxed  mt-5"
          dangerouslySetInnerHTML={{ __html: blog.translation.body }}
        />
      </SectionWrapper>
      {/* <BlogsDetailsHeader />
      <VehicleOverview />
      <VehicleExterior />
      <VehicleFeaturesSafety />
      <VehicleVariants />
      <VehicleColors />
      <VehicleComparison />
      <FinalVerdict />
      <BlogActions /> */}
    </div>
  )
}

export default BlogDetails
