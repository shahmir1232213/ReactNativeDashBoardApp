import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MyStack from './src/navigation/MyStack';
import BottomTabNavigation from './src/navigation/BottomTabNavigation';

const AppNavigator = () => {
  return (
    <NavigationContainer>
      {/* <MyStack /> */}
      <BottomTabNavigation/>
    </NavigationContainer>
  );
};

export default AppNavigator;
