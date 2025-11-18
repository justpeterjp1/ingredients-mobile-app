import { View, StyleSheet, FlatList, Alert } from 'react-native';
import {useState} from 'react';
import { v4 as uuidv4 } from 'uuid';

import Header from '@/components/Header';
import ListItem from '@/components/ListItem';
import AddItem from '@/components/AddItem';
// This is the main component that renders the screen content
export default function Home() {
     const id = uuidv4();
      const [text, setText] = useState('');
      const [items, setItems] = useState([
          {id: uuidv4(), text: "Milk"},
          {id: uuidv4(), text: "Eggs"},
          {id: uuidv4(), text: "Bread"},
          {id: uuidv4(), text: "Juice"},
          {id: uuidv4(), text: "Potato Chips"}
      ]);

      const deleteItem = (id) => {
        setItems(prevItems => {
          return prevItems.filter(item => item.id !== id);
        });
      }
      const addItem = (text) => {
        const exists = items.some(
          item => item.text.toLowerCase() === text.trim().toLowerCase()
        );
        if(!text.trim()) {
          Alert.alert('Error', 'Please enter an item', {text: 'Ok'})
        } else if(exists) {
          Alert.alert("Error", 'Item already exists');
        }
         else {
          setItems(prevItems => {
            return [{id: uuidv4(), text}, ...prevItems]
          });
        }
        setText('');
      }
     
  return (
   
    <View style={styles.container}>
      <Header title="Shopping List" />
      <AddItem addItem={addItem} text={text} setText={setText} />
      <FlatList 
      data={items} 
      renderItem={({item}) => (<ListItem item={item}
       deleteItem={deleteItem}
      /> )} 
      keyExtractor={(item) => item.id}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#f5f5f5', 
    paddingTop: 50,
  },
  
});