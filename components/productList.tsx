import { FlatList } from "react-native";
import ProductCard from "./productCard";
import { Product } from "../src/app/types/product";

type Props = {
  products: Product[];
  onAdd: (id: string) => void;
};

export default function ProductList({
  products,
  onAdd,
}: Props) {
  return (
    <FlatList
      scrollEnabled={false}
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ProductCard
          item={item}
          onAdd={onAdd}
        />
      )}
    />
  );
}