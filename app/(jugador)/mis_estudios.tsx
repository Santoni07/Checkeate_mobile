import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system/legacy";
import { LinearGradient } from "expo-linear-gradient";
import * as Sharing from "expo-sharing";
import React, { useEffect, useMemo, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import {
    getEstudioRegistroPdfUrl,
    getMisEstudiosRegistro,
} from "@/src/services/registroService";

export default function MisEstudios() {
  const [estudios, setEstudios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);

  useEffect(() => {
    const loadEstudios = async () => {
      try {
        const data = await getMisEstudiosRegistro();
        setEstudios(data.estudios || []);
      } catch (error) {
        console.log("Error cargando estudios:", error);
      } finally {
        setLoading(false);
      }
    };

    loadEstudios();
  }, []);

  // 🔥 AGRUPAR POR AÑO
  const estudiosPorAnio = useMemo(() => {
    const grouped: Record<string, any[]> = {};

    estudios.forEach((item) => {
      const year = item.fecha_creacion?.slice(0, 4) || "Sin fecha";

      if (!grouped[year]) {
        grouped[year] = [];
      }

      grouped[year].push(item);
    });

    return Object.entries(grouped).sort((a, b) => Number(b[0]) - Number(a[0]));
  }, [estudios]);

  const isVencido = (fecha: string) => {
    if (!fecha) return false;
    return new Date(fecha) < new Date();
  };

  const descargarEstudio = async (item: any) => {
    try {
      setProcessingId(item.idestudio);

      const token = await AsyncStorage.getItem("accessToken");
      if (!token) {
        Alert.alert("Error", "No autenticado");
        return;
      }

      const url = getEstudioRegistroPdfUrl(item.idestudio);
      const extension = item.filename?.split(".").pop() || "pdf";

      const fileUri =
        FileSystem.documentDirectory + `estudio_${item.idestudio}.${extension}`;

      const downloadResult = await FileSystem.downloadAsync(url, fileUri, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (downloadResult.status === 200) {
        await Sharing.shareAsync(downloadResult.uri);
      } else {
        Alert.alert("Error", "No se pudo descargar el estudio");
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo descargar el estudio");
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#1565C0" />
      </View>
    );
  }

  return (
    <LinearGradient
      colors={["#E3F2FD", "#BBDEFB", "#90CAF9"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>📚 Mis Estudios</Text>

        {estudiosPorAnio.map(([year, items]) => (
          <View key={year}>
            <Text style={styles.yearTitle}>📅 {year}</Text>

            {items.map((item) => {
              const vencido = isVencido(item.fecha_caducidad);

              return (
                <View key={item.idestudio} style={styles.card}>
                  <Text style={styles.tipo}>{item.tipo_estudio}</Text>

                  <Text style={styles.info}>
                    Vencimiento:{" "}
                    <Text
                      style={[
                        styles.bold,
                        vencido ? styles.vencido : styles.vigente,
                      ]}
                    >
                      {item.fecha_caducidad}
                    </Text>
                  </Text>

                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => descargarEstudio(item)}
                    disabled={processingId === item.idestudio}
                  >
                    {processingId === item.idestudio ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text style={styles.buttonText}>Ver / Descargar</Text>
                    )}
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        ))}

        {estudios.length === 0 && (
          <Text style={styles.empty}>No tenés estudios cargados.</Text>
        )}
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
    fontSize: 26,
    fontWeight: "bold",
    color: "#0D47A1",
    marginBottom: 20,
  },

  yearTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "#0D47A1",
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 4,
  },

  tipo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1565C0",
  },

  info: {
    marginTop: 4,
    color: "#555",
  },

  bold: { fontWeight: "bold" },

  vigente: { color: "#2E7D32" },

  vencido: { color: "#C62828" },

  button: {
    marginTop: 12,
    backgroundColor: "#1565C0",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },

  empty: {
    marginTop: 20,
    color: "#555",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
