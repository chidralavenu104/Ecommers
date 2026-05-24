import React, { useContext, useState, useRef } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, Dimensions, Animated, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
// 👉 Context ko live connect rakha hai
import { CartContext } from "../../screens/context/Context"; 

const { width } = Dimensions.get('window');

const Navbar = () => {
    const [isHamBurgerClicked, setIsHamBurgerClicked] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const navigation = useNavigation<any>();

    // Context se live cart data nikala
    const { cart } = useContext<any>(CartContext);

    // LIVE COUNT LOGIC
    const cartCount = cart?.reduce((total: number, item: any) => total + item.quantity, 0) || 0;

    // Animation value setup
    const animatedValue = useRef(new Animated.Value(0)).current;

    // Smooth Toggle Function for Search Bar
    const toggleSearch = () => {
        if (showSearch) {
            Animated.timing(animatedValue, {
                toValue: 0,
                duration: 250,
                useNativeDriver: false,
            }).start(() => setShowSearch(false));
        } else {
            setShowSearch(true);
            Animated.timing(animatedValue, {
                toValue: 1, 
                duration: 250,
                useNativeDriver: false,
            }).start();
        }
    };

    // Interpolation for Width & Opacity
    const searchWidth = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 160], 
    });

    const searchOpacity = animatedValue.interpolate({
        inputRange: [0, 0.4, 1],
        outputRange: [0, 0, 1],
    });

    // 🔥 DANGEROUS ERROR FIXED: Ab human icon click karne par crash nahi hoga!
    const handleProfileClick = () => {
        try {
            // Hum safe navigate karne ki koshish karenge
            navigation.navigate('Dashboard'); 
        } catch (error) {
            // 🚨 Agar Dashboard screen stack mein nahi milti, toh red screen aane ki jagah ye sunder sa alert dikhega:
            Alert.alert("Coming Soon", "Profile/Dashboard Screen is under development!");
        }
    };

    return (
        <View style={styles.mainNavContainer}>
            <View style={styles.flexHeader}>
                {/* Left Side: Hamburger & Logo */}
                <View style={styles.leftSide}>
                    <TouchableOpacity onPress={() => setIsHamBurgerClicked(!isHamBurgerClicked)}>
                        <Image source={require('../../Assets/HamburgerMenu.png')} style={styles.hamburgure} />
                    </TouchableOpacity>
                    <Text style={styles.logoText}>SHOPE.CO</Text>
                </View>

                {/* Right Side: Icons */}
                <View style={styles.iconsRow}>
                    
                    {/* Animated Search Bar */}
                    <View style={{ position: 'relative' }}>
                        <TouchableOpacity onPress={toggleSearch}>
                            <Image source={require('../../Assets/search.png')} style={styles.navIcon} />
                        </TouchableOpacity>
                        
                        {showSearch && (
                            <Animated.View style={[
                                styles.searchContainer, 
                                { width: searchWidth, opacity: searchOpacity }
                            ]}>
                                <TextInput 
                                    placeholder="Search.." 
                                    style={styles.searchInput} 
                                    placeholderTextColor="#201d1d" 
                                />
                            </Animated.View>
                        )}
                    </View>

                    {/* Cart Icon Container */}
                    <TouchableOpacity
                        style={styles.cartIconContainer}
                        onPress={() => navigation.navigate('Cart')}
                    >
                        <Image source={require('../../Assets/addtocard.png')} style={styles.navIcon} />
                        
                        {/* ZERO BADGE FIX */}
                        {cartCount > 0 && (
                            <View style={styles.cartCountBadge}>
                                <Text style={styles.cartCountText}>{cartCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    {/* Profile/Dashboard Icon - Connected to safe click handler */}
                    <TouchableOpacity onPress={handleProfileClick}>
                        <Image source={require('../../Assets/human.png')} style={styles.navIcon} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Mobile Side Menu Overlay */}
            {isHamBurgerClicked && (
                <View style={styles.mobileMenu}>
                    <TouchableOpacity style={styles.menuItem}><Text>Shop</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem}><Text>On Sale</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem}><Text>New Arrivals</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem}><Text>Brands</Text></TouchableOpacity>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    mainNavContainer: {
        backgroundColor: '#fff',
        zIndex: 1000,
        borderBottomWidth: 1,
        borderBottomColor: '#f2f0f1',
    },
    flexHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        height: 60,
    },
    leftSide: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        left: -10,
        paddingVertical: 5,
    },
    hamburgure: {
        width: 24,
        height: 24,
        resizeMode: 'contain',
    },
    logoText: {
        fontSize: 20,
        fontWeight: '900',
        color: '#000',
    },
    iconsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    navIcon: {
        width: 24,
        height: 24,
        resizeMode: 'contain',
    },
    searchContainer: {
        height: 40,
        backgroundColor: '#f2f0f1',
        borderRadius: 5,
        paddingHorizontal: 10,
        position: 'absolute',
        top: -5,
        right: 25,
        justifyContent: 'center',
        zIndex: 3000,
        overflow: 'hidden',
    },
    searchInput: {
        height: '100%',
        width: '100%',
        color: '#201d1d',
    },
    cartIconContainer: {
        position: 'relative',
    },
    cartCountBadge: {
        position: 'absolute',
        top: -5,
        right: -8,
        backgroundColor: 'red',
        width: 18,
        height: 18,
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cartCountText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    mobileMenu: {
        position: 'absolute',
        top: 60,
        left: 0,
        width: width * 0.6, 
        backgroundColor: '#fff',
        padding: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        zIndex: 2000,
    },
    menuItem: {
        paddingVertical: 12,
        borderBottomWidth: 0.5,
        borderBottomColor: '#eee',
    },
});

export default Navbar;