import { View, StyleSheet, FlatList } from 'react-native';
import {useState} from 'react';

import Header from '@/components/Header';
import ListItem from '@/components/ListItem';
import AddItem from '@/components/AddItem';
// This is the main component that renders the screen content.
export default function Home() {
  
      const [items, setItems] = useState([
          {id: 1, text: "Milk"},
          {id: 2, text: "Eggs"},
          {id: 3, text: "Bread"},
          {id: 4, text: "Juice"},
          {id: 5, text: "Potato Chips"}
      ]);

      const deleteItem = (id) => {
        setItems(prevItems => {
          return prevItems.filter(item => item.id !== id);
        });
      }
     
  return (
   
    <View style={styles.container}>
      <Header title="Shopping List" />
      <AddItem />
      <FlatList 
      data={items} 
      renderItem={({item}) => (<ListItem item={item}
       deleteItem={deleteItem}
      /> )} 
      keyExtractor={(item) => item.id.toString()}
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