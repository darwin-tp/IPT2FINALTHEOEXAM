import { View, Text } from "react-native";
import CartItem from "./cartItem";
import { Product } from "../src/app/types/product";

type Props = {
  cart: Product[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
};

export default function CartSection({
  cart,
  onIncrease,
  onDecrease,
}: Props) {

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <View className="mt-8">
      <Text className="text-[40px] font-black text-slate-900 mb-5">
        Shopping Cart
      </Text>

      {cart.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
        />
      ))}

      {/* TOTAL */}
      <View className="bg-[#000000] rounded-[34px] p-8 mt-4">

        <Text className="text-white text-[24px]">
          Total Amount
        </Text>

        <Text className="text-white text-[54px] font-black mt-2">
          ₱ {total}
        </Text>
      </View>
    </View>
  );
}