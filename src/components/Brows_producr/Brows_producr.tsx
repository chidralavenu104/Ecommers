import React from "react";
import { View, Text, StyleSheet, ImageBackground, ScrollView, Dimensions } from "react-native";

// Pehle images ko require karein (Correct Relative Paths)


const Brows_producr = () => {
  return (
    <View style={styles.maincontainer_brows}>
      <View style={styles.browser_name}>
        <Text style={styles.brows_header}>BROWSE BY DRESS STYLE</Text>
      </View>

      <View style={styles.image_conatner}>
        {/* Row 1 */}
        <View style={styles.first_row}>
          <ImageBackground source={require('../../Assets/casual.png')} style={[styles.product_card]} imageStyle={styles.imageRadius}>
            <Text style={styles.casual_text}>Casual</Text>
          </ImageBackground>

          <ImageBackground source={require('../../Assets/formal.png')} style={[styles.product_card]} imageStyle={styles.imageRadius}>
            <Text style={styles.formal_text}>Formal</Text>
          </ImageBackground>
        </View>

        {/* Row 2 */}
        <View style={styles.first_row}>
          <ImageBackground source={require('../../Assets/party.png')} style={[styles.product_card]} imageStyle={styles.imageRadius}>
            <Text style={styles.casual_text}>Party</Text>
          </ImageBackground>

          <ImageBackground source={require('../../Assets/gym.png')} style={[styles.product_card]} imageStyle={styles.imageRadius}>
            <Text style={styles.formal_text}>Gym</Text>
          </ImageBackground>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  maincontainer_brows: {
    backgroundColor: '#F0F0F0',
    padding: 20,
    margin: 15,
    borderRadius: 20,
    alignItems: 'center',
  },
  browser_name: {
    marginBottom: 20,
  },
  brows_header: {
    fontWeight: '900',
    fontSize: 22, // Mobile ke liye thoda chhota rakha hai
    textAlign: 'center',
    color: '#000',
  },
  image_conatner: {
    width: '100%',
    gap: 10,
  },
  first_row: {
    flexDirection: 'column', // Mobile par default column
    gap: 10,
    width: '100%',
  },
  row_reverse: {
    // Mobile par column-reverse bhi kar sakte hain agar layout change chahiye
    flexDirection: 'column', 
  },
  product_card: {
    width: '100%', // Mobile par poori width lega
    height: 150,   // Fixed height mobile par achhi lagti hai
    justifyContent: 'flex-start',
    padding: 15,
  },
  casual: {
    flex: 1,
  },
  formal: {
    flex: 1,
  },
  imageRadius: {
    borderRadius: 15, // Image ke corners round karne ke liye
  },
  casual_text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  formal_text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
});

export default Brows_producr;