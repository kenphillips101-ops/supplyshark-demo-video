import { notFound } from "next/navigation";
import { PRODUCTS } from "@/lib/mockData";
import ProductDetailClient from "./ProductDetailClient";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props) {
  const product = PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} — SupplyShark [DEMO]`,
    description: product.description,
  };
}

export default function ProductDetailPage({ params }: Props) {
  const product = PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) notFound();
  return <ProductDetailClient product={product} />;
}
