import { View, Text, StyleSheet } from 'react-native';


// This is the main component that renders the screen content.
export default function Header({title}) {
    
  return (
   
    <View style={styles.header}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}



const styles = StyleSheet.create({
  header: {
    height: 62.5,
    padding: 15,
    backgroundColor: 'darkslateblue'
  },
  text: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: "center"
  },
});