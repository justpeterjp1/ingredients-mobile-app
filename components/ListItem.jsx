import React from 'react';
import {View, StyleSheet, Text, TouchableOpacity, } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const ListItem = ({item, deleteItem}) => {

    return (
        <TouchableOpacity style={styles.listItem}>
           <View style={styles.listItemView}>
            <Text style={styles.listItemText}>{item.text}</Text>
            <FontAwesome
            onPress={() => deleteItem(item.id)}
             name='remove' 
             color='firebrick'size={20} />
           </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    listItem: {
        padding: 15,
        backgroundColor: "#f8f8f8",
        borderBottomWidth: 1,
        borderColor: "#eee"
    },
    listItemView: {
        flexDirection: 'row',
        justifyContent: 'space-between', 
        alignItems: 'center'
    },
    listItemText: {
        fontSize: 18
    }
})

export default ListItem;