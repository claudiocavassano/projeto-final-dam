import { View, Pressable, Text, StyleSheet } from "react-native";

export default function FiltroObjetos({ filtroAtual, onMudarFiltro, style }) {
  const filtros = [
    { label: "Todos", valor: "todos" },
    { label: "Perdidos", valor: "perdido" },
    { label: "Encontrados", valor: "encontrado" },
  ];

  return (
    <View style={[styles.container, style]}>
      {filtros.map((f) => (
        <Pressable
          key={f.valor}
          style={[styles.botao, filtroAtual === f.valor && styles.botaoAtivo]}
          onPress={() => onMudarFiltro(f.valor)}
        >
          <Text style={[styles.texto, filtroAtual === f.valor && styles.textoAtivo]}>
            {f.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E5EAF2",
  },
  botao: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: "#F7F9FC",
    borderWidth: 1.5,
    borderColor: "#E5EAF2",
  },
  botaoAtivo: {
    backgroundColor: "#0866F5",
    borderColor: "#0866F5",
  },
  texto: {
    fontSize: 13,
    fontWeight: "600",
    color: "#596579",
  },
  textoAtivo: {
    color: "#fff",
  },
});