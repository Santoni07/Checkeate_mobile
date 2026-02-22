import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Role = {
  codigo: string;
  label: string;
  profile_id: number;
  home: string;
};

export default function SelectRole() {
  const router = useRouter();
  const [roles, setRoles] = useState<Role[]>([]);

  useEffect(() => {
    const loadRoles = async () => {
      const storedRoles = await AsyncStorage.getItem("availableRoles");

      if (storedRoles) {
        setRoles(JSON.parse(storedRoles));
      }
    };

    loadRoles();
  }, []);

  const handleSelectRole = async (role: Role) => {
    try {
      await AsyncStorage.setItem("activeProfileId", role.profile_id.toString());
      await AsyncStorage.setItem("activeRole", role.codigo);

      if (role.codigo === "jugador") {
        router.replace("/menu_jugador");
      } else if (role.codigo === "paciente") {
        router.replace("/menu_paciente");
      } else {
        Alert.alert("Rol no soportado aún");
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo guardar el rol activo");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seleccioná tu perfil</Text>

      {roles.map((role) => (
        <TouchableOpacity
          key={role.profile_id}
          style={styles.button}
          onPress={() => handleSelectRole(role)}
        >
          <Text style={styles.buttonText}>{role.label}</Text>
        </TouchableOpacity>
      ))}

      {roles.length === 0 && (
        <Text style={styles.noRoles}>No se encontraron roles asociados</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#1565c0",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  noRoles: {
    textAlign: "center",
    marginTop: 20,
    color: "gray",
  },
});
