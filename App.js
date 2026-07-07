import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useEffect } from 'react';
import { Alert } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Contacts from 'expo-contacts';
import * as Calendar from 'expo-calendar';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import TaskScreen from './src/screens/TaskScreen';
import TaskDetailScreen from './src/screens/TaskDetailScreen';

const Stack = createStackNavigator();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

Notifications.setNotificationChannelAsync('default', {
  name: 'default',
  importance: Notifications.AndroidImportance.HIGH,
});

export default function App() {

  useEffect(() => {
    requestAllPermissions();
    Notifications.requestPermissionsAsync();
  }, []);

  const requestAllPermissions = async () => {

    // Camara
    const camera = await ImagePicker.requestCameraPermissionsAsync();
    if (!camera.granted) {
      Alert.alert("Permiso requerido", "Necesitamos acceso a la cámara.");
    }

    // Galeria
    const gallery = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!gallery.granted) {
      Alert.alert("Permiso requerido", "Necesitamos acceso a la galería.");
    }

    // Ubicacion
    const location = await Location.requestForegroundPermissionsAsync();
    if (!location.granted) {
      Alert.alert("Permiso requerido", "Necesitamos acceso a tu ubicación.");
    }

    // Contactos
    const contacts = await Contacts.requestPermissionsAsync();
    if (!contacts.granted) {
      Alert.alert("Permiso requerido", "Necesitamos acceso a tus contactos.");
    }

    // Calendario
    const calendar = await Calendar.requestCalendarPermissionsAsync();
    if (!calendar.granted) {
      Alert.alert("Permiso requerido", "Necesitamos acceso al calendario.");
    }
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Task" component={TaskScreen} options={{ headerShown: false }} />
        <Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
