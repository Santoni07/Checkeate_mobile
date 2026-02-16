import React from "react";
import { StyleSheet, Text, View } from "react-native";

const MenuPaciente = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menú Paciente</Text>
      <Text>Bienvenido a Checkeate 🏥</Text>
    </View>
  );
};

export default MenuPaciente;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
