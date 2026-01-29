import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Todo } from "../types/Todo";

interface RowProps {
    item: Todo,
    deleteTodo: (id: number) => Promise<void>,
    toggleTodo: (id: number) => void
}

export default function List({item, deleteTodo, toggleTodo}: RowProps){
    

    return (
    <View style={styles.row}>
      <TouchableOpacity onPress={() => toggleTodo(item.id)}>
        <Text style={[styles.text, item.complete && styles.doneText]}>{item.text}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => deleteTodo(item.id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    row: {
      flexDirection: "row",
      margin: 8,
      justifyContent: "space-between"
    },
    text: {
      textDecorationLine: "none"
    }, 
    doneText: {
      textDecorationLine: "line-through"
    },
    button:{
      backgroundColor: "red",
      borderRadius: 2
    },
    deleteText:{
      color: "white",
      padding: 4
    }
})