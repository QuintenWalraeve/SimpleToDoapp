import {
  StyleSheet,
  View,
  Alert,
  Touchable,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { FlatList } from "react-native";
import Header from "./src/components/Header";
import AddTask from "./src/components/AddTask";
import Task from "./src/components/Task";
import { useState } from "react";
import uuid from "react-native-uuid";

type TodoEntity = {
  key: string;
  description: string;
};

export default function App() {
  const [todos, setTodos] = useState<TodoEntity[]>([
    { key: uuid.v4().toString(), description: "Learn React Native" },
    { key: uuid.v4().toString(), description: "Build a Todo App" },
    { key: uuid.v4().toString(), description: "Have fun!" },
  ]);

  const addHandler = (todoText: string) => {
    if (todoText.length > 3) {
      setTodos((prevTodos) => [
        { key: uuid.v4().toString(), description: todoText },
        ...prevTodos,
      ]);
    } else {
      Alert.alert("Alert", "Todo text must be at least 4 characters long.", [
        { text: "OK", onPress: () => console.log("OK Pressed") },
      ]);
    }
  };

  const deleteHandler = (keyToDelete: string) => {
    setTodos((prevTodos) => {
      return prevTodos.filter((task) => task.key !== keyToDelete);
    });
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <TouchableWithoutFeedback
          onPress={() => {
            Keyboard.dismiss();
            console.log("Keyboard dismissed");
          }}
        >
          <View style={styles.screen}>
            <Header text="My Todo List" />
            <View style={styles.content}>
              <AddTask applyHandler={addHandler} />
              <View style={styles.listContainer}>
                <FlatList
                  data={todos}
                  keyExtractor={(item) => item.key}
                  renderItem={({ item }) => (
                    <Task
                      text={item.description}
                      pressCallback={() => deleteHandler(item.key)}
                    />
                  )}
                />
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  screen: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  listContainer: {
    flex: 1,
    marginTop: 12,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
});
