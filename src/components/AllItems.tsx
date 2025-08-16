import { StyleSheet, Text, View,FlatList } from 'react-native'
import React,{FC} from 'react'
import type{Data} from '../screens/HomeScreen'

interface prop{
  data:Data[]
}

const AllItems:React.FC<prop> = ({data}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Items</Text>
        <Text style={styles.heading}>Quantity</Text>
      </View>
      <FlatList
        data={data}
        renderItem={({item,index})=>(
            <View style={[styles.answers, {backgroundColor:index % 2 === 0 ? '#f8c3c3ff' : '#cafdcdff'}]}>
                <Text style={styles.item}>{item.item}</Text>
                <Text style={styles.item}>{item.quantity}</Text>
            </View>
        )}
      />
    </View>
  )
}

export default AllItems

const styles = StyleSheet.create({
    container:{
        flex:1,
       // borderColor:'red',
      //  borderWidth:2,
    },
    item:{
        fontWeight:'semibold'
    },
    answers:{
        height:30,
        paddingLeft:13,
        paddingRight:13,
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems: 'center',
       // borderWidth:2,
       // borderColor:'pink',
        marginBottom:6,
        borderRadius:4
    },
    header:{
        height:"6%",
        paddingLeft:13,
        paddingRight:13,
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems: 'center',      
        //borderWidth:2,
        //borderColor:'blue'
    },
    heading:{
        fontSize:15,      
        fontWeight:'bold'
    }
})