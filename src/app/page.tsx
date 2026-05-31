import Image from "next/image";

import CategorySelector from "@/components/common/category-selector";
import Footer from "@/components/common/footer";
import { Header } from "@/components/common/header";
import ProductList from "@/components/common/product-list";
import { getCategories } from "@/data/categories/get";
import { getNewlyCreatedProducts, getProductsWithVariants } from "@/data/products/get";



const Home = async () => {
  const [products, newlyCreatedProducts, categories] = await Promise.all([
    getProductsWithVariants(),
    getNewlyCreatedProducts(),
    getCategories(),
  ]);


  return (
    <>
      <Header />
      <div className="space-y-6">
        <div className="px-5">
          <Image
            src="/banner-01.png"
            alt="Leve uma vida com estilo"
            height={0}
            width={0}
            sizes="100vw"
            className="h-auto w-full"
          />
        </div>

        {/* --- Faixa das marcas patrocinadoras --- */}
        <div className="flex items-center justify-between gap-6 overflow-x-auto px-5 py-4">
          <Image
            src="/icon-puma.png"
            alt="Puma"
            width={80}
            height={80}
            className="h-12 w-auto object-contain"
          />
          <Image
            src="/icon-newbalance.png"
            alt="New Balance"
            width={80}
            height={80}
            className="h-12 w-auto object-contain"
          />
          <Image
            src="/icons-nike.png"
            alt="Nike"
            width={80}
            height={80}
            className="h-12 w-auto object-contain"
          />
          <Image
            src="/icons-adidas.png"
            alt="Adidas"
            width={80}
            height={80}
            className="h-12 w-auto object-contain"
          />
        </div>

        <ProductList products={products} title="Mais vendidos" />

        <div className="px-5">
          <CategorySelector categories={categories} />
        </div>

        <div className="px-5">
          <Image
            src="/banner-02.png"
            alt="Leve uma vida com estilo"
            height={0}
            width={0}
            sizes="100vw"
            className="h-auto w-full"
          />
        </div>

        <ProductList products={newlyCreatedProducts} title="Novos produtos" />
        <Footer />
      </div>
    </>
  );
};

export default Home;
