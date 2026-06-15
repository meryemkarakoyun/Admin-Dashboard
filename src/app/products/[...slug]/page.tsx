import ProductForm from "@/components/form/product-form";
import { Product } from "@/types";
import { getProduct } from "@/utils/service";
import { notFound } from "next/navigation";
import { FC } from "react";

interface Props {
  params: Promise<{ slug: string }>;
}
const Page: FC<Props> = async ({ params }) => {
  const { slug } = await params;

  let product: Product | null = null;

  if (slug[0] === "edit" && slug[1]) {
    try {
      product = await getProduct(slug[1]);
    } catch (error) {
      return notFound();
    }
  }
  return (
    <div className="page container mx-auto">
      <div className="mb-6 items-center justify-between">
        <h1 className="title"> {product ? "Ürünü Düzenle" : "Ürün Ekle"} </h1>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <ProductForm product={product} />
      </div>
    </div>
  );
};

export default Page;
