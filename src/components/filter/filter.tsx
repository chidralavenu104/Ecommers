import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
// Lucide icons mobile ke liye best hain
import { Settings2, X, ChevronRight } from 'lucide-react-native';

const Filter = ({ isVisible, setIsVisible, applyFilter }: any) => {
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    
    // Note: React Native mein slider ke liye "@react-native-community/slider" install karna padega
    // Abhi ke liye hum simple range text use kar rahe hain
    const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });

    if (!isVisible) return null;

    const handleApplyFilter = () => {
        const appliedFilters = {
            size: selectedSize,
            category: selectedCategory,
            price: priceRange,
        };
        applyFilter(appliedFilters);
        setIsVisible(false); // Mobile par apply ke baad hide karna better hai
    };

    const colors = [
        '#00C12B', '#F50606', '#F5DD06', '#F57906', '#06CAF5', 
        '#063AF5', '#7D06F5', '#F506A4', '#FFFFFF', '#000000'
    ];

    return (
        <View style={styles.overlay}>
            <View style={styles.productListingLeftMainContainer}>
                {/* Header */}
                <View style={styles.filterMainHeaderContainer}>
                    <Text style={styles.filterText}>Filters</Text>
                    <TouchableOpacity onPress={() => setIsVisible(false)}>
                        <X color="#616364" size={24} />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.divider} />

                    {/* Categories */}
                    <View style={styles.productListingCategoriesContainer}>
                        {['men\'s clothing', 'women\'s clothing', 'jewelery', 'electronics'].map((category) => (
                            <TouchableOpacity
                                key={category}
                                style={[styles.productCategories, selectedCategory === category && styles.selectedCategory]}
                                onPress={() => setSelectedCategory(category)}
                            >
                                <Text style={styles.categoryText}>{category}</Text>
                                <ChevronRight size={18} color="#616364" />
                            </TouchableOpacity>
                        ))}
                    </View>

                    <View style={styles.divider} />

                    {/* Price - Yahan Slider ki jagah label diya hai (Slider alag library hai) */}
                    <View style={styles.sectionsSpace}>
                        <Text style={styles.filterText}>Price</Text>
                        <View style={styles.priceLabels}>
                            <Text>Min: ${priceRange.min}</Text>
                            <Text>Max: ${priceRange.max}</Text>
                        </View>
                        <View style={styles.dummySlider} />
                    </View>

                    <View style={styles.divider} />

                    {/* Colors */}
                    <View style={styles.sectionsSpace}>
                        <Text style={styles.filterText}>Colors</Text>
                        <View style={styles.productListingColors}>
                            {colors.map((color, index) => (
                                <View key={index} style={[styles.filterColors, { backgroundColor: color }]} />
                            ))}
                        </View>
                    </View>

                    <View style={styles.divider} />

                    {/* Sizes */}
                    <View style={styles.sectionsSpace}>
                        <Text style={styles.filterText}>Size</Text>
                        <View style={styles.productListingChoosesizeContainer}>
                            {['XX-Small', 'Small', 'Medium', 'Large', 'X-Large'].map((size) => (
                                <TouchableOpacity
                                    key={size}
                                    style={[styles.sizeItem, selectedSize === size && styles.selectedSize]}
                                    onPress={() => setSelectedSize(size)}
                                >
                                    <Text style={[styles.sizeText, selectedSize === size && styles.selectedSizeText]}>{size}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.divider} />

                    {/* Apply Button */}
                    <TouchableOpacity style={styles.applyFilter} onPress={handleApplyFilter}>
                        <Text style={styles.applyFilterText}>Apply Filter</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: '85%', // Mobile bottom sheet style
        backgroundColor: '#fff',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        elevation: 10,
        zIndex: 1000,
    },
    productListingLeftMainContainer: {
        flex: 1,
        padding: 24,
    },
    filterMainHeaderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    filterText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 15,
    },
    productListingCategoriesContainer: {
        gap: 12,
    },
    productCategories: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 5,
    },
    categoryText: {
        fontSize: 16,
        color: '#616364',
        textTransform: 'capitalize',
    },
    sectionsSpace: {
        marginVertical: 10,
    },
    priceLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    dummySlider: {
        height: 4,
        backgroundColor: '#000',
        marginVertical: 20,
        borderRadius: 2,
    },
    productListingColors: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginTop: 10,
    },
    filterColors: {
        width: 35,
        height: 35,
        borderRadius: 17.5,
        borderWidth: 1,
        borderColor: '#eee',
    },
    productListingChoosesizeContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginTop: 10,
    },
    sizeItem: {
        backgroundColor: '#F0F0F0',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
    },
    selectedSize: {
        backgroundColor: '#000',
    },
    sizeText: {
        color: '#000',
    },
    selectedSizeText: {
        color: '#fff',
    },
    applyFilter: {
        backgroundColor: 'black',
        padding: 18,
        borderRadius: 40,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 40,
    },
    applyFilterText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    selectedCategory: {
        backgroundColor: '#f9f9f9',
    }
});

export default Filter;