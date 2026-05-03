"use client";


import { useEffect, useRef } from "react";

import { productTable, productVariantTable } from "@/db/schema";

import ProductItem from "./product-item";


interface ProductListProps {
  title: string;
  products: (typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  })[];
}


const ProductList = ({ title, products }: ProductListProps) => {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      event.stopPropagation();

      const max = el.scrollWidth - el.clientWidth;
      let next = el.scrollLeft + event.deltaY;

      // Mantém a barra de rolagem SEMPRE dentro dos limites,
      // mas sem deixar “bater” exatamente no 0 ou no max.
      if (next <= 0) {
        next = 0.5; // pequena folga para evitar "travamento"
      } else if (next >= max) {
        next = max - 0.5; // mesma lógica no extremo direito
      }

      el.scrollLeft = next;
    };

    el.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      el.removeEventListener("wheel", handleWheel as EventListener);
    };
  }, []);

  return (
    <div className="space-y-6">
      <h3 className="px-5 font-semibold">{title}</h3>

      <div
        ref={listRef}
        /* [&::-webkit-scrollbar]:hidden - Esconde a barra de rolagem laretal dos produtos */
        className="flex w-full gap-4 overflow-x-auto px-5 [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
