import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

const Brandlist = () => {
    // Brands ki list
    const brands = ["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"];

    return (
        <ScrollView >
            <View style={styles.container}>
                <View style={styles.brandLogoList}>
                    {brands.map((brand, index) => (
                        <TouchableOpacity key={index} activeOpacity={0.7}>
                            <Text style={styles.brandLogo}>{brand}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: "black",
    },
    brandLogoList: {
        flexDirection: "row", // display: flex + row
        justifyContent: "space-evenly",
        flexWrap: "wrap", // Taaki lambe names niche aa jayein
        paddingVertical: 24, // 1.5rem (16 * 1.5)
        paddingHorizontal: 10,
        gap: 15, // Gap mobile par bhi mast kaam karta hai
        alignItems: "center",
    },
    brandLogo: {
        color: "white",
        fontSize: 24,
        fontWeight: "bold",
        // Note: Lora font ke liye custom font setup chahiye hoga, 
        // abhi ye default system font use karega.
        letterSpacing: 1, // Premium look ke liye
    },
});

export default Brandlist;