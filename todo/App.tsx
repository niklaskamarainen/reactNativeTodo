import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, TextInput, View, FlatList, Button, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Row from './components/Row'
import { useTodos } from './hooks/useTodos'



export default function App() {
  const [newTask, setNewTask] = useState<string>('')
  const { todos, addTodo, deleteTodo, toggleTodo } = useTodos()

  const handleAdd = () => {
    addTodo(newTask)
    setNewTask('')
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.addTask}>
        <TextInput 
          placeholder = "Add new task"
          value = {newTask}
          onChangeText = {setNewTask}
          onSubmitEditing={handleAdd}
        />
        <Button title='Add' onPress={handleAdd}/>
      </View>

      <FlatList
        data = {todos}
        keyExtractor = {(item) => item.id.toString()}
        renderItem={({item}) => (<Row item={item} deleteTodo={deleteTodo} toggleTodo={toggleTodo}/>)}
        style={styles.list}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  list:{
    backgroundColor: "#f0f0f0",
    width: "100%"
  },
  addTask: {
    flexDirection: "row"
  }
});
