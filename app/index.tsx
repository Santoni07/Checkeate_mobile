import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <LinearGradient colors={["#cfefff", "#ffffff"]} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* BOTONES PRINCIPALES */}
        <View style={styles.authContainer}>
          <TouchableOpacity
            style={styles.loginCard}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.loginTitle}>🔐 Iniciar sesión</Text>
            <Text style={styles.loginSubtitle}>
              Accedé a tus aptos y certificados
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.registerCard}>
            <Text style={styles.registerTitle}>
              📝 Registrarte por primera vez
            </Text>
            <Text style={styles.registerSubtitle}>
              Crear una cuenta en Checkeate
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>¿Ya tenés una cuenta?</Text>

          <Text style={styles.infoSubText}>
            Podés seleccionar un servicio diferente sin volver a registrarte.
          </Text>
        </View>
        {/* SERVICIOS */}

        {/* ACTIVIDAD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🏥 Apto Médico - Actividad</Text>

          <Text style={styles.cardDesc}>
            Certificado médico requerido por clubes o instituciones deportivas.
          </Text>

          <Text style={styles.examples}>
            Ejemplos: Club Poeta Lugones · Aquavel · Gimnasios
          </Text>

          <Text style={styles.warning}>
            ⚠ Elegí esta opción si el certificado lo solicita el club.
          </Text>

          <TouchableOpacity style={styles.cardButton}>
            <Text style={styles.cardButtonText}>Usar este servicio</Text>
          </TouchableOpacity>
        </View>

        {/* TORNEO */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>⚽ Torneo / Competencia</Text>

          <Text style={styles.cardDesc}>
            Certificado solicitado directamente por torneo o liga.
          </Text>

          <Text style={styles.examples}>
            Ejemplos: UCFA · CAMPA · Imperial Golden
          </Text>

          <Text style={styles.warning}>
            ⚠ Elegí esta opción solo si el torneo lo solicita.
          </Text>

          <TouchableOpacity style={styles.cardButton}>
            <Text style={styles.cardButtonText}>Usar este servicio</Text>
          </TouchableOpacity>
        </View>

        {/* CUS */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎓 Certificado Único de Salud</Text>

          <Text style={styles.cardDesc}>
            Certificado requerido por instituciones educativas.
          </Text>

          <Text style={styles.examples}>
            Nivel Inicial · Primario · Secundario
          </Text>

          <Text style={styles.warning}>
            ⚠ Elegí esta opción si lo solicita la escuela o colegio.
          </Text>

          <TouchableOpacity style={styles.cardButton}>
            <Text style={styles.cardButtonText}>Usar este servicio</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 30,
  },
  logo: {
    width: 170,
    height: 170,
    alignSelf: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0d47a1",
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 30,
  },

  secondaryButton: {
    borderWidth: 1.5,
    borderColor: "#1976d2",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#1976d2",
    fontWeight: "600",
    fontSize: 15,
  },
  buttonContainer: {
    gap: 12,
    marginBottom: 35,
  },
  primaryButton: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#0d47a1",
    fontWeight: "bold",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 14,
    marginBottom: 20,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
  },
  examples: {
    fontSize: 13,
    color: "#1976d2",
    marginBottom: 6,
  },
  warning: {
    fontSize: 12,
    color: "#d32f2f",
    marginBottom: 12,
  },
  cardButton: {
    backgroundColor: "#1976d2",
    padding: 11,
    borderRadius: 10,
    alignItems: "center",
  },
  cardButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },

  authContainer: {
    width: "100%",
    gap: 16,
    marginBottom: 40,
  },

  loginCard: {
    backgroundColor: "#1976d2",
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },

  loginTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  loginSubtitle: {
    color: "#e3f2fd",
    fontSize: 14,
    marginTop: 4,
  },

  registerCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#1976d2",
  },

  registerTitle: {
    color: "#1976d2",
    fontSize: 17,
    fontWeight: "bold",
  },

  registerSubtitle: {
    color: "#555",
    fontSize: 13,
    marginTop: 4,
  },
  infoContainer: {
    marginBottom: 30,
    alignItems: "center",
    paddingHorizontal: 20,
  },

  infoText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0d47a1",
  },

  infoSubText: {
    fontSize: 13,
    color: "#555",
    textAlign: "center",
    marginTop: 4,
  },
});
