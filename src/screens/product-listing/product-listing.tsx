import React, { useState, useEffect } from "react";
import { 
  View, 
  StyleSheet, 
  useWindowDimensions, 
  Modal, 
  TouchableOpacity, 
  Text, 
  SafeAreaView 
} from "react-native";
import Filter from "../../components/filter/filter";
import AllProducts from "../../components/allprodect/AllProducts";
// Import your converted components


const ProductListing = () => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [filters, setFilters] = useState({});

  const toggleFilterVisibility = () => {
    setIsFilterVisible(!isFilterVisible);
  };

  const applyFilter = (newFilter: any) => {
    setFilters(newFilter);
    if (isMobile) {
      setIsFilterVisible(false); // Close modal/overlay on mobile
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.mainPage, !isMobile && styles.rowLayout]}>
        
        {/* DESKTOP VIEW: Sidebar Filter */}
        {!isMobile && (
          <View style={styles.desktopFilterContainer}>
            <Filter 
              isVisible={true} 
              setIsVisible={setIsFilterVisible} 
              applyFilter={applyFilter} 
            />
          </View>
        )}

        {/* MOBILE VIEW: Modal Filter */}
        {isMobile && (
          <Modal
            visible={isFilterVisible}
            animationType="slide"
            onRequestClose={() => setIsFilterVisible(false)}
          >
            <SafeAreaView style={{ flex: 1 }}>
               <TouchableOpacity 
                 style={styles.closeBtn} 
                 onPress={() => setIsFilterVisible(false)}
               >
                 <Text style={styles.closeText}>Close Filters</Text>
               </TouchableOpacity>
               <Filter 
                 isVisible={true} 
                 setIsVisible={setIsFilterVisible} 
                 applyFilter={applyFilter} 
               />
            </SafeAreaView>
          </Modal>
        )}

        {/* PRODUCTS SECTION */}
        <View style={styles.productsContainer}>
          <AllProducts 
            filters={filters} 
            toggleFilterVisibility={toggleFilterVisibility} 
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mainPage: {
    flex: 1,
    flexDirection: 'column', // Default mobile
  },
  rowLayout: {
    flexDirection: 'row', // Laptop view
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  desktopFilterContainer: {
    width: 250, // Fixed width for sidebar
    marginRight: 20,
  },
  productsContainer: {
    flex: 1,
  },
  closeBtn: {
    padding: 15,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  closeText: {
    fontWeight: 'bold',
    color: 'black',
  }
});

export default ProductListing;