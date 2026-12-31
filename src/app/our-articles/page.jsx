import ArticlesClient from "./Articles";

export const metadata = {
    title: "Articles & Insights | Megha Systems",
    description:
        "Explore articles, insights and guides on toilet cubicles, restroom design, partition systems and commercial washroom solutions by Megha Systems.",
    alternates: {
        canonical: "/our-articles",
    },
};

export default function Articles() {
    return <ArticlesClient />;
}