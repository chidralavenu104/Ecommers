import React from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";

const Subscribe = () => {
    return (
        <View style={styles.subscribeMainContainer}>
            <View style={styles.mainContainer}>
                {/* 1. Header Text */}
                <View style={styles.rightSideContainer}>
                    <Text style={styles.content}>STAY UPTO DATE ABOUT OUR LATEST OFFERS</Text>
                </View>

                {/* 2. Input and Button Section */}
                <View style={styles.leftSideContainer}>
                    <View style={styles.inputWrapper}>
                        <TextInput 
                            style={styles.userInput} 
                            placeholder="Enter your email address"
                            placeholderTextColor="#AAA"
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>
                    
                    <TouchableOpacity style={styles.subscribeButton} activeOpacity={0.8}>
                        <Text style={styles.buttonText}>Subscribe to Newsletter</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    subscribeMainContainer: {
        paddingHorizontal: 16,
        marginVertical: 20,
    },
    mainContainer: {
        backgroundColor: 'black',
        padding: 24,
        borderRadius: 20,
        gap: 20,
    },
    rightSideContainer: {
        width: '100%',
    },
    content: {
        fontSize: 30,
        lineHeight: 35,
        fontWeight: '900',
        color: 'white',
        textAlign: 'left',
    },
    leftSideContainer: {
        width: '100%',
        gap: 12,
    },
    inputWrapper: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        height: 48,
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    userInput: {
        height: '100%',
        color: '#000',
        fontSize: 14,
    },
    subscribeButton: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 14,
    }
});

export default Subscribe;