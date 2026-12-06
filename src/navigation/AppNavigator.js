import { ActivityIndicator, View, Pressable, Text, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext";

import LoginScreen from "../screens/LoginScreen";
import CadastroScreen from "../screens/CadastroScreen";
import HomeScreen from "../screens/HomeScreen";
import FormularioScreen from "../screens/FormularioScreen";

const Stack = createNativeStackNavigator();

function BotaoVoltar({ navigation }) {
  return (
    <Pressable onPress={() => navigation.goBack()} style={styles.botaoVoltar}>
      <Text style={styles.setinha}>←</Text>
      <Text style={styles.voltarTexto}>Voltar</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botaoVoltar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingLeft: 4,
  },
  setinha: {
    fontSize: 20,
    color: "#0866F5",
  },
  voltarTexto: {
    fontSize: 15,
    color: "#0866F5",
    fontWeight: "600",
  },
});

export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0866F5" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen
              name="Formulario"
              component={FormularioScreen}
              options={({ navigation }) => ({
                headerShown: true,
                headerTitle: "",
                headerShadowVisible: false,
                headerBackVisible: false,
                headerLeft: () => <BotaoVoltar navigation={navigation} />,
              })}
            />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen
              name="Cadastro"
              component={CadastroScreen}
              options={({ navigation }) => ({
                headerShown: true,
                headerTitle: "",
                headerShadowVisible: false,
                headerBackVisible: false,
                headerLeft: () => <BotaoVoltar navigation={navigation} />,
              })}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}