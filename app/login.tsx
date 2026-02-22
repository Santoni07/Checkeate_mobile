import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { loginUser } from "../src/api/auth";
import { BASE_URL } from "../src/api/config";
import { getRoles } from "../src/services/roleService";
import { saveTokens } from "../src/services/storage";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      console.log("BASE_URL:", BASE_URL);
      console.log("Intentando login con:", email);

      // 🔐 1️⃣ Login
      const data = await loginUser(email, password);
      console.log("Login response:", data);

      if (!data.access || !data.refresh) {
        throw new Error("No se recibieron tokens");
      }

      // 💾 2️⃣ Guardar tokens
      await saveTokens(data.access, data.refresh);

      // 👤 3️⃣ Obtener roles
      const rolesResponse = await getRoles();
      console.log("Roles response:", rolesResponse);

      const roles = rolesResponse.roles;

      if (!roles || roles.length === 0) {
        Alert.alert("Error", "No tenés roles asignados");
        return;
      }

      // 🎯 4️⃣ Si tiene un solo rol → entrar directo
      if (roles.length === 1) {
        const role = roles[0];

        await AsyncStorage.setItem(
          "activeProfileId",
          role.profile_id.toString(),
        );
        await AsyncStorage.setItem("activeRole", role.codigo);

        if (role.codigo === "jugador") {
          router.replace("/menu_jugador");
        } else if (role.codigo === "paciente") {
          router.replace("/menu_paciente");
        } else {
          Alert.alert("Rol no soportado");
        }

        return;
      }

      // 🎛 5️⃣ Si tiene múltiples roles → guardar y navegar a selector
      await AsyncStorage.setItem("availableRoles", JSON.stringify(roles));

      router.replace("/select_role");
    } catch (error: any) {
      console.log("LOGIN ERROR:", error);
      console.log("ERROR MESSAGE:", error?.message);
      Alert.alert("Error", error.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar sesión</Text>

      {/* EMAIL */}
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      {/* PASSWORD CON OJO */}
      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Contraseña"
          style={styles.passwordInput}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
        />

        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          style={styles.eyeButton}
        >
          <Text style={styles.eyeText}>{showPassword ? "🙈" : "👁️"}</Text>
        </TouchableOpacity>
      </View>

      {/* BOTÓN LOGIN */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Ingresando..." : "Ingresar"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 30,
    backgroundColor: "#f5faff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    color: "#0d47a1",
  },
  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 15,
  },
  passwordInput: {
    flex: 1,
    padding: 15,
  },
  eyeButton: {
    paddingHorizontal: 15,
  },
  eyeText: {
    fontSize: 18,
  },
  button: {
    backgroundColor: "#1976d2",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
