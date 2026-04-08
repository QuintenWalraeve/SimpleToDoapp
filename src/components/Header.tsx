import { StyleSheet, Text, View } from "react-native";
import React from "react";

type HeaderProperties = {
  text: string;
};

const Header = (headerProps: HeaderProperties) => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>{headerProps.text}</Text>
    </View>
  );
}

export default Header;

const styles = StyleSheet.create({
  header: {
    backgroundColor: "navy",
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
  },
});
