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
import { getPacienteHome } from "../src/services/pacienteService";

export default function MenuPaciente() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getPacienteHome();

        setNombre(`${data.perfil.nombre} ${data.perfil.apellido}`);
        setDni(data.perfil.dni);
      } catch (error) {
        console.log("Error cargando paciente:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.loader}>
        <ActivityIndicator size="large" color="#2E7D32" />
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
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.welcome}>Bienvenido</Text>
          <Text style={styles.name}>{nombre}</Text>
          <Text style={styles.dni}>DNI: {dni}</Text>
        </View>

        {/* OPCIONES */}
        <View style={styles.optionsContainer}>
          {renderCard("📄", "Mis Aptos", "/mis_aptos_actividad")}
          {renderCard("📚", "Estudios", "/estudios_generales")}
          {/* {renderCard("🩺", "Datos Médicos")}
          {renderCard("📚", "Estudios")}
          {renderCard("🏋️‍♂️", "Inscripción a Actividades", "/paciente/inscripciones")}
          {renderCard("🏃", "Mis Actividades", "/paciente/mis_actividades")}
          {renderCard("👤", "Datos Personales", "/paciente/datos_personales")}
          
          
          {renderCard("👨‍⚕️", "Médicos")} */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 30,
  },
  welcome: {
    fontSize: 32,
    color: "#1B5E20",
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1B5E20",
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
    color: "#2E7D32",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E8F5E9",
  },
});
