
// import React from 'react';
// import { createStackNavigator } from '@react-navigation/stack';
// import { NavigationContainer } from '@react-navigation/native';

// // Screens imports
// import AllProducts from '../components/allprodect/AllProducts';
// import ProductDetails from '../components/Brandlist/Brandlist'; // Ise create karke uncomment karein

// const Stack = createStackNavigator();

// function AppNavigator() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator 
//         initialRouteName="AllProducts"
//         screenOptions={{
//           headerStyle: { backgroundColor: '#fff' },
//           headerTintColor: '#000',
//           headerTitleStyle: { fontWeight: 'bold' },
//         }}
//       >
//         {/* AllProducts Screen */}
//         <Stack.Screen 
//           name="AllProducts" 
//           component={AllProductsWrapper} 
//           options={{ title: 'E-commerce Store' }}
//         />

//         {/* ProductDetails Screen - Ise zaroor add karein */}
//         <Stack.Screen 
//           name="ProductDetails" 
//           component={ProductDetails} 
//           options={{ title: 'Product Detail' }}
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// // Wrapper to handle props
// function AllProductsWrapper() {
//   // Ye filters aapke React JS project ke logic ke hisaab se hain
//   const dummyFilters = { category: null, price: { min: 0, max: 1000 } };
//   const handleToggle = () => console.log("Filter Modal Opened");

//   return (
//     <AllProducts 
//       filters={dummyFilters} 
//       toggleFilterVisibility={handleToggle} 
//     />
//   );
// }

// export default AppNavigator;

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/home/home';
import ProductDetails from '../screens/product-details/product-details';
import CartScreen from '../screens/cart-listing/cart-listing';
import ProductListing from '../screens/product-listing/product-listing';
import DashboardScreen from '../DashboardScreen/DashboardScreen';


const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      {/* Name ko 'ProductDetails' hi rakhein aur component ko connect karein */}
      <Stack.Screen name="ProductDetails" component={ProductDetails} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="ProductList" component={ProductListing} />
      <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
};

export default AppNavigator;