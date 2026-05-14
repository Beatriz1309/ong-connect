import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import Dashboard from './dashboard';
import PerfilScreen from './perfil'; // Crie esse arquivo básico
import ExploraScreen from './explorar'; // Crie esse arquivo básico

const Tab = createBottomTabNavigator();

export default function TabRoutes({ route }: any) {
  const { userName } = route.params; // Recebe o nome vindo do Login

  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen 
        name="Dashboard" 
        component={Dashboard} 
        initialParams={{ usuarioNome: userName }}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} />
        }}
      />
      <Tab.Screen 
        name="Explorar" 
        component={ExploraScreen} 
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="search" color={color} size={size} />
        }}
      />
      <Tab.Screen 
        name="Perfil" 
        component={PerfilScreen} 
        initialParams={{ userName: userName }}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} />
        }}
      />
    </Tab.Navigator>
  );
}