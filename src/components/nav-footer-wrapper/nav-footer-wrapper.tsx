import React from "react";
import { ScrollView, StyleSheet, SafeAreaView } from "react-native";

// Apne converted components ko import karein

import Footer from "../Footer/Footer";
import Subscribe from "../Subscribe/Subscribe";
import Navbar from "../Navbar/Navbar";


const NavFooterWrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <SafeAreaView style={styles.container}>
            {/* Navbar hamesha top par fix rahega */}
            <Navbar />
            
            {/* ScrollView taaki children, Subscribe aur Footer scroll ho sakein */}
            <ScrollView showsVerticalScrollIndicator={false}>
                {children}
                <Subscribe />
                <Footer />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff", // White background for clean look
    },
});

export default NavFooterWrapper;