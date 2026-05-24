import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CartContext = createContext<any>(null);

export const Context = ({ children }: { children: React.ReactNode }) => {
    // 1. Initial State bilkul khali array [] rahegi
    const [cart, setCart] = useState<any[]>([]);

    // 2. Load Cart Data on Startup (Iske andar koi temporary clear code mat rakhna ab)
    useEffect(() => {
        const loadCart = async () => {
            try {
                const savedCart = await AsyncStorage.getItem("cart");
                if (savedCart) {
                    setCart(JSON.parse(savedCart));
                }
            } catch (error) {
                console.log("Error loading cart:", error);
            }
        };
        loadCart();
    }, []);

    // 3. Add to Cart Function
    const addToCart = async (product: any) => {
        try {
            const existingProductIndex = cart.findIndex(
                (item) => item.id === product.id && item.size === product.size
            );

            let updatedCart;
            if (existingProductIndex !== -1) {
                updatedCart = [...cart];
                updatedCart[existingProductIndex].quantity += product.quantity;
            } else {
                updatedCart = [...cart, product];
            }

            setCart(updatedCart);
            await AsyncStorage.setItem("cart", JSON.stringify(updatedCart));
        } catch (error) {
            console.log("Error saving cart:", error);
        }
    };

    // 4. Update Cart (Quantity changes or Delete)
    const updateCart = async (newCart: any[]) => {
        setCart(newCart);
        await AsyncStorage.setItem("cart", JSON.stringify(newCart));
    };

    return (
        <CartContext.Provider value={{ cart, setCart: updateCart, addToCart }}>
            {children}
        </CartContext.Provider>
    );
};