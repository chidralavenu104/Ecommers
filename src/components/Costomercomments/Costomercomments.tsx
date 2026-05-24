import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

const Costomercomments = () => {
    // Data ko array mein daal diya taaki code saaf rahe
    const comments = [
        { id: 1, name: "Sarah M.", text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations." },
        { id: 2, name: "Alex K.", text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable." },
        { id: 3, name: "Jamesh L.", text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co." },
        { id: 4, name: "Mooen M.", text: "The range of options they offer is truly remarkable, catering to a variety of tastes and occasions." },
        { id: 5, name: "Jhon W.", text: "From casual wear to elegant dresses, every piece I've bought has exceeded my expectations." },
    ];

    return (
        <View style={styles.customerCommentsMainContainer}>
            <View style={styles.customerCommentsContainer}>
                <View style={styles.headerContainer}>
                    <Text style={styles.headerText}>OUR HAPPY CUSTOMERS</Text>
                </View>
                
                <View style={styles.commentsContainer}>
                    {comments.map((item) => (
                        <View key={item.id} style={styles.customerComment}>
                            <Text style={styles.starsRating}>★★★★★</Text>
                            <Text style={styles.customerCommentName}>{item.name}</Text>
                            <Text style={styles.customerCommentPara}>"{item.text}"</Text>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    customerCommentsMainContainer: {
        width: '100%',
    },
    customerCommentsContainer: {
        paddingVertical: 16,
        paddingHorizontal: 20,
    },
    headerContainer: {
        marginBottom: 20,
    },
    headerText: {
        fontSize: 24,
        fontWeight: '900',
        color: '#000',
        textAlign: 'left',
    },
    commentsContainer: {
        gap: 15, // Cards ke beech ka gap
    },
    customerComment: {
        borderWidth: 1,
        borderColor: '#cdc3c8',
        padding: 20,
        borderRadius: 20, // 5% ko mobile mein fixed number dena better hai
        width: '100%',
        backgroundColor: '#fff',
    },
    starsRating: {
        color: '#ffc633',
        fontSize: 20,
        marginBottom: 5,
    },
    customerCommentName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#000',
        marginVertical: 5,
    },
    customerCommentPara: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
});

export default Costomercomments;