import { StyleSheet, Text, View,TextInput, Pressable,Modal } from 'react-native'
import React,{useEffect, useState} from 'react'
import {dummyData} from '../screens/HomeScreen'

interface formInput {
  item:string | null;
}

const Create = () => {
  
  const [form,setForm] = useState<formInput>({
    item:'',
  }) 

  const [modalVisible, setModalVisible] = useState<boolean>(false)

  useEffect(()=>{
    console.log('form: ',form)
  },[form])
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Delete Item</Text>
      <TextInput 
        placeholder='Enter item name'
        placeholderTextColor='gray'
        style={styles.input}
        value={form.item}
        onChangeText={(text) => setForm(prev => ({ ...prev, item: text }))}
      />
      <Pressable
        style={styles.addButton}
        onPress={()=>{
          const index = dummyData.findIndex(item => item.item === form.item );
            if (index !== -1) {
                dummyData.splice(index, 1);
            }
          setModalVisible(true)
          setTimeout(() => setModalVisible(false), 1500);
          setForm({
            item:'',
          })
        }} 
      >
        <Text style={styles.buttonText}>Delete product</Text>
      </Pressable>
       <Modal
        transparent={true}
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>❌ Product Deleted !</Text>
          </View>
        </View>
      </Modal>
    </View>
  )
}

export default Create

const styles = StyleSheet.create({
  container:{
    flex:1,
    //borderColor:'red',
   // borderWidth:2,
    padding:10,   
  },
  heading:{
    fontSize:25,
    fontWeight:'bold',
    color:'darkgreen',
    marginLeft:10
  },
  input:{
    marginTop:12,
    borderWidth:1,
    borderRadius:20,
    borderColor:'darkgreen',
    paddingHorizontal: 20, 
    paddingVertical: 10,
    color:'black'
  },
  addButton:{
    borderColor:'red',
    borderWidth:2,
    padding:8,
    borderRadius:20,
    textAlign:'center',
    alignItems: 'center',      // centers text horizontally
    justifyContent: 'center',
    padding:7,
    textAlign:'center',
    marginTop:30,
    backgroundColor:'#bc544b'
  },
  buttonText:{
    color:'white',
    fontWeight:'bold',
    fontSize:15
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)'
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center'
  },
  modalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green'
  }
})