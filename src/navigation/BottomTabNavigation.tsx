import { StyleSheet, Text, View } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen'
import ProfileScreen from '../screens/ProfileScreen'
import PageScreen from '../screens/PageScreen';
import React from 'react'
import ChatIcon from 'react-native-vector-icons/Entypo';
import HomeIcon from 'react-native-vector-icons/Entypo';
import LastIcon from 'react-native-vector-icons/Entypo';
//new-message

const Tab = createBottomTabNavigator();

const BottomTabNavigation = () => {
  return (
     <Tab.Navigator
        screenOptions = {{
          tabBarActiveTintColor:"#007cff",
          tabBarInactiveTintColor:"#90918d",
          //tabBarActiveBackgroundColor: 'black',
          tabBarInactiveBackgroundColor: 'white',
          
        }}
      >
      <Tab.Screen name="Home" 
          options={{
            tabBarIcon:({color})=>(
              <HomeIcon name="home" size={30} color={color}/>
            )
          }}
          component={HomeScreen} />
      <Tab.Screen name="Messages" 
          options={{
            tabBarIcon:({color})=>(
              <ChatIcon name="message" size={30} color={color}/>
            ),
            tabBarBadge:3
          }}
          component={ProfileScreen}
          />
      <Tab.Screen name="Last Screen" component={PageScreen} 
        options={{
          tabBarIcon:({color})=>(
            <LastIcon name='new-message' size={30} color={color} />
          )
        }}
      />
    </Tab.Navigator>
  )
}

export default BottomTabNavigation

const styles = StyleSheet.create({})