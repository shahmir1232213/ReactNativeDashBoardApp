import { StyleSheet, Text,View,Button, Pressable } from 'react-native'
import React,{useState} from 'react'
import AllItems from '../components/AllItems'
import Create from '../components/Create'
import Delete from '../components/Delete'

interface Data {
    item:string;
    quantity:number
}

export const dummyData: Data[] = [
  { item: 'Apples', quantity: 120 },
  { item: 'Bananas', quantity: 200 },
  { item: 'Oranges', quantity: 150 },
  { item: 'Grapes', quantity: 95 },
  { item: 'Mangoes', quantity: 40 },
  { item: 'Pineapples', quantity: 30 },
  { item: 'Peaches', quantity: 55 },
  { item: 'Strawberries', quantity: 75 },
  { item: 'Blueberries', quantity: 60 },
  { item: 'Watermelons', quantity: 25 },
  { item: 'Kiwis', quantity: 80 },
  { item: 'Pears', quantity: 110 },
  { item: 'Plums', quantity: 50 },
  { item: 'Avocados', quantity: 70 },
  { item: 'Cherries', quantity: 45 },
  { item: 'Tomatoes', quantity: 130 },
  { item: 'Cucumbers', quantity: 90 },
  { item: 'Carrots', quantity: 140 },
  { item: 'Potatoes', quantity: 300 },
  { item: 'Onions ', quantity: 250 },
   { item: 'Apples', quantity: 120 },
  { item: 'Bananas', quantity: 200 },
  { item: 'Oranges', quantity: 150 },
  { item: 'Grapes', quantity: 95 },
  { item: 'Mangoes', quantity: 40 },
  { item: 'Pineapples', quantity: 30 },
  { item: 'Peaches', quantity: 55 },
  { item: 'Strawberries', quantity: 75 },
  { item: 'Blueberries', quantity: 60 },
  { item: 'Watermelons', quantity: 25 },
  { item: 'Kiwis', quantity: 80 },
  { item: 'Pears', quantity: 110 },
  { item: 'Plums', quantity: 50 },
  { item: 'Avocados', quantity: 70 },
  { item: 'Cherries', quantity: 45 },
  { item: 'Tomatoes', quantity: 130 },
  { item: 'Cucumbers', quantity: 90 },
  { item: 'Carrots', quantity: 140 },
  { item: 'Potatoes', quantity: 300 },
  { item: 'Onions', quantity: 250 },
];

const HomeScreen = () => {
  const [value,setValue] = useState(0)
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Dashboard</Text>
      <View style={styles.buttonContainer}>
        <Pressable style={styles.buttonStyle} 
          onPress={()=>{
              if(value!=0)
                setValue(0)
            }
          }>
          <Text>All Items</Text>
        </Pressable>
        <Pressable style={styles.buttonStyle}
          onPress={()=>{
              if(value!=1)
                setValue(1)
            }
          }
        >
          <Text>Low Stock</Text>
        </Pressable>
        <Pressable style={styles.buttonStyle}
          onPress={()=>{
              if(value!=2)
                setValue(2)
            }
          }        
        >
          <Text>Create</Text>
        </Pressable>
         <Pressable style={styles.buttonStyle}
          onPress={()=>{
              if(value!=3)
                setValue(3)
            }
          }        
        >
          <Text>Delete</Text>
        </Pressable>
      </View>
      {
        value === 0 ? <AllItems data={dummyData}/> :
        value === 1 ? <AllItems data={dummyData.filter((item)=>(item.quantity<=50))}/> :
        value === 2 ? <Create /> :
        <Delete/>

      }
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container:{
    backgroundColor:'white',
    flex:1,
    padding:15
  },
  buttonContainer:{
    //alignItems:'center',
    height:28,
    gap:6,
    borderColor:'red',
    //borderWidth:2,
    flexWrap:'wrap',
    justifyContent:'center',
    marginBottom:10

  },
  header:{
    fontSize:24,
    fontWeight:'bold',
    paddingBottom:12
  },
  buttonStyle:{
    width:'20%',
    borderWidth:2,
    borderColor:'green',
    alignItems: 'center',      // centers text horizontally
    justifyContent: 'center',
    padding:3,
    textAlign:'center',
    backgroundColor:"#8ffa96ff",
    borderRadius: 20,
    //color:'white'
  }
})