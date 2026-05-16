import { View, Text, TouchableOpacity, Image, Dimensions } from "react-native";
import Icon from "react-native-remix-icon";
import { Product } from "../src/app/types/product";

const screenWidth =
  Dimensions.get("window").width;

type Props = {
  item: Product;
  onAdd: (id: string) => void;
};

export default function ProductCard({
  item,
  onAdd,
}: Props) {

  return (
    <View className="bg-white rounded-[32px] p-4 mb-5 shadow-sm border border-slate-100 flex-row">
      {/* IMAGE */}
      <Image
        source={{ uri: item.image }}
        style={{
          width: screenWidth * 0.32,
          height: screenWidth * 0.32,
        }}
        className="rounded-[24px]"
        resizeMode="cover"
      />
      {/* RIGHT CONTENT */}
      <View className="flex-1 ml-4 justify-between">
        <View>
          <Text
            numberOfLines={2}
            className="text-[22px] font-black text-slate-900">
            {item.name}
          </Text>
          <Text className="text-[#000000] text-[28px] font-black mt-3">
            ₱ {item.price}
          </Text>
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onAdd(item.id)}
          className="bg-[#000000] h-[58px] rounded-[18px] items-center justify-center flex-row mt-4">
          <Icon
            name="shopping-cart-2-line"
            size={22}
            color="#fff"
          />
          <Text className="text-white text-[18px] font-bold ml-2">
            Add To Cart
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}