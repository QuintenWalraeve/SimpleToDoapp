import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type AddTaskProps = {
  applyHandler: (todoText: string) => void;
};

export default function AddTask({ applyHandler }: AddTaskProps) {
  const [text, setText] = useState("");

  const handlePress = () => {
    const trimmedText = text.trim();
    if (!trimmedText) {
      return;
    }

    applyHandler(trimmedText);
    setText("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter a new task"
        placeholderTextColor="#6b7280"
        value={text}
        onChangeText={setText}
      />
      <Pressable style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Add Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 12,
    color: "white",
    backgroundColor: "black",
  },
  button: {
    backgroundColor: "navy",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
