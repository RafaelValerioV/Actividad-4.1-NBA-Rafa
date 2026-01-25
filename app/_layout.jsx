import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

// He quitado del proyecto todo lo relacionado con tabs que aparecía abajo porque no me gustaba como quedaba
// Layout principal que controla la navegacion entre pantallas
export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}> 
        {/* Cada <Stack.Screen> es una ruta válida */}
        {/* Pantalla inicial de seleccion de equipos */}
        <Stack.Screen name="index" />
        {/* Pantalla del partido */}
        <Stack.Screen name="partido" />
      </Stack>
      <StatusBar style="light" />
    </>
  );
}
