import React from "react";
import { StyleSheet, Text, View } from "react-native";

const MenuJugador = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menú Jugador</Text>
      <Text>Bienvenido a Checkeate ⚽</Text>
    </View>
  );
};

export default MenuJugador;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eef6ff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
