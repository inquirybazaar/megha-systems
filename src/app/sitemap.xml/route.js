import { allProducts } from "@/utils/data";
import { connectDB } from "@/libs/db";
import Blog from "@/models/Blog";

const BASE_URL = "https://toiletcubicles.co.in";

const staticPages = [
    "",
    "/about-us",
    "/contact-us",
    "/privacy-policy",
    "/terms-and-conditions",
    "/products",
    "/projects",
    "/our-articles",
];

function escapeXml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function urlEntry(path, lastModified) {
    const lastmod = lastModified
        ? `<lastmod>${escapeXml(new Date(lastModified).toISOString())}</lastmod>`
        : "";

    return `<url><loc>${escapeXml(`${BASE_URL}${path}`)}</loc>${lastmod}</url>`;
}

export async function GET() {
    const entries = staticPages.map((path) => urlEntry(path));

    const productSlugs = allProducts.flatMap((category) =>
        category.products.map((product) => product.slug)
    );

    entries.push(
        ...productSlugs.map((slug) => urlEntry(`/products/${slug}`))
    );

    try {
        await connectDB();

        const blogs = await Blog.find({
            publishDate: { $lte: new Date() },
        })
            .select("slug publishDate updatedAt")
            .lean();

        entries.push(
            ...blogs.map((blog) =>
                urlEntry(
                    `/our-articles/${blog.slug}`,
                    blog.updatedAt || blog.publishDate
                )
            )
        );
    } catch (error) {
        console.error("Unable to add blog URLs to sitemap:", error);
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
    });
}