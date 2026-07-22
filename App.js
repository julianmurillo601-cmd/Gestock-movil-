import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from "react-native";

export default function App() {
  return (
    <View style={styles.container}>

      <Image
        source={require("./assets/logo.jpeg")}
        style={styles.logo}
      />

      <Text style={styles.titulo}>GeStock</Text>

      <Text style={styles.subtitulo}>
        Sistema Inteligente de Gestión de Inventarios
      </Text>

      <View style={styles.card}>
        <Text style={styles.encabezado}>¿Qué hace GeStock?</Text>

        <Text style={styles.texto}>
          GeStock es una aplicación diseñada para administrar inventarios de
          forma eficiente. Permite registrar productos, controlar entradas y
          salidas de mercancía, consultar existencias en tiempo real y generar
          reportes para mejorar la toma de decisiones dentro de una empresa.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.encabezado}>Estado del Proyecto</Text>

        <Text>Diseño de interfaz</Text>
        <Text>Estructura inicial</Text>
        <Text>Desarrollo en React Native</Text>
        <Text>Conexión con base de datos</Text>
        <Text>Sistema de autenticación</Text>
        <Text>Módulo de reportes</Text>

        <Text style={styles.progreso}>Progreso General: 60%</Text>
      </View>

      <TouchableOpacity style={styles.boton}>
        <Text style={styles.textoBoton}>Iniciar Aplicación</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F9",
    justifyContent: "center",
    padding: 20,
  },

  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 20,
  },

  titulo: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#1565C0",
    textAlign: "center",
  },

  subtitulo: {
    fontSize: 18,
    color: "#555",
    textAlign: "center",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 4,
  },

  encabezado: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 10,
  },

  texto: {
    fontSize: 15,
    lineHeight: 22,
    color: "#444",
  },

  progreso: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: "bold",
    color: "green",
  },

  boton: {
    backgroundColor: "#1565C0",
    padding: 15,
    borderRadius: 10,
  },

  textoBoton: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
});