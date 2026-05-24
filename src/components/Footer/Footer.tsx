import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";

// Assets import (Aapne jo paths bataye hain wahi use kiye hain)
// const birdicon = require('../Assets/bird_icon.png');

const Footer = () => {
    return (
        <View style={styles.footerMainContainer}>
            <View style={styles.footerContainer}>
                {/* 1. Brand Section */}
                <View style={styles.firstColumn}>
                    <Text style={styles.headerContainer}>SHOP.CO</Text>
                    <Text style={styles.paraContainer}>
                        We have clothes that suits your style and which you're proud to wear. From women to men.
                    </Text>
                    <View style={styles.footerAppsIcons}>
                        <Image source={require('../../Assets/bird_icon.png')} style={styles.socialIcon} />
                        <Image source={require('../../Assets/facebook_icon.png')} style={styles.socialIcon} />
                        <Image source={require('../../Assets/insta_icon.png')} style={styles.socialIcon} />
                        <Image source={require('../../Assets/gitHub_icon.png')} style={styles.socialIcon} />
                    </View>
                </View>

                {/* 2. Links Section (Flex Wrap for Mobile) */}
                <View style={styles.aboutusContext}>
                    <View style={styles.linkGroup}>
                        <View style={styles.list}>
                            <Text style={styles.sp}>COMPANY</Text>
                            <Text style={styles.linkText}>About</Text>
                            <Text style={styles.linkText}>Features</Text>
                            <Text style={styles.linkText}>Work</Text>
                            <Text style={styles.linkText}>Career</Text>
                        </View>
                        <View style={styles.list}>
                            <Text style={styles.sp}>HELP</Text>
                            <Text style={styles.linkText}>Customer Support</Text>
                            <Text style={styles.linkText}>Delivery Details</Text>
                            <Text style={styles.linkText}>Terms & Conditions</Text>
                        </View>
                    </View>

                    <View style={styles.linkGroup}>
                        <View style={styles.list}>
                            <Text style={styles.sp}>FAQ</Text>
                            <Text style={styles.linkText}>Account</Text>
                            <Text style={styles.linkText}>Orders</Text>
                            <Text style={styles.linkText}>Payments</Text>
                        </View>
                        <View style={styles.list}>
                            <Text style={styles.sp}>RESOURCES</Text>
                            <Text style={styles.linkText}>Free eBooks</Text>
                            <Text style={styles.linkText}>Development Tutorial</Text>
                            <Text style={styles.linkText}>How to - Blog</Text>
                        </View>
                    </View>
                </View>
            </View>

            <View style={styles.hr} />

            {/* 3. Bottom Section (Copyright & Payments) */}
            <View style={styles.bottomContainer}>
                <Text style={styles.shope}>Shop.co © 2000-2023, All Rights Reserved</Text>
                <View style={styles.bottomLeftImgs}>
                    <Image source={require('../../Assets/visa_img.png')} style={styles.paymentImg} />
                    <Image source={require('../../Assets/Badge_img.png')} style={styles.paymentImg} />
                    <Image source={require('../../Assets/paypal_img.png')} style={styles.paymentImg} />
                    <Image source={require('../../Assets/pay_img.png')} style={styles.paymentImg} />
                    <Image source={require('../../Assets/gpay_img.png')} style={styles.paymentImg} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    footerMainContainer: {
        backgroundColor: '#F0F0F0', // Aliceblue style
        padding: 20,
    },
    footerContainer: {
        marginBottom: 20,
    },
    firstColumn: {
        marginBottom: 30,
    },
    headerContainer: {
        fontSize: 28,
        fontWeight: '900',
        color: '#000',
        marginBottom: 15,
    },
    paraContainer: {
        fontSize: 14,
        color: '#616364',
        lineHeight: 20,
        marginBottom: 20,
    },
    footerAppsIcons: {
        flexDirection: 'row',
        gap: 12,
    },
    socialIcon: {
        width: 28,
        height: 28,
        resizeMode: 'contain',
    },
    aboutusContext: {
        flexDirection: 'column',
    },
    linkGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 25,
    },
    list: {
        width: '45%',
        gap: 10,
    },
    sp: {
        color: '#000',
        fontWeight: '600',
        fontSize: 16,
        marginBottom: 5,
        letterSpacing: 1,
    },
    linkText: {
        color: '#616364',
        fontSize: 14,
    },
    hr: {
        height: 1,
        backgroundColor: '#D1D1D1',
        marginVertical: 20,
    },
    bottomContainer: {
        alignItems: 'center',
        gap: 15,
    },
    shope: {
        color: '#616364',
        fontSize: 12,
    },
    bottomLeftImgs: {
        flexDirection: 'row',
        gap: 10,
        justifyContent: 'center',
    },
    paymentImg: {
        width: 45,
        height: 30,
        resizeMode: 'contain',
    }
});

export default Footer;