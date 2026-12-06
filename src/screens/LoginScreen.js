import { useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  View,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleLogin() {
    try {
      await login(email.trim(), senha);
    } catch (e) {
      Alert.alert("Erro", e.message);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>Bem-vindo</Text>
          <Text style={styles.subtitle}>
            Entre na sua conta para continuar
          </Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#7B8498"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#7B8498"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />

          <Pressable
            style={styles.primaryButton}
            onPress={handleLogin}
          >
            <Text style={styles.primaryButtonText}>
              Entrar
            </Text>
          </Pressable>

          <Pressable
            style={styles.secondaryButton}
            onPress={() => navigation.navigate("Cadastro")}
          >
            <Text style={styles.secondaryButtonText}>
              Criar conta
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 50,
  },

  header: {
    alignItems: "center",
    marginBottom: 65,
  },

  title: {
    fontSize: 38,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 17,
    color: "#596579",
    textAlign: "center",
  },

  form: {
    gap: 20,
  },

  input: {
    height: 64,
    borderWidth: 1.5,
    borderColor: "#C8CED9",
    borderRadius: 17,
    paddingHorizontal: 20,
    fontSize: 16,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },

  primaryButton: {
    height: 64,
    backgroundColor: "#0866F5",
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 7,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
  },

  secondaryButton: {
    height: 64,
    borderWidth: 2,
    borderColor: "#0866F5",
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },

  secondaryButtonText: {
    color: "#0866F5",
    fontSize: 18,
    fontWeight: "700",
  },
});