import Home from "@/screen/home/Home";

/* ---------------- SAFE JSON PARSER ---------------- */
const safeJson = async (res: Response) => {
  try {
    if (!res.ok) {
      console.error("API failed:", res.url, res.status);
      return null;
    }

    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } catch (err) {
    console.error("JSON parse error:", res.url, err);
    return null;
  }
};

export default async function Page() {
  try {
    /* ---------------- PARALLEL API CALL ---------------- */

    const [
      categoriesRes,
      staticPageRes,
      evRes,
      subcatRes,
      priceVehiclesRes,
      cvVehiclesRes,
      featuredVehiclesRes,
      recommendedRes,
      safetyRatingRes,
      brandRes,
      compareRes,
      tractorRes,
    ] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/category/new-order`, {
        next: { revalidate: 86400 },
      }),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL_C}/static-page-placement/pagekey?pagekey=Home Page`,
        { next: { revalidate: 604800 } },
      ),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/web-model/filters?PageNo=1&PageSize=5&stateId=11&categoryId=11`,
        { next: { revalidate: 86400 } },
      ),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/sub-category/by/category/3/order`,
        { next: { revalidate: 86400 } },
      ),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/web-model/filters?PageNo=1&PageSize=5&CategoryId=3&StateId=11&MinPrice=0&MaxPrice=500000`,
        { next: { revalidate: 86400 } },
      ),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/web-model/gallery/4?pageno=1&pageSize=5`,
        { next: { revalidate: 86400 } },
      ),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/web-model/filters?PageNo=1&PageSize=5&StateId=10&IsLatest=true`,
        { next: { revalidate: 86400 } },
      ),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/model/web?PageNo=1&PageSize=5&CategoryId=1&IsRecomanded=true`,
        { next: { revalidate: 86400 } },
      ),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/web-model/by/safety-rating?SafetyRating=5&Pageno=1&Pagesize=5`,
        { next: { revalidate: 86400 } },
      ),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/brand/by/category-order?Pageno=1&Pagesize=10&CategoryId=1`,
        { next: { revalidate: 86400 } },
      ),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/compare-model/web?PageNo=1&PageSize=6&CategoryId=3`,
        { next: { revalidate: 86400 } },
      ),

      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/model/tractor/by/hp?PageNo=1&PageSize=5&MinimumHp=0&MaximumHp=30`,
        { next: { revalidate: 86400 } },
      ),
    ]);

    /* ---------------- DEBUG STATUS ---------------- */
    // console.log("API STATUS:");
    // [
    //   categoriesRes,
    //   staticPageRes,
    //   evRes,
    //   subcatRes,
    //   priceVehiclesRes,
    //   cvVehiclesRes,
    //   featuredVehiclesRes,
    //   recommendedRes,
    //   safetyRatingRes,
    //   brandRes,
    //   compareRes,
    //   tractorRes,
    // ].forEach((res) => {
    //   console.log(res.url, res.status);
    // });

    /* ---------------- SAFE JSON PARSE ---------------- */

    const [
      categories,
      staticPageData,
      evVehicles,
      subcategories,
      priceVehicles,
      cvVehicles,
      featuredVehicles,
      recommendedVehicles,
      safetyRatingVehicles,
      brandVehicles,
      compareVehicles,
      tractorVehicles,
    ] = await Promise.all([
      safeJson(categoriesRes),
      safeJson(staticPageRes),
      safeJson(evRes),
      safeJson(subcatRes),
      safeJson(priceVehiclesRes),
      safeJson(cvVehiclesRes),
      safeJson(featuredVehiclesRes),
      safeJson(recommendedRes),
      safeJson(safetyRatingRes),
      safeJson(brandRes),
      safeJson(compareRes),
      safeJson(tractorRes),
    ]);

    /* ---------------- EXPLORE VEHICLES ---------------- */

    let exploreVehicles = null;

    const firstSubcatId = subcategories?.data?.[0]?.id;

    if (firstSubcatId) {
      try {
        const exploreRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/web-model/filters?PageNo=1&PageSize=5&SubCategoryId=${firstSubcatId}&StateId=10`,
          { next: { revalidate: 86400 } },
        );

        exploreVehicles = await safeJson(exploreRes);
      } catch (err) {
        console.error("Explore API failed", err);
        exploreVehicles = null;
      }
    }

    /* ---------------- RETURN ---------------- */

    return (
      <Home
        categories={categories}
        staticPageData={staticPageData}
        evVehicles={evVehicles}
        exploreVehicles={exploreVehicles}
        exploreSubcategories={subcategories}
        priceVehicles={priceVehicles}
        cvVehicles={cvVehicles}
        featuredVehicles={featuredVehicles}
        recommendedVehicles={recommendedVehicles}
        safetyRatingVehicles={safetyRatingVehicles}
        brandVehicles={brandVehicles}
        compareVehicles={compareVehicles}
        tractorVehicles={tractorVehicles}
      />
    );
  } catch (error) {
    console.error("ISR error", error);

    return (
      <Home
        categories={null}
        staticPageData={null}
        evVehicles={null}
        exploreVehicles={null}
        exploreSubcategories={null}
        priceVehicles={null}
        cvVehicles={null}
        featuredVehicles={null}
        recommendedVehicles={null}
        safetyRatingVehicles={null}
        brandVehicles={null}
        compareVehicles={null}
        tractorVehicles={null}
      />
    );
  }
}