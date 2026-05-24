// import React, { useEffect, useState } from "react";
// import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
// import { useNavigation } from "@react-navigation/native";

// const Products = () => {
//     const [products, setProducts] = useState<any[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     const navigation = useNavigation<any>();

//     useEffect(() => {
//         const fetchProducts = async () => {
//             try {
//                 const response = await fetch('https://fakestoreapi.com/products');
//                 if (!response.ok) throw new Error('Network response was not ok');
//                 const data = await response.json();
//                 setProducts(data);
//             } catch (error: any) {
//                 setError(error.message);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchProducts();
//     }, []);

//     if (loading) return <ActivityIndicator size="large" color="#000" style={{ marginTop: 20 }} />;
//     if (error) return <Text style={{ color: 'red', textAlign: 'center' }}>Error: {error}</Text>;

//     const newArrivals = products.filter((_, index) => index % 2 === 0).slice(0, 4);
//     const topSelling = products.filter((_, index) => index % 2 !== 0).slice(0, 4);

//     const renderProductItem = ({ item }: { item: any }) => (
//         <TouchableOpacity 
//             style={styles.productCard} 
//             onPress={() => navigation.navigate('ProductDetails', { id: item.id })}
//         >
//             <View style={styles.productImgWrapper}>
//                 <Image source={{ uri: item.image }} style={styles.productImage} />
//             </View>
//             <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>
//             <View style={styles.ratingContainer}>
//                 <Text style={styles.stars}>★★★★☆</Text>
//                 <Text style={styles.ratingText}>4/5</Text>
//             </View>
//             <Text style={styles.productPrice}>${item.price}</Text>
//         </TouchableOpacity>
//     );

//     const ProductSection = ({ title, data }: { title: string, data: any[] }) => (
//         <View style={styles.sectionMainContainer}>
//             <Text style={styles.sectionHeader}>{title}</Text>
//             <FlatList
//                 data={data}
//                 renderItem={renderProductItem}
//                 keyExtractor={(item) => item.id.toString()}
//                 horizontal
//                 showsHorizontalScrollIndicator={false}
//                 contentContainerStyle={styles.horizontalList}
//             />
//             <TouchableOpacity 
//                 style={styles.viewAllButton} 
//                 onPress={() => navigation.navigate('ProductList')}
//             >
//                 <Text style={styles.viewAllText}>View All</Text>
//             </TouchableOpacity>
//         </View>
//     );

//     return (
//         <View style={styles.mainContainer}>
//             <ProductSection title="NEW ARRIVALS" data={newArrivals} />
//             <View style={styles.hr} />
//             <ProductSection title="TOP SELLING" data={topSelling} />
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     mainContainer: {
//         paddingVertical: 20,
//         backgroundColor: '#fff',
//     },
//     sectionMainContainer: {
//         marginBottom: 30,
//         paddingHorizontal: 15,
//     },
//     sectionHeader: {
//         fontSize: 32,
//         fontWeight: '900',
//         textAlign: 'center',
//         marginBottom: 20,
//         color: '#000',
//     },
//     horizontalList: {
//         paddingRight: 20,
//     },
//     productCard: {
//         width: 160,
//         marginRight: 15,
//     },
//     productImgWrapper: {
//         width: 160,
//         height: 160,
//         backgroundColor: '#F0EEED',
//         borderRadius: 20,
//         justifyContent: 'center',
//         alignItems: 'center',
//         overflow: 'hidden',
//     },
//     productImage: {
//         width: '80%',
//         height: '80%',
//         resizeMode: 'contain',
//     },
//     productTitle: {
//         fontSize: 16,
//         fontWeight: '700',
//         marginTop: 10,
//         color: '#000',
//     },
//     ratingContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: 5,
//         marginVertical: 4,
//     },
//     stars: {
//         color: '#FFC633',
//         fontSize: 14,
//     },
//     ratingText: {
//         fontSize: 12,
//         color: '#616364',
//     },
//     productPrice: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         color: '#000',
//     },
//     viewAllButton: {
//         marginTop: 20,
//         borderWidth: 1,
//         borderColor: '#E1E1E1',
//         borderRadius: 25,
//         paddingVertical: 12,
//         alignItems: 'center',
//     },
//     viewAllText: {
//         fontSize: 14,
//         fontWeight: '600',
//         color: '#000',
//     },
//     hr: {
//         height: 1,
//         backgroundColor: '#E1E1E1',
//         marginHorizontal: 15,
//         marginVertical: 20,
//     }
// });

// export default Products;

import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";

const Products = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigation = useNavigation<any>();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                if (!response.ok) throw new Error('Network response was not ok');
                const data = await response.json();
                setProducts(data);
            } catch (error: any) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) return <ActivityIndicator size="large" color="#000" style={{ marginTop: 20 }} />;
    if (error) return <Text style={{ color: 'red', textAlign: 'center' }}>Error: {error}</Text>;

    const newArrivals = products.filter((_, index) => index % 2 === 0).slice(0, 4);
    const topSelling = products.filter((_, index) => index % 2 !== 0).slice(0, 4);

    const renderProductItem = ({ item }: { item: any }) => (
        <TouchableOpacity 
            style={styles.productCard} 
            /* 👉 YAHA PAR CHANGE KIYA HAI: id ki jagah productId bheja hai aur .toString() lagaya hai */
            onPress={() => navigation.navigate('ProductDetails', { productId: item.id.toString(),product: item })}
        >
            <View style={styles.productImgWrapper}>
                <Image source={{ uri: item.image }} style={styles.productImage} />
            </View>
            <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>
            <View style={styles.ratingContainer}>
                <Text style={styles.stars}>★★★★☆</Text>
                <Text style={styles.ratingText}>4/5</Text>
            </View>
            <Text style={styles.productPrice}>${item.price}</Text>
        </TouchableOpacity>
    );

    const ProductSection = ({ title, data }: { title: string, data: any[] }) => (
        <View style={styles.sectionMainContainer}>
            <Text style={styles.sectionHeader}>{title}</Text>
            <FlatList
                data={data}
                renderItem={renderProductItem}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
            />
            <TouchableOpacity 
                style={styles.viewAllButton} 
                onPress={() => navigation.navigate('ProductList')}
            >
                <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.mainContainer}>
            <ProductSection title="NEW ARRIVALS" data={newArrivals} />
            <View style={styles.hr} />
            <ProductSection title="TOP SELLING" data={topSelling} />
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        paddingVertical: 20,
        backgroundColor: '#fff',
    },
    sectionMainContainer: {
        marginBottom: 30,
        paddingHorizontal: 15,
    },
    sectionHeader: {
        fontSize: 32,
        fontWeight: '900',
        textAlign: 'center',
        marginBottom: 20,
        color: '#000',
    },
    horizontalList: {
        paddingRight: 20,
    },
    productCard: {
        width: 160,
        marginRight: 15,
    },
    productImgWrapper: {
        width: 160,
        height: 160,
        backgroundColor: '#F0EEED',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    productImage: {
        width: '80%',
        height: '80%',
        resizeMode: 'contain',
    },
    productTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginTop: 10,
        color: '#000',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginVertical: 4,
    },
    stars: {
        color: '#FFC633',
        fontSize: 14,
    },
    ratingText: {
        fontSize: 12,
        color: '#616364',
    },
    productPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    viewAllButton: {
        marginTop: 20,
        borderWidth: 1,
        borderColor: '#E1E1E1',
        borderRadius: 25,
        paddingVertical: 12,
        alignItems: 'center',
    },
    viewAllText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
    },
    hr: {
        height: 1,
        backgroundColor: '#E1E1E1',
        marginHorizontal: 15,
        marginVertical: 20,
    }
});

export default Products;