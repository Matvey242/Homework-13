import { StyleSheet, Text, View, TouchableOpacity, ScrollView, TextInput } from 'react-native'
import useTasks from './store'
import { useState} from 'react'

export default function App() {
   const [text, setText] = useState('')
   const addTask = useTasks(state => state.addTask)
   const [editIndex, setEditIndex] = useState<number | null>(null)
   const [editText, setEditText] = useState('')
   const setDone = useTasks(state => state.setDone)
   const updateTask = useTasks(state => state.updateTask)
   const Delete = useTasks(state => state.Delete)
   const arr = useTasks(state => state.arr)

    return (
    <View style={styles.container}>
        <Text style={styles.text}>ToDo List</Text>
        <ScrollView style={styles.scroll}>
            {arr.map((item, index) => (
                <View key={index} style={styles.li}><Text style={styles.done} onPress={() => setDone(index)}>{item.done ? '✔' : ''}</Text>{editIndex == index ? (
                <TextInput value={editText} onChangeText={setEditText} autoFocus style={styles.editInput} onBlur={() => { updateTask(index, editText), setEditIndex(null) }} onSubmitEditing={() => { updateTask(index, editText), setEditIndex(null) }} />
    ) : (
      <Text style={styles.liText} onPress={() => { setEditIndex(index), setEditText(item.text) }}>{item.text}</Text>)}
      <Text onPress={() => Delete(index)} style={styles.delete}>X</Text></View>
            ))}
        </ScrollView>
        <View style={styles.block}>
            <TextInput value={text} onChangeText={setText} style={styles.input} defaultValue='Введите задачу...'></TextInput>
            <TouchableOpacity onPress={() => addTask(text)} style={styles.touch}><View style={styles.btn}><Text style={styles.plus}>+</Text></View></TouchableOpacity>
        </View>
    </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    gap: 15,
    backgroundColor: 'gray'
  },
  text: {
    fontSize: 35,
    color: 'white',
    fontWeight: 'bold'
  },
  scroll: {
    width: '90%',
    maxHeight: '70%',
    
  },
  block: {
    width: '85%',
    height: 75,
    backgroundColor: 'black',
    borderRadius: 10,
    flexDirection: 'row'
  },
  input: {
    height: '100%',
    width: '83%',
    color: 'white',
    padding: 20
  },
  touch: {
    width: '15%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  btn: {
    width: '90%',
    height: '70%',
    borderRadius: '50%',
    borderWidth: 3,
    borderColor: 'white',
    alignItems: 'center',
    justifyContent: 'center'
  },
  li: {
    width: '100%',
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    backgroundColor: 'black',
    borderRadius: 10,
    marginBottom: 10
  },
  liText: {
    width: '65%',
    height: '100%',
    fontSize: 24,
    color: 'white',
    textAlign: 'center',
    textAlignVertical: 'center'
  },
  done: {
    width: '15%',
    height: '80%',
    fontSize: 32,
    borderWidth: 3,
    borderColor: 'white',
    color: 'white',
    textAlign: 'center',
    backgroundColor: 'rgb(70, 74, 76)'
  },
  delete: {
    width: '15%',
    height: '80%',
    fontSize: 32,
    borderWidth: 3,
    borderColor: 'white',
    color: 'white',
    textAlign: 'center',
    backgroundColor: 'rgb(70, 74, 76)'
  },
  editInput: {
    width: '65%',
    height: '100%',
    fontSize: 24,
    color: 'white',
    textAlign: 'center'
  },
  plus: {
    color: 'white',
    fontSize: 28
  }
});
