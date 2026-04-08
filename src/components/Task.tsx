import { Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
type TaskProperties = {
  text: string;
  pressCallback: () => void;
};

const Task = ({ text, pressCallback }: TaskProperties) => {
  return (
    <Pressable
      onPressOut={pressCallback}
      style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
    >
      <View style={styles.task}>
        <Ionicons name="trash-bin" size={24} color="white" />
        <Text style={styles.taskText}>{text}</Text>
      </View>
    </Pressable>
  );
};

export default Task;

const styles = StyleSheet.create({
  task: {
    padding: 15,
    alignItems: "center",
    margin: 10,
    borderWidth: 1,
    borderColor: "black",
    borderStyle: "dashed",
    borderRadius: 10,
    backgroundColor: "navy",
  },
  taskText: {
    color: "white",
  },
});
