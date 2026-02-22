import { Href, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getJugadorHome } from "../src/services/jugadorService";

export default function MenuJugador() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getJugadorHome();

        setNombre(`${data.perfil.nombre} ${data.perfil.apellido}`);
        setDni(data.perfil.dni);
      } catch (error) {
        console.log("Error cargando jugador:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.loader}>
        <ActivityIndicator size="large" color="#1565c0" />
      </SafeAreaView>
    );
  }

  // 🔥 Card con navegación integrada
  const renderCard = (icon: string, label: string, route: Href) => (
    <TouchableOpacity style={styles.card} onPress={() => router.push(route)}>
      <Text style={styles.cardIcon}>{icon}</Text>
      <Text style={styles.cardText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.welcome}>Bienvenido</Text>
          <Text style={styles.name}>{nombre}</Text>
          <Text style={styles.dni}>DNI: {dni}</Text>
        </View>

        <View style={styles.optionsContainer}>
          {renderCard("📄", "Consultar Apto", "/mis_aptos")}
          {renderCard("📚", "Estudios", "/mis_estudios")}
          {/* {renderCard("🩺", "Datos Médicos", "/datos_medicos")}
        
          {renderCard("🏆", "Inscripción", "/inscripciones")}
          {renderCard("🥇", "Mis Torneos", "/mis_torneos")}
          {renderCard("👤", "Datos Personales", "/datos_personales")}
          {renderCard("👨‍⚕️", "Médicos", "/medicos")} */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E3F2FD",
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 60, // 🔥 Baja el contenido
    paddingBottom: 40,
  },
  header: {
    marginBottom: 30,
  },
  welcome: {
    fontSize: 32,
    color: "#0d47a1",
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0d47a1",
  },
  dni: {
    fontSize: 16,
    marginTop: 5,
    color: "#555",
  },
  optionsContainer: {
    marginTop: 10,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 16,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
  },
  cardIcon: {
    fontSize: 28,
    marginRight: 15,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1565c0",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E3F2FD",
  },
});
