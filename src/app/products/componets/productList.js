import { SimpleGrid } from "@chakra-ui/react";
import { ProductCard } from "./productCard";

export default function ProductList({ products }) {
  return (
    <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} gap={6}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </SimpleGrid>
  );
}