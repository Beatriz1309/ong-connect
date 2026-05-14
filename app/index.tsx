import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from "react";

// Importação das Telas
import HomeScreen from "./home";
import LoginScreen from './login';
import TabRoutes from './tabs'; // Estrutura de abas (Dashboard, Explorar, Perfil)
import EventosScreen from './evento'; // Nova tela de eventos
import DoacaoScreen from './doacao'; // Nova tela de doação

import { RootStackParamList } from "./navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <Stack.Navigator 
      initialRouteName="Home"
      screenOptions={{ headerShown: false }}
    >
      {/* Tela Inicial com os 3 botões principais */}
      <Stack.Screen name="Home" component={HomeScreen} />

      {/* Fluxo de Autenticação */}
      <Stack.Screen name="Login" component={LoginScreen} />

      {/* Área Logada (Abas inferiores) */}
      <Stack.Screen name="AppPrincipal" component={TabRoutes} />

      {/* Telas acessíveis a partir da Home (Navegação Stack) */}
      <Stack.Screen 
        name="Eventos" 
        component={EventosScreen} 
        options={{ headerShown: true, title: 'Eventos Disponíveis' }} 
      />
      
      <Stack.Screen 
        name="Doacao" 
        component={DoacaoScreen} 
        options={{ headerShown: true, title: 'Faça uma Doação' }} 
      />

    </Stack.Navigator>
  );
}