import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system/legacy";
import { LinearGradient } from "expo-linear-gradient";
import * as Sharing from "expo-sharing";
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

import { getAptoPdfUrl, getMisAptos } from "@/src/services/aptoFisicoService";

export default function MisAptosPaciente() {
  const [aptos, setAptos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);

  useEffect(() => {
    const loadAptos = async () => {
      try {
        const data = await getMisAptos();
        setAptos(data.aptos || []);
      } catch (error) {
        console.log("Error cargando aptos:", error);
      } finally {
        setLoading(false);
      }
    };

    loadAptos();
  }, []);

  // =========================
  // 📥 DESCARGAR PDF
  // =========================
  const descargarPDF = async (aptoId: number) => {
    try {
      setProcessingId(aptoId);

      const token = await AsyncStorage.getItem("accessToken");
      if (!token) {
        Alert.alert("Error", "No autenticado");
        return;
      }

      const url = getAptoPdfUrl(aptoId);
      const fileUri = FileSystem.documentDirectory + `apto_${aptoId}.pdf`;

      const downloadResult = await FileSystem.downloadAsync(url, fileUri, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (downloadResult.status !== 200) {
        console.log("STATUS:", downloadResult.status);
        console.log("PDF URL:", url);
        Alert.alert("Error", "No se pudo descargar el PDF");
        return;
      }

      await Sharing.shareAsync(downloadResult.uri, {
        mimeType: "application/pdf",
        dialogTitle: "Abrir Apto Físico",
        UTI: "com.adobe.pdf",
      });
    } catch (error) {
      console.log("ERROR PDF:", error);
      Alert.alert("Error", "No se pudo descargar el PDF");
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  return (
    <LinearGradient
      colors={["#E8F5E9", "#C8E6C9", "#A5D6A7"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>📄 Mis Aptos</Text>

        {aptos.length === 0 && (
          <Text style={styles.empty}>No tenés aptos registrados aún.</Text>
        )}

        {aptos.map((item) => {
          const aprobado = item.estado === "APROBADA";
          const vencido = item.estado === "VENCIDO";

          return (
            <View key={item.id} style={styles.card}>
              {/* HEADER */}
              <View style={styles.cardHeader}>
                <Text style={styles.actividad}>
                  {item.actividad || "Sin actividad"}
                </Text>

                <View
                  style={[
                    styles.estadoBadge,
                    aprobado
                      ? styles.badgeOk
                      : vencido
                        ? styles.badgeVencido
                        : styles.badgeProceso,
                  ]}
                >
                  <Text style={styles.badgeText}>{item.estado}</Text>
                </View>
              </View>

              {/* VENCIMIENTO */}
              <Text style={styles.info}>
                Vencimiento:{" "}
                <Text style={styles.bold}>
                  {item.fecha_caducidad
                    ? item.fecha_caducidad
                    : "Pendiente de aprobación"}
                </Text>
              </Text>

              {/* ANTECEDENTES */}
              <View style={styles.row}>
                <Text style={styles.label}>Antecedentes</Text>

                <Text
                  style={[
                    styles.chip,
                    item.antecedentes_ok ? styles.chipOk : styles.chipNo,
                  ]}
                >
                  {item.antecedentes_ok ? "OK" : "INCOMPLETO"}
                </Text>
              </View>

              {/* BOTÓN PDF SOLO SI APROBADO */}
              {aprobado && (
                <View style={styles.buttonsRow}>
                  <TouchableOpacity
                    style={styles.downloadButton}
                    onPress={() => descargarPDF(item.id)}
                    disabled={processingId === item.id}
                  >
                    {processingId === item.id ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text style={styles.buttonText}>Descargar PDF</Text>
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
  container: { flex: 1 },

  scroll: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1B5E20",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#fff",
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

  actividad: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
  },

  estadoBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  badgeOk: { backgroundColor: "#C8E6C9" },
  badgeProceso: { backgroundColor: "#FFE0B2" },
  badgeVencido: { backgroundColor: "#FFCDD2" },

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

  label: { fontWeight: "600" },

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
    marginTop: 18,
  },

  downloadButton: {
    backgroundColor: "#1B5E20",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },

  empty: { color: "#555" },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
