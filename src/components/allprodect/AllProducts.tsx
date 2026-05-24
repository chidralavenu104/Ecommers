// import React, { useEffect, useState } from "react";
// import {
//     View, Text, Image, StyleSheet, FlatList,
//     TouchableOpacity, ActivityIndicator
// } from "react-native";
// // 1. UPDATE: Purane icons hata kar Lucide Icons import karein
// import { SlidersHorizontal, ArrowLeft, ArrowRight, Star } from 'lucide-react-native';
// import { useNavigation } from "@react-navigation/native";

// const AllProducts = ({ filters, toggleFilterVisibility }: { filters: any; toggleFilterVisibility: () => void }) => {
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [allProduct, setAllProducts] = useState<Product[]>([]);
//     const [filterProducts, setFilterProducts] = useState<Product[]>([]);
//     const [currentPage, setCurrentPage] = useState(0);
//     const productsPerPage = 8;

//     const navigation = useNavigation<any>();

//     useEffect(() => {
//         const fetchProducts = async () => {
//             try {
//                 const response = await fetch('https://fakestoreapi.com/products');
//                 const data = await response.json();
//                 setAllProducts(data);

//             } catch (err: any) {
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchProducts();
//     }, []);

//     interface Product {
//         id: number;
//         title: string;
//         price: number;
//         category: string;
//         image: string;
//     }

//     useEffect(() => {
//         let product = allProduct;
//         if (filters?.category) product = product.filter(p => p.category === filters.category);
//         if (filters?.price) product = product.filter(p => p.price >= filters.price.min && p.price <= filters.price.max);

//         setFilterProducts(product);
//         setCurrentPage(0);
//     }, [filters, allProduct]);

//     const paginatedProducts = filterProducts.slice(
//         currentPage * productsPerPage,
//         currentPage * productsPerPage + productsPerPage
//     );

//     if (loading) return <ActivityIndicator size="large" color="#000" style={{ flex: 1 }} />;
//     if (error) return <Text>Error: {error}</Text>;

//     const renderProduct = ({ item }: { item: any }) => (
//         <TouchableOpacity
//             style={styles.card}
//             onPress={() => navigation.navigate('ProductDetails', { productId: item.id.toString() })}
//         >
//             <View style={styles.imageContainer}>
//                 <Image source={{ uri: item.image }} style={styles.productImg} resizeMode="contain" />
//             </View>
//             <View style={styles.details}>
//                 <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
//                 <View style={styles.ratingRow}>
//                     {/* Star icon example */}
//                     <Star color="#FFD700" fill="#FFD700" size={14} />
//                     <Text style={styles.starsText}> 4/5</Text>
//                 </View>
//                 <Text style={styles.price}>${item.price}</Text>
//             </View>
//         </TouchableOpacity>
//     );

//     return (
//         <View style={styles.container}>
//             {/* 2. UPDATE: Filter Icon replace kiya */}
//             <View style={styles.header}>
//                 <TouchableOpacity onPress={toggleFilterVisibility} style={styles.filterBtn}>
//                     <SlidersHorizontal color="black" size={24} />
//                 </TouchableOpacity>
//             </View>

//             <FlatList
//                 data={paginatedProducts}
//                 renderItem={renderProduct}
//                 keyExtractor={(item) => item.id.toString()}
//                 numColumns={2}
//                 ListEmptyComponent={<Text>No products found.</Text>}
//             />

//             {/* 3. UPDATE: Pagination Icons replace kiye */}
//             <View style={styles.pagination}>
//                 <TouchableOpacity
//                     style={[styles.pageBtn, currentPage === 0 && styles.disabledBtn]}
//                     disabled={currentPage === 0}
//                     onPress={() => setCurrentPage(prev => prev - 1)}
//                 >
//                     <ArrowLeft color="black" size={20} />
//                     <Text style={styles.btnText}> Previous</Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                     style={[styles.pageBtn, (currentPage + 1) * productsPerPage >= filterProducts.length && styles.disabledBtn]}
//                     onPress={() => setCurrentPage(prev => prev + 1)}
//                 >
//                     <Text style={styles.btnText}>Next </Text>
//                     <ArrowRight color="black" size={20} />
//                 </TouchableOpacity>
//             </View>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: { flex: 1, padding: 10, backgroundColor: '#fff' },
//     header: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 10 },
//     filterBtn: { padding: 10, backgroundColor: '#f2f0f1', borderRadius: 10 },
//     card: { flex: 1, margin: 5, backgroundColor: '#fff', borderRadius: 15, padding: 10, elevation: 2 },
//     imageContainer: { backgroundColor: '#f2f0f1', borderRadius: 15, height: 150, justifyContent: 'center', alignItems: 'center' },
//     productImg: { width: '80%', height: '80%' },
//     details: { marginTop: 10 },
//     title: { fontWeight: 'bold', fontSize: 14 },
//     ratingRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
//     starsText: { fontSize: 12, color: '#666' },
//     price: { fontSize: 16, fontWeight: '700' },
//     pagination: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, paddingBottom: 20 },
//     pageBtn: { flexDirection: 'row', backgroundColor: '#f2f0f1', padding: 12, borderRadius: 10, alignItems: 'center' },
//     btnText: { fontWeight: '600', marginHorizontal: 5 },
//     disabledBtn: { opacity: 0.5 }
// });

// export default AllProducts;

import React, { useEffect, useState } from "react";
import {
    View, Text, Image, StyleSheet, FlatList,
    TouchableOpacity, ActivityIndicator
} from "react-native";
import { SlidersHorizontal, ArrowLeft, ArrowRight, Star } from 'lucide-react-native';
import { useNavigation } from "@react-navigation/native";

interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
    image: string;
}

const AllProducts = ({ filters, toggleFilterVisibility }: { filters: any; toggleFilterVisibility: () => void }) => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [allProduct, setAllProducts] = useState<Product[]>([]);
    const [filterProducts, setFilterProducts] = useState<Product[]>([]);
    const [currentPage, setCurrentPage] = useState(0);
    const productsPerPage = 8;

    const navigation = useNavigation<any>();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                const data = await response.json();
                setAllProducts(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        let product = allProduct;
        if (filters?.category) product = product.filter(p => p.category === filters.category);
        if (filters?.price) product = product.filter(p => p.price >= filters.price.min && p.price <= filters.price.max);

        setFilterProducts(product);
        setCurrentPage(0);
    }, [filters, allProduct]);

    // Total kitne pages banenge, uski counting
    const totalPages = Math.ceil(filterProducts.length / productsPerPage);

    const paginatedProducts = filterProducts.slice(
        currentPage * productsPerPage,
        currentPage * productsPerPage + productsPerPage
    );

    // 🔥 1. PREVIOUS BUTTON LOOP LOGIC
    const handlePrevious = () => {
        if (currentPage === 0) {
            // Agar user pehle page par hai aur back dabaye, toh direct last page par bhej do
            setCurrentPage(totalPages - 1);
        } else {
            setCurrentPage(prev => prev - 1);
        }
    };

    // 🔥 2. NEXT BUTTON LOOP LOGIC
    const handleNext = () => {
        if ((currentPage + 1) >= totalPages) {
            // Agar user aakhri page par hai aur next dabaye, toh firse starting (0) par le aao
            setCurrentPage(0);
        } else {
            setCurrentPage(prev => prev + 1);
        }
    };

    if (loading) return <ActivityIndicator size="large" color="#000" style={{ flex: 1 }} />;
    if (error) return <Text>Error: {error}</Text>;

    const renderProduct = ({ item }: { item: any }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ProductDetails', { productId: item.id.toString(), product: item })}
        >
            <View style={styles.imageContainer}>
                <Image source={{ uri: item.image }} style={styles.productImg} resizeMode="contain" />
            </View>
            <View style={styles.details}>
                <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
                <View style={styles.ratingRow}>
                    <Star color="#FFD700" fill="#FFD700" size={14} />
                    <Text style={styles.starsText}> 4/5</Text>
                </View>
                <Text style={styles.price}>${item.price}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={toggleFilterVisibility} style={styles.filterBtn}>
                    <SlidersHorizontal color="black" size={24} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={paginatedProducts}
                renderItem={renderProduct}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                ListEmptyComponent={<Text style={styles.emptyText}>No products found.</Text>}
            />

            {/* PAGINATION SECTION (Ab loop chalega) */}
            <View style={styles.pagination}>
                <TouchableOpacity
                    style={styles.pageBtn}
                    onPress={handlePrevious} // Loop function connect kiya
                >
                    <ArrowLeft color="black" size={20} />
                    <Text style={styles.btnText}> Previous</Text>
                </TouchableOpacity>

                {/* Page Number indicator display ke liye (Optional but looks professional) */}
                {totalPages > 0 && (
                    <Text style={styles.pageIndicator}>{currentPage + 1} / {totalPages}</Text>
                )}

                <TouchableOpacity
                    style={styles.pageBtn}
                    onPress={handleNext} // Loop function connect kiya
                >
                    <Text style={styles.btnText}>Next </Text>
                    <ArrowRight color="black" size={20} />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10, backgroundColor: '#fff' },
    header: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 10 },
    filterBtn: { padding: 10, backgroundColor: '#f2f0f1', borderRadius: 10 },
    card: { flex: 1, margin: 5, backgroundColor: '#fff', borderRadius: 15, padding: 10, elevation: 2 },
    imageContainer: { backgroundColor: '#f2f0f1', borderRadius: 15, height: 150, justifyContent: 'center', alignItems: 'center' },
    productImg: { width: '80%', height: '80%' },
    details: { marginTop: 10 },
    title: { fontWeight: 'bold', fontSize: 14, color: '#000' },
    ratingRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
    starsText: { fontSize: 12, color: '#666' },
    price: { fontSize: 16, fontWeight: '700', color: '#000' },
    pagination: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, paddingBottom: 20 },
    pageBtn: { flexDirection: 'row', backgroundColor: '#f2f0f1', padding: 12, borderRadius: 10, alignItems: 'center' },
    btnText: { fontWeight: '600', marginHorizontal: 5, color: '#000' },
    pageIndicator: { fontWeight: 'bold', fontSize: 14, color: '#666' },
    emptyText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#888' }
});

export default AllProducts;