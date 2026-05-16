import { useEffect, useState } from "react";
import { View, ScrollView, StatusBar} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Header from "../../components/Header";
import ProductCard from "../../components/productCard";
import CartSection from "../../components/cartSection";
import EmptyCart from "../../components/emptyCart";
import { Product } from "./types/product";


const STORAGE_KEY =
  "@ecommerce_cart";

export default function App() {

  const [products] = useState<Product[]>([

    {id: "1", name: "Gaming Headset", price: 1500, quantity: 0,image: "https://i.pinimg.com/736x/f4/e3/0b/f4e30b614d2230fad272494178cf96ae.jpg",},
    {id: "2", name: "Gaming Monitor", price: 34000, quantity: 0, image: "https://i.pinimg.com/1200x/93/78/6e/93786eeb9726fdcabd2c9c6885c7216c.jpg",},
    {id: "3", name: "Gaming Mouse", price: 1800, quantity: 0, image: "https://i.pinimg.com/1200x/7e/d3/60/7ed3600aff4d7786fee4283813542948.jpg",},
    {id: "4", name: "Gaming Keyboard", price: 4200, quantity:0, image: "https://i.pinimg.com/1200x/89/a2/25/89a225bb72423c67fc3bd9ac2b19d35f.jpg"}
  ]);

  const [cart, setCart] =
    useState<Product[]>([]);

  useEffect(() => {
    loadCart();
  }, []);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  const loadCart = async () => {

    try {
      const stored =
        await AsyncStorage.getItem(
          STORAGE_KEY
        );

      if (stored) {
        setCart(JSON.parse(stored));
      }

    } catch (error) {
      console.log(error);
    }
  };

  const saveCart = async (
    cartData: Product[]
  ) => {

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cartData)
      );

    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = (
    id: string
  ) => {

    const existing =
      cart.find(
        (item) => item.id === id
      );
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        )
      );
      return;
    }

    const product =
      products.find(
        (p) => p.id === id );

    if (product) {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }};

  const increaseQty = (
    id: string
  ) => {

    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );};

  const decreaseQty = (
    id: string
  ) => {

    const existing =
      cart.find(
        (item) => item.id === id
      );

    if (
      existing &&
      existing.quantity === 1
    ) {

      setCart(
        cart.filter(
          (item) =>
            item.id !== id
        )
      )
      return;
    }

    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity - 1,
            }
          : item
      )
    );};

  return (

    <SafeAreaView className="flex-1 bg-[#F5F7FF]">
      <StatusBar
        barStyle="dark-content"
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        <View className="px-4">

          {/* HEADER */}
          <Header cartCount={cart.length}/>

          {/* PRODUCTS */}
          {products.map((item) => (

            <ProductCard key={item.id} item={item} onAdd={addToCart}/>
          ))}

          {/* EMPTY */}
          {cart.length === 0 ? (
            <EmptyCart />
          ) : (
            <CartSection
              cart={cart}
              onIncrease={
                increaseQty
              }
              onDecrease={
                decreaseQty
              }/>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );}