import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { BottomTabBar, createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import JuegosScreen from '../screens/JuegosScreen';
import ContactosScreen from '../screens/ContactosScreen';

// STACK
const Stack = createStackNavigator();

function MyStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Esto es un comentario */}
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Tab" component={MyTab}/>
    </Stack.Navigator>
  );
}

// BOTTOM TAB
const Tab = createBottomTabNavigator();

function MyTab() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Juegos" component={JuegosScreen} />
      <Tab.Screen name="Contactos" component={ContactosScreen} />
    </Tab.Navigator>
  );
}

export default function Navegador() {
  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
  );
}