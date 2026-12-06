import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import ObjetoCard from "../components/ObjetoCard";
import FiltroObjetos from "../components/FiltroObjetos";
import { excluirObjeto, listarObjetos } from "../services/objetoService";

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();
  const [objetos, setObjetos] = useState([]);
  const [filtroAtual, setFiltroAtual] = useState("todos");
  const [carregando, setCarregando] = useState(true);
  const [erroLista, setErroLista] = useState("");

  useEffect(() => {
    const cancelarEscuta = listarObjetos(
      (lista) => {
        setObjetos(lista);
        setErroLista("");
        setCarregando(false);
      },
      () => {
        setErroLista("Não foi possível carregar as publicações.");
        setCarregando(false);
      }
    );
    return cancelarEscuta;
  }, []);

  const objetosFiltrados =
    filtroAtual === "todos"
      ? objetos
      : objetos.filter((o) => o.tipo === filtroAtual);

  async function handleExcluir(id) {
    try {
      await excluirObjeto(id);
    } catch (e) {
      Alert.alert("Erro", "Não foi possível excluir a publicação.");
    }
  }

  function handleEditar(objeto) {
    navigation.navigate("Formulario", { objeto });
  }

  function renderObjeto({ item }) {
    return (
      <ObjetoCard
        objeto={item}
        user={user}
        onExcluir={handleExcluir}
        onEditar={handleEditar}
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>ENCONTREI!</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>
        <Pressable style={styles.botaoSair} onPress={logout}>
          <Text style={styles.botaoSairTexto}>Sair</Text>
        </Pressable>
      </View>

      <FiltroObjetos filtroAtual={filtroAtual} onMudarFiltro={setFiltroAtual} />

      {carregando ? (
        <ActivityIndicator style={{ marginTop: 40 }} color="#0866F5" />
      ) : erroLista ? (
        <Text style={styles.mensagem}>{erroLista}</Text>
      ) : objetosFiltrados.length === 0 ? (
        <Text style={styles.mensagem}>Nenhuma publicação encontrada.</Text>
      ) : (
        <FlatList
          data={objetosFiltrados}
          keyExtractor={(item) => item.id}
          renderItem={renderObjeto}
          contentContainerStyle={styles.lista}
        />
      )}

      <Pressable
        style={styles.botaoPublicar}
        onPress={() => navigation.navigate("Formulario")}
      >
        <Text style={styles.botaoPublicarTexto}>+ Nova publicação</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingTop: 52,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5EAF2",
  },
  greeting: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0866F5",
    letterSpacing: 2,
  },
  email: {
    fontSize: 14,
    color: "#596579",
    marginTop: 2,
  },
  botaoSair: {
    borderWidth: 1.5,
    borderColor: "#D5DCE8",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  botaoSairTexto: {
    color: "#596579",
    fontWeight: "600",
    fontSize: 14,
  },
  lista: {
    padding: 16,
  },
  mensagem: {
    textAlign: "center",
    marginTop: 40,
    color: "#596579",
    fontSize: 15,
  },
  botaoPublicar: {
    margin: 16,
    height: 60,
    backgroundColor: "#0866F5",
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoPublicarTexto: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});