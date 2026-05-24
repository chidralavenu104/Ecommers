import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DashboardScreen = () => {
    const navigation = useNavigation();

    // Fake User Data
    const user = {
        name: "Sandeep Kumar",
        email: "sandeep.kumar@example.com",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60" 
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                
                {/* 1. Header Row */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <Text style={styles.backText}>← Back</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>My Profile</Text>
                    <View style={{ width: 50 }} />
                </View>

                {/* 2. User Profile Card */}
                <View style={styles.profileCard}>
                    <Image source={{ uri: user.avatar }} style={styles.avatar} />
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>{user.name}</Text>
                        <Text style={styles.userEmail}>{user.email}</Text>
                    </View>
                    <TouchableOpacity style={styles.editBtn}>
                        <Text style={styles.editBtnText}>Edit</Text>
                    </TouchableOpacity>
                </View>

                {/* 3. My Orders Tracker Grid */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>My Orders</Text>
                    <View style={styles.orderGrid}>
                        <View style={styles.gridItem}>
                            <Text style={styles.gridNumber}>02</Text>
                            <Text style={styles.gridLabel}>Pending</Text>
                        </View>
                        <View style={styles.gridItem}>
                            <Text style={[styles.gridNumber, { color: '#4CAF50' }]}>14</Text>
                            <Text style={styles.gridLabel}>Delivered</Text>
                        </View>
                        <View style={styles.gridItem}>
                            <Text style={[styles.gridNumber, { color: '#FF9800' }]}>01</Text>
                            <Text style={styles.gridLabel}>On the Way</Text>
                        </View>
                    </View>
                </View>

                {/* 4. Settings & Options Menu */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Account Settings</Text>
                    
                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuItemText}>📦 Shipping Addresses</Text>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuItemText}>💳 Payment Methods</Text>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuItemText}>🔒 Change Password</Text>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuItemText}>🔔 Notifications</Text>
                        <Text style={styles.arrow}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]}>
                        <Text style={[styles.menuItemText, { color: 'red' }]}>🚪 Logout</Text>
                        <Text style={[styles.arrow, { color: 'red' }]}>›</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#f2f0f1' },
    backBtn: { padding: 5 },
    backText: { fontSize: 16, fontWeight: '600', color: '#000' },
    headerTitle: { fontSize: 20, fontWeight: '900', color: '#000' },
    
    // Fixed typo here (borderContext changed to borderWidth)
    profileCard: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        padding: 20, 
        marginHorizontal: 15, 
        marginTop: 20, 
        backgroundColor: '#f9f9f9', 
        borderRadius: 15, 
        borderWidth: 1, 
        borderColor: '#eee' 
    },
    avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#ccc' },
    userInfo: { flex: 1, marginLeft: 15 },
    userName: { fontSize: 18, fontWeight: 'bold', color: '#000' },
    userEmail: { fontSize: 13, color: '#666', marginTop: 2 },
    editBtn: { backgroundColor: '#000', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    editBtnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },

    sectionContainer: { marginTop: 25, paddingHorizontal: 15 },
    sectionTitle: { fontSize: 18, fontWeight: '800', color: '#000', marginBottom: 15 },
    orderGrid: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
    gridItem: { flex: 1, backgroundColor: '#f9f9f9', borderRadius: 12, padding: 15, alignItems: 'center', borderWidth: 1, borderColor: '#f0f0f0' },
    gridNumber: { fontSize: 22, fontWeight: '900', color: '#000' },
    gridLabel: { fontSize: 12, color: '#666', marginTop: 5 },

    menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#f2f0f1' },
    menuItemText: { fontSize: 15, fontWeight: '500', color: '#333' },
    arrow: { fontSize: 22, color: '#aaa', fontWeight: '300' }
});

export default DashboardScreen;