import { allProducts } from "@/utils/data";
import AllProductsClient from "./Products";

export const metadata = {
    title: "Toilet Cubicles & Restroom Partitions | Megha Systems",
    description:
        "Explore toilet cubicles by Megha Systems. Discover Classic, Luxe, Kids and Urinal Partition ranges designed for modern commercial washrooms.",
    keywords: ["Toilet Cubicles"],
    alternates: {
        canonical: "/products",
    },
};

export default function ProductsPage() {
    return <AllProductsClient categories={allProducts} />;
}