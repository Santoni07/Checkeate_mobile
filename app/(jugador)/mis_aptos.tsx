import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { BASE_URL } from "../../src/api/config";

import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getMisRegistros } from "../../src/services/registroService";

export default function MisAptos() {
  const [registros, setRegistros] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);

  useEffect(() => {
    const loadRegistros = async () => {
      try {
        const data = await getMisRegistros();
        setRegistros(data.registros || []);
      } catch (error) {
        console.log("Error cargando registros:", error);
      } finally {
        setLoading(false);
      }
    };

    loadRegistros();
  }, []);

  // 🔵 DESCARGAR (Share Sheet)
  const descargarPDF = async (registroId: number) => {
    try {
      setProcessingId(registroId);

      const token = await AsyncStorage.getItem("accessToken");
      if (!token) {
        Alert.alert("Error", "No autenticado");
        return;
      }

      const url = `${BASE_URL}/medico/ficha_medica/${registroId}/?descargar_pdf=true`;
      const fileUri = FileSystem.documentDirectory + `ficha_${registroId}.pdf`;

      const downloadResult = await FileSystem.downloadAsync(url, fileUri, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (downloadResult.status !== 200) {
        Alert.alert("Error", "No se pudo descargar el PDF");
        return;
      }

      await Sharing.shareAsync(downloadResult.uri);
    } catch (error) {
      console.log("ERROR PDF:", error);
      Alert.alert("Error", "No se pudo descargar el PDF");
    } finally {
      setProcessingId(null);
    }
  };

  // 🟢 VER DIRECTO (visor del sistema)
  const verPDF = async (registroId: number) => {
    try {
      const token = await AsyncStorage.getItem("accessToken");

      if (!token) {
        alert("No autenticado");
        return;
      }

      const url = `${BASE_URL}/medico/ficha_medica/${registroId}/?descargar_pdf=true`;

      const fileUri = FileSystem.documentDirectory + `ficha_${registroId}.pdf`;

      const downloadResult = await FileSystem.downloadAsync(url, fileUri, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (downloadResult.status !== 200) {
        alert("Error descargando PDF");
        return;
      }

      // 🔥 ESTA LINEA SOLUCIONA EL ERROR
      await Sharing.shareAsync(downloadResult.uri, {
        mimeType: "application/pdf",
        dialogTitle: "Abrir ficha médica",
        UTI: "com.adobe.pdf",
      });
    } catch (error) {
      console.log("ERROR VER PDF:", error);
      alert("No se pudo abrir el PDF");
    }
  };
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#1565c0" />
      </View>
    );
  }

  return (
    <LinearGradient
      colors={["#E3F2FD", "#BBDEFB", "#90CAF9"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>📄 Mis Aptos</Text>

        {registros.length === 0 && (
          <Text style={styles.empty}>No tenés registros médicos aún.</Text>
        )}

        {registros.map((item) => {
          const antecedentesOk = item.antecedentes_ok;
          const aprobado = item.estado === "APROBADA";

          return (
            <View key={item.id} style={styles.card}>
              {/* HEADER */}
              <View style={styles.cardHeader}>
                <Text style={styles.torneo}>{item.torneo}</Text>

                <View
                  style={[
                    styles.estadoBadge,
                    aprobado ? styles.badgeOk : styles.badgeProceso,
                  ]}
                >
                  <Text style={styles.badgeText}>
                    {aprobado ? "APROBADO" : "EN PROCESO"}
                  </Text>
                </View>
              </View>

              {/* INFO */}
              <Text style={styles.info}>
                Categoría: <Text style={styles.bold}>{item.categoria}</Text>
              </Text>

              <Text style={styles.info}>
                Equipo: <Text style={styles.bold}>{item.equipo}</Text>
              </Text>

              {/* ANTECEDENTES */}
              <View style={styles.row}>
                <Text style={styles.label}>Antecedentes</Text>

                <Text
                  style={[
                    styles.chip,
                    antecedentesOk ? styles.chipOk : styles.chipNo,
                  ]}
                >
                  {antecedentesOk ? "OK" : "INCOMPLETO"}
                </Text>
              </View>

              {/* BOTONES */}
              {aprobado && (
                <View style={styles.buttonsRow}>
                  <TouchableOpacity
                    style={styles.viewButton}
                    onPress={() => verPDF(item.id)}
                    disabled={processingId === item.id}
                  >
                    {processingId === item.id ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text style={styles.buttonText}>Ver</Text>
                    )}
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.downloadButton}
                    onPress={() => descargarPDF(item.id)}
                    disabled={processingId === item.id}
                  >
                    {processingId === item.id ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text style={styles.buttonText}>Descargar</Text>
                    )}
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scroll: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0D47A1",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,
    elevation: 6,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  torneo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1565C0",
  },

  estadoBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  badgeOk: {
    backgroundColor: "#C8E6C9",
  },

  badgeProceso: {
    backgroundColor: "#FFE0B2",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "bold",
  },

  info: {
    marginTop: 5,
    color: "#555",
  },

  bold: {
    fontWeight: "bold",
    color: "#000",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },

  label: {
    fontWeight: "600",
  },

  chip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    fontWeight: "bold",
    fontSize: 12,
  },

  chipOk: {
    backgroundColor: "#E8F5E9",
    color: "#2E7D32",
  },

  chipNo: {
    backgroundColor: "#FFEBEE",
    color: "#C62828",
  },

  buttonsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 18,
  },

  viewButton: {
    flex: 1,
    backgroundColor: "#1565C0",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  downloadButton: {
    flex: 1,
    backgroundColor: "#2E7D32",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },

  empty: {
    color: "#555",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
