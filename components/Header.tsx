import { View, Text } from "react-native";
import Icon from "react-native-remix-icon";

type Props = {
  cartCount: number;
};

export default function Header({
  cartCount,
}: Props) {

  return (

    <View className="mt-4 mb-6 flex-row items-center justify-between">
      <View className="flex-1">
        <Text className="text-[32px] font-black text-[#000000]">
          D's Store
        </Text>
        <Text className="text-[18px] text-slate-600 mt-1">
          Discover modern product, Bili na !!
        </Text>
      </View>
      {/* CART */}
      <View className="relative">
        <View className="w-[70px] h-[70px] rounded-full bg-white items-center justify-center shadow-sm border border-slate-100">
          <Icon
            name="shopping-cart-fill"
            size={36}
            color="#111827"/>
        </View>
        {/* BADGE */}
        <View className="absolute top-0 right-0 bg-[#000000] w-8 h-8 rounded-full items-center justify-center">
          <Text className="text-white text-sm font-bold">
            {cartCount}
          </Text>
        </View>
      </View>
    </View>
  );
}