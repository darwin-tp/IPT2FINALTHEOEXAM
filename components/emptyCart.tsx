import { View, Text } from "react-native";
import Icon from "react-native-remix-icon";
export default function EmptyCart() {

  return (
    <View className="bg-white rounded-[32px] p-8 items-center justify-center mt-5 border border-slate-100 shadow-sm">
      <View className="w-[90px] h-[90px] rounded-full bg-[#EEF2FF] items-center justify-center">
        <Icon
          name="shopping-cart-fill"
          size={44}
          color="#000000"/>
      </View>
      <Text className="text-[30px] font-black text-slate-900 mt-6">
        Cart is Empty
      </Text>
      <Text className="text-slate-500 text-[16px] mt-2 text-center">
        Add products to continue shopping
      </Text>
    </View>
  );
}