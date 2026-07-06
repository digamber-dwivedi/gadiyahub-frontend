import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],

        disallow: [
          // Auth & private
          "/api",
          "/login",
          "/account",
          "/signup",
          "/forgot-password",
          "/change-password",
          "/reset-password",

          // Filter pages
          "/new-vehicles/filter",
          "/electric-vehicles/filter",

          // Any URL having ?search=
          "/*?search=",

          // Any URL having &search=
          "/*&search=",

          // Any filter with params
          "/*/filter?",
        ],
      },
    ],
    sitemap: "https://gadiyahub.com/sitemap.xml",
  };
}
