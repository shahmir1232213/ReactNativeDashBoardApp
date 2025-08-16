import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'

const ProfileScreen = ({navigation}) => {
  return (
    <View>
      <Text>ProfileScreen</Text>
      <Button title="Go to Last Screen" onPress={() => {
        navigation.navigate("Last Screen", { msgFrom: "A navigating prop to lastScreen" })
      }} />  
    </View>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({})