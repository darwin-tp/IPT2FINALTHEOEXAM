import { View, Text, TouchableOpacity, Image} from "react-native";
import Icon from "react-native-remix-icon";
import { Product } from "../src/app/types/product";

type Props = {
  item: Product;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
};

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
}: Props) {

  return (
    <View className="bg-white rounded-[34px] p-5 mb-5 flex-row items-center shadow-sm border border-slate-100">
      <Image
        source={{ uri: item.image }}
        className="w-32 h-32 rounded-[26px]"/>
      <View className="flex-1 ml-5">
        <Text className="text-[28px] font-black text-slate-900">
          {item.name}
        </Text>
        <Text className="text-[#000000] text-[28px] font-black mt-2">
          ₱ {item.price}
        </Text>
        {/* QUANTITY */}
        <View className="flex-row items-center mt-5">

          <TouchableOpacity
            onPress={() =>
              onDecrease(item.id)
            }
            className="w-[58px] h-[58px] bg-black rounded-2xl items-center justify-center">
            <Icon
              name="subtract-line"
              size={28}
              color="#FFFFFF"
            />
          </TouchableOpacity>
          <Text className="mx-6 text-[28px] font-black text-slate-900">
            {item.quantity}
          </Text>
          <TouchableOpacity
            onPress={() =>
              onIncrease(item.id)
            }
            className="w-[58px] h-[58px] bg-black rounded-2xl items-center justify-center"
          >
            <Icon
              name="add-line"
              size={28}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}