import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";

// Pehle se converted components ko import karein

import Hero from "../../components/Hero/Hero";
import Brandlist from "../../components/Brandlist/Brandlist";
import Products from "../../components/Products/Products";
import Brows_producr from "../../components/Brows_producr/Brows_producr";
import Costomercommentes from "../../components/Costomercomments/Costomercomments";
import NavFooterWrapper from "../../components/nav-footer-wrapper/nav-footer-wrapper";

const HomeScreen = () => {
   return (
      <NavFooterWrapper>
         <View style={styles.container}>
            {/* 
               NavFooterWrapper ke andar pehle se ScrollView hai, 
               isliye yahan sirf components ko order mein rakhenge 
            */}
            <Hero />
            <Brandlist />
            <Products />
            <Brows_producr />
            <Costomercommentes />
         </View>
      </NavFooterWrapper>
   );
};

const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: "#fff",
   },
});

export default HomeScreen;