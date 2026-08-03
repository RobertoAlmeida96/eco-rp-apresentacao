import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const CHAVE_USUARIOS = "@usuarios";
const CHAVE_NOME = "@usuario_nome";

async function carregarUsuarios() {
  const bruto = await AsyncStorage.getItem(CHAVE_USUARIOS);
  if (!bruto) return [];
  try {
    const dados = JSON.parse(bruto);
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

async function salvarUsuarios(lista) {
  await AsyncStorage.setItem(CHAVE_USUARIOS, JSON.stringify(lista));
}

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nome, setNome] = useState("");
  const [endereco, setEndereco] = useState("");
  const [telefone, setTelefone] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [carregando, setCarregando] = useState(false);

  async function entrar(nomeUsuario) {
    await AsyncStorage.setItem(CHAVE_NOME, nomeUsuario);
    router.replace("/");
  }

  async function handleLogin() {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Erro", "Preencha email e senha");
      return;
    }

    setCarregando(true);
    try {
      const usuarios = await carregarUsuarios();
      const encontrado = usuarios.find(
        (u) =>
          u.email.toLowerCase() === email.trim().toLowerCase() &&
          u.password === password
      );

      if (!encontrado) {
        Alert.alert(
          "Login inválido",
          "Email ou senha incorretos. Se ainda não tem conta, cadastre-se."
        );
        return;
      }

      await entrar(encontrado.nome);
    } finally {
      setCarregando(false);
    }
  }

  async function handleSignUp() {
    if (
      !nome.trim() ||
      !endereco.trim() ||
      !telefone.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    setCarregando(true);
    try {
      const usuarios = await carregarUsuarios();
      const jaExiste = usuarios.some(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (jaExiste) {
        Alert.alert("Erro", "Já existe uma conta com este email.");
        return;
      }

      const novo = {
        nome: nome.trim(),
        endereco: endereco.trim(),
        telefone: telefone.trim(),
        email: email.trim(),
        password,
      };
      await salvarUsuarios([...usuarios, novo]);
      await entrar(novo.nome);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      enabled
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <StatusBar style="dark" />
        <View style={styles.header}>
          <Text style={styles.title}>EcoRP</Text>
          <Text style={styles.subtitle}>Bem-vindo</Text>
          <Text style={styles.description}>
            Estamos aqui para ajudar com a reciclagem de resíduos.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.formInstruction}>
            {isLogin
              ? "Informe seus dados para continuar"
              : "Preencha os campos para se cadastrar"}
          </Text>

          {!isLogin && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Nome"
                value={nome}
                onChangeText={setNome}
                autoCapitalize="words"
                placeholderTextColor="#a0a0a0"
              />
              <TextInput
                style={styles.input}
                placeholder="Endereço"
                value={endereco}
                onChangeText={setEndereco}
                autoCapitalize="sentences"
                placeholderTextColor="#a0a0a0"
              />
              <TextInput
                style={styles.input}
                placeholder="Telefone"
                value={telefone}
                onChangeText={setTelefone}
                keyboardType="phone-pad"
                placeholderTextColor="#a0a0a0"
              />
            </>
          )}

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#a0a0a0"
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor="#a0a0a0"
          />

          <TouchableOpacity
            style={[styles.button, carregando && styles.buttonDisabled]}
            onPress={isLogin ? handleLogin : handleSignUp}
            disabled={carregando}
          >
            <Text style={styles.buttonText}>
              {carregando
                ? "Aguarde..."
                : isLogin
                ? "Entrar"
                : "Cadastrar-se"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setIsLogin(!isLogin)}
            style={styles.toggleContainer}
          >
            <Text style={styles.toggleNormal}>
              {isLogin ? "Não tem uma conta?" : "Já tem uma conta? "}
              <Text style={styles.toggleBold}>
                {isLogin ? " Cadastre-se" : "Entre"}
              </Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => entrar("Visitante")}
            style={styles.skipContainer}
          >
            <Text style={styles.skipText}>Entrar como visitante</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 32,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: "flex-start",
    marginBottom: 36,
    width: "100%",
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#000000",
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#000000",
    lineHeight: 42,
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: "#333333",
    lineHeight: 22,
    maxWidth: "80%",
  },
  form: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 30,
    paddingHorizontal: 24,
    paddingVertical: 36,
    borderWidth: 1,
    borderColor: "#000000",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  formInstruction: {
    fontSize: 15,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 26,
    textAlign: "center",
  },
  input: {
    width: "100%",
    height: 54,
    borderWidth: 1,
    borderColor: "#4a4a4a",
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 18,
    color: "#000000",
    backgroundColor: "#ffffff",
    fontSize: 14,
  },
  button: {
    width: "55%",
    height: 46,
    backgroundColor: "#000000",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    marginBottom: 24,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 14,
  },
  toggleContainer: {
    marginTop: 4,
  },
  toggleNormal: {
    fontSize: 14,
    color: "#000000",
  },
  toggleBold: {
    fontWeight: "bold",
  },
  skipContainer: {
    marginTop: 20,
    paddingVertical: 8,
  },
  skipText: {
    fontSize: 13,
    color: "#666",
    textDecorationLine: "underline",
  },
});
