import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const PageScreen = ({route}) => {
    const msgFrom = route.params?.msgFrom
  return (
    <View>
      <Text>Prop from Chats: {msgFrom ? msgFrom : "Unknown"}</Text>
    </View>
  )
}

export default PageScreen

const styles = StyleSheet.create({})