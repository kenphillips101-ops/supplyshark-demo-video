import ProductsClient from "./ProductsClient";

export const metadata = {
  title: "Products — SupplyShark Industrial Supply [DEMO]",
};

type Props = {
  searchParams: { category?: string };
};

export default function ProductsPage({ searchParams }: Props) {
  return <ProductsClient initialCategory={searchParams.category} />;
}
