import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from "react-native";

const { width } = Dimensions.get('window');

const Hero = () => {
    return (
        <View style={styles.contentContainer}>
            {/* Text Content Section */}
            <View style={styles.rightSide}>
                <View style={styles.frontContent}>
                    <Text style={styles.frontContentH1}>FIND CLOTHES THAT MATCHES YOUR STYLE</Text>
                </View>
                
                <View style={styles.paraContainer}>
                    <Text style={styles.paraContainerPara}>
                        Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
                    </Text>
                </View>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.shopNowButton} activeOpacity={0.8}>
                        <Text style={styles.buttonText}>Shop Now</Text>
                    </TouchableOpacity>
                </View>

                {/* Stats Section */}
                <View style={styles.brandsQualityDetails}>
                    <View style={styles.brandsContainer}>
                        <Text style={styles.numbersBold}>200+</Text>
                        <Text style={styles.para}>International Brands</Text>
                    </View>
                    <View style={styles.brandsContainer}>
                        <Text style={styles.numbersBold}>2,000+</Text>
                        <Text style={styles.para}>High Quality Products</Text>
                    </View>
                    <View style={styles.brandsContainer}>
                        <Text style={styles.numbersBold}>30,000+</Text>
                        <Text style={styles.para}>Happy Customers</Text>
                    </View>
                </View>
            </View>

            {/* Image Section */}
            <View style={styles.homeImageContainer}>
                <Image 
                    source={{ uri: 'https://s3-alpha-sig.figma.com/img/b26f/ea69/ccfd8aa5825862cdb9604a4fb4930464?Expires=1733702400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=ciejQeSBFzSx1N7DvYVVTkRotQMXwAxeV7I3Jh5vVFNjHuvOEdRnIGSLMfYwqniOoB7dnD2KtE8CES9ZkSp7Hc8YCSazD3IzadRETRZPvIaUWIDnjiuxDfMIGXGYq-j6NJUNRryo9XBe3u6OkFAdZyUwhzC0Jy6yhKbpg-6Lm-mTjbsBeWjopqJRm7YGAD97x3IyrL8CB8Fuf7KdQf57K6bxjJNRXzy9A7O6Glia8BGfsPAEAu5QrmWTN2WFssOJiKvusPyIfgwFF7NTW5gwucPPxkBbdA82wTz1oCUo3SpDbpvYq8f8GK8supXoBSXdG2CzWNbTRTtYbyztmg9JVQ__' }} 
                    style={styles.heroImage}
                    resizeMode="contain"
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    contentContainer: {
        flexDirection: 'column',
        width: '100%',
        backgroundColor: '#F2F0F1',
    },
    rightSide: {
        paddingHorizontal: 16,
        paddingTop: 32,
    },
    frontContent: {
        marginBottom: 12,
    },
    frontContentH1: {
        fontSize: 35,
        fontWeight: '900',
        lineHeight: 40,
        color: '#000',
    },
    paraContainer: {
        marginBottom: 24,
    },
    paraContainerPara: {
        color: '#00000099',
        fontSize: 14,
        lineHeight: 22,
    },
    buttonContainer: {
        alignItems: 'center',
        marginBottom: 32,
    },
    shopNowButton: {
        width: '100%', // Mobile par full width button achha lagta hai
        height: 52,
        backgroundColor: 'black',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    brandsQualityDetails: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 20,
        marginBottom: 20,
    },
    brandsContainer: {
        alignItems: 'center',
        minWidth: 100,
    },
    numbersBold: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
    },
    para: {
        fontSize: 12,
        color: '#808080',
    },
    homeImageContainer: {
        width: '100%',
        height: 400, // Image height mobile ke liye
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
});

export default Hero;