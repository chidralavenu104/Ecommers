
// export default App;
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
// Apna path check karein
import AppNavigator from './src/navigation/AppNavigator';
import { Context } from './src/screens/context/Context';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    /* Poori App ko Context se wrap kiya taaki Cart data har jagah mile */
    <SafeAreaView style={{ flex: 1 }}>
      <Context>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </Context>
    </SafeAreaView>
  );
}