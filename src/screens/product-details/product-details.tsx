// import React, { useEffect, useState, useContext } from 'react'; // useContext add kiya
// import {
//   View,
//   Text,
//   Image,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   Dimensions,
//   Alert
// } from 'react-native';
// import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/FontAwesome6';
// import { CartContext } from '../context/Context';
// // Context path sahi karein

// // --- 1. DEFINE TYPES ---
// interface Product {
//   id: number;
//   title: string;
//   price: number;
//   description: string;
//   category: string;
//   image: string;
//   rating: {
//     rate: number;
//     count: number;
//   };
// }

// interface CartContextType {
//   addToCart: (item: {
//     id: number;
//     title: string;
//     price: number;
//     image: string;
//     quantity: number;
//     size: string;
//   }) => void;
// }

// type RootStackParamList = {
//   ProductDetails: { productId: string };
// };

// type ProductDetailsRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;

// const { width } = Dimensions.get('window');

// const ProductDetails = () => {
//   const route = useRoute<ProductDetailsRouteProp>();
//   const navigation = useNavigation<any>();

//   const productId = route.params.productId;

//   // Context se addToCart nikala
//   const { addToCart } = useContext<CartContextType>(CartContext);

//   const [product, setProduct] = useState<Product | null>(null);
//   const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [quantity, setQuantity] = useState<number>(1);
//   const [selectedSize, setSelectedSize] = useState<string>('Medium');

//   useEffect(() => {
//     if(!productId) {
//       Alert.alert("Error", "Product ID is missing!");
//       navigation.goBack();
//       return;
//     }
//     const fetchProduct = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
//         const data: Product = await response.json();
//         setProduct(data);

//         const relatedResponse = await fetch('https://fakestoreapi.com/products');
//         const allProducts: Product[] = await relatedResponse.json();
//         const related = allProducts.filter((item) => item.category === data.category && item.id !== data.id);
//         setRelatedProducts(related);
//       } catch (err) {
//         console.error("Fetch error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [productId]);

//   // --- ADD TO CART LOGIC (JS se Match kiya gaya) ---
//   const handleAddToCart = () => {
//     if (!product) return;

//     const cartItem = {
//       id: product.id,
//       title: product.title,
//       price: product.price,
//       image: product.image,
//       quantity: quantity,
//       size: selectedSize,
//     };

//     addToCart(cartItem);
//     // Alert ya Toast dikhana mobile mein achha UX hai
//     Alert.alert("Success", "Item added to cart!");
//   };

//   if (loading || !product) {
//     return (
//       <View style={styles.centered}>
//         <ActivityIndicator size="large" color="#000" />
//         <Text>Loading Product...</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView style={styles.container}>
//       {/* Image Section */}
//       <View style={styles.imgContainer}>
//         <Image source={{ uri: product.image }} style={styles.mainImage} resizeMode="contain" />
//       </View>

//       <View style={styles.detailsContent}>
//         <Text style={styles.title}>{product.title}</Text>

//         <View style={styles.row}>
//           <Text style={styles.stars}>★★★★☆</Text>
//           <Text style={styles.ratingText}>{product.rating?.rate}/5</Text>
//         </View>

//         <Text style={styles.price}>${product.price}</Text>
//         <Text style={styles.description}>{product.description}</Text>

//         <View style={styles.separator} />

//         {/* Sizes */}
//         <Text style={styles.sectionTitle}>Choose Size</Text>
//         <View style={styles.row}>
//           {['Small', 'Medium', 'Large', 'X-Large'].map((size) => (
//             <TouchableOpacity
//               key={size}
//               onPress={() => setSelectedSize(size)}
//               style={[styles.sizeBadge, selectedSize === size && styles.sizeBadgeSelected]}
//             >
//               <Text style={[styles.sizeText, selectedSize === size && styles.sizeTextSelected]}>{size}</Text>
//             </TouchableOpacity>
//           ))}
//         </View>

//         <View style={styles.separator} />

//         {/* Action Buttons */}
//         <View style={styles.actionRow}>
//           <View style={styles.quantityContainer}>
//             <TouchableOpacity onPress={() => quantity > 1 && setQuantity(quantity - 1)}>
//               <Icon name="minus" size={16} />
//             </TouchableOpacity>
//             <Text style={styles.quantityNum}>{quantity}</Text>
//             <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
//               <Icon name="plus" size={16} />
//             </TouchableOpacity>
//           </View>

//           {/* Button par handleAddToCart attach kiya */}
//           <TouchableOpacity style={styles.addToCartBtn} onPress={handleAddToCart}>
//             <Text style={styles.addToCartText}>Add to Cart</Text>
//           </TouchableOpacity>
//         </View>

//         {/* YOU MIGHT ALSO LIKE (Suggested Products) */}
//         <View style={{ marginTop: 30 }}>
//           <Text style={styles.sectionTitle}>YOU MIGHT ALSO LIKE</Text>
//           <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: 'row' }}>
//             {relatedProducts.map((item) => (
//               <TouchableOpacity
//                 key={item.id}
//                 style={styles.relatedCard}
//                 onPress={() => navigation.push('ProductDetails', { productId: item.id.toString() })}
//               >
//                 <Image source={{ uri: item.image }} style={styles.relatedImg} resizeMode="contain" />
//                 <Text style={styles.relatedTitle} numberOfLines={1}>{item.title}</Text>
//                 <Text style={styles.relatedPrice}>${item.price}</Text>
//               </TouchableOpacity>
//             ))}
//           </ScrollView>
//         </View>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#fff' },
//   centered: { flex: 1, justifyContent: 'center', alignItems: 'center', height: 400 },
//   imgContainer: { width: width, height: 300, backgroundColor: '#f2f0f1', justifyContent: 'center', alignItems: 'center' },
//   mainImage: { width: '80%', height: '80%' },
//   detailsContent: { padding: 20 },
//   title: { fontSize: 22, fontWeight: 'bold' },
//   row: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
//   stars: { color: '#FFC633', fontSize: 18, marginRight: 10 },
//   ratingText: { color: '#888' },
//   price: { fontSize: 20, fontWeight: 'bold' },
//   description: { color: '#666', marginTop: 10 },
//   separator: { height: 1, backgroundColor: '#eee', marginVertical: 20 },
//   sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
//   sizeBadge: { padding: 10, backgroundColor: '#f0f0f0', borderRadius: 10, marginRight: 10 },
//   sizeBadgeSelected: { backgroundColor: 'black' },
//   sizeText: { color: '#000' },
//   sizeTextSelected: { color: '#fff' },
//   actionRow: { flexDirection: 'row', gap: 10 },
//   quantityContainer: { flexDirection: 'row', backgroundColor: '#f0f0f0', padding: 15, borderRadius: 20, flex: 1, justifyContent: 'space-between', alignItems: 'center' },
//   quantityNum: { fontSize: 16, fontWeight: 'bold' },
//   addToCartBtn: { backgroundColor: 'black', flex: 2, justifyContent: 'center', alignItems: 'center', borderRadius: 30 },
//   addToCartText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
//   // Related Products Styles
//   relatedCard: { width: 150, marginRight: 15, backgroundColor: '#fff' },
//   relatedImg: { width: 150, height: 150, backgroundColor: '#f2f0f1', borderRadius: 15 },
//   relatedTitle: { fontWeight: 'bold', marginTop: 10 },
//   relatedPrice: { fontWeight: 'bold', fontSize: 16, marginTop: 5 }
// });

// export default ProductDetails;

// function alert(arg0: string) {
//   throw new Error('Function not implemented.');
// }
import React, { useContext, useState, useEffect } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView,  } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import { CartContext } from "../context/Context"; // 👉 Path apne hisaab se sahi kar lena

const ProductDetails = () => {
    // 🚨 RULE 1: Saare Hooks humesha sabse upar hone chahiye, bina kisi condition ke!
    const route = useRoute<any>();
    const navigation = useNavigation<any>();
    const { addToCart } = useContext<any>(CartContext);

    // Quantity state
    const [quantity, setQuantity] = useState(1);

    // 🚨 RULE 2: Route params ko safe check hooks ke BAAD karna hai
    const productId = route.params?.productId;
    const product = route.params?.product; 

    // Agar product data nahi mila, toh safe text dikhao (Lekin hooks ke baad!)
    if (!product) {
        return (
            <SafeAreaView style={styles.centerContainer}>
                <Text style={styles.errorText}>Product data not found!</Text>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Text style={styles.backText}>Go Back</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    // Add to cart handler
    const handleAddToCart = () => {
        const productWithQty = {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: quantity,
            size: "M" // Default size ya jo aapne select kiya ho
        };
        addToCart(productWithQty);
        
        // Chota sa alert ya instant response taaki user ko fast lage
        
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={styles.headerBack}>← Back</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Details</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Product Image */}
                <Image source={{ uri: product.image }} style={styles.productImg} />

                {/* Product Info */}
                <View style={styles.infoSection}>
                    <Text style={styles.title}>{product.title}</Text>
                    <Text style={styles.price}>${product.price}</Text>
                    <Text style={styles.description}>{product.description || "Premium quality product from SHOPE.CO."}</Text>
                    
                    {/* Quantity Selector */}
                    <View style={styles.qtyRow}>
                        <Text style={styles.qtyLabel}>Quantity:</Text>
                        <View style={styles.qtyCounter}>
                            <TouchableOpacity onPress={() => setQuantity(q => Math.max(1, q - 1))} style={styles.qtyBtn}>
                                <Text style={styles.qtyBtnText}>-</Text>
                            </TouchableOpacity>
                            <Text style={styles.qtyNumber}>{quantity}</Text>
                            <TouchableOpacity onPress={() => setQuantity(q => q + 1)} style={styles.qtyBtn}>
                                <Text style={styles.qtyBtnText}>+</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* 🔥 ADD TO CART BUTTON */}
                    <TouchableOpacity style={styles.addToCartBtn} onPress={handleAddToCart}>
                        <Text style={styles.addToCartText}>Add to Cart</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },
    centerContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
    errorText: { fontSize: 16, color: "red", fontWeight: "bold" },
    backBtn: { marginTop: 15, padding: 10, backgroundColor: "#000", borderRadius: 5 },
    backText: { color: "#fff", fontWeight: "bold" },
    
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 15, borderBottomWidth: 1, borderBottomColor: "#f2f0f1" },
    headerBack: { fontSize: 16, fontWeight: "bold", color: "#000" },
    headerTitle: { fontSize: 18, fontWeight: "900", color: "#000" },
    
    productImg: { width: "100%", height: 350, resizeMode: "contain", backgroundColor: "#f9f9f9" },
    infoSection: { padding: 20 },
    title: { fontSize: 22, fontWeight: "bold", color: "#000" },
    price: { fontSize: 20, fontWeight: "800", color: "red", marginTop: 10 },
    description: { fontSize: 14, color: "#666", marginTop: 10, lineHeight: 20 },
    
    qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 20, gap: 15 },
    qtyLabel: { fontSize: 16, fontWeight: "bold", color: "#000" },
    qtyCounter: { flexDirection: "row", alignItems: "center", backgroundColor: "#f2f0f1", borderRadius: 5 },
    qtyBtn: { paddingHorizontal: 15, paddingVertical: 8 },
    qtyBtnText: { fontSize: 18, fontWeight: "bold", color: "#000" },
    qtyNumber: { fontSize: 16, fontWeight: "bold", color: "#000", paddingHorizontal: 10 },
    
    addToCartBtn: { backgroundColor: "#000", paddingVertical: 15, borderRadius: 30, alignItems: "center", marginTop: 30 },
    addToCartText: { color: "#fff", fontSize: 16, fontWeight: "bold" }
});

export default ProductDetails;