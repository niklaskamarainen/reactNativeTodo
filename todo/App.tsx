import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, TextInput, View, FlatList, Button, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Row from './components/Row'
import { Todo } from './types/Todo';
import AsyncStorage from '@react-native-async-storage/async-storage';



export default function App() {
  const [newTask, setNewTask] = useState<string>('')
  const [todos, setTodos] = useState<Todo[]>([])
  const [savedMessage, setSavedMessage] = useState('')

  useEffect(() => {
    loadTodos()
  }, [])
  
  const loadTodos = async() => {
    try {
      const json = await AsyncStorage.getItem('todos')
      if(json){
        setTodos(JSON.parse(json))
      }
    } catch (error) {
      console.log('Loading failed', error)
    }
  }

  const saveTodos = async() => {
    try {
      await AsyncStorage.setItem('todos', JSON.stringify(todos))
      setSavedMessage('Saved')

      setTimeout(() => {
        setSavedMessage('')
      }, 2000)
    } catch (error) {
      console.log('Saving failed', error)
    }
  }

  const addTodo = async() => {
    if(!newTask.trim()) return

    const newTodo: Todo = {
      id: todos.length + 1,
      text: newTask,
      complete: false
    }

    const updatedTodos = [...todos, newTodo]
    setTodos(updatedTodos)
    setNewTask('')
  }

  const deleteTodo = async(id: number) => {
    const updatedTodos = todos.filter(t => t.id !== id)
    setTodos(updatedTodos)
  }

  const toggleTodo = async(id: number) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? {...todo, complete: !todo.complete} : todo
    )

    setTodos(updatedTodos)
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.addTask}>
        <TextInput 
          placeholder = "Add new task"
          value = {newTask}
          onChangeText = {setNewTask}
          onSubmitEditing={addTodo}
        />
        <Button title='Save' onPress={saveTodos}/>
      </View>

      {savedMessage !== '' && (
        <Text>{savedMessage}</Text>
      )}

      <FlatList
        data = {todos}
        keyExtractor = {(item) => item.id.toString()}
        renderItem={({item}) => <Row item={item} deleteTodo={deleteTodo} toggleTodo={toggleTodo}/>}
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
