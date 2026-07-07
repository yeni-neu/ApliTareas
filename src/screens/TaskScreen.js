import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  Image
} from 'react-native';
import * as Notifications from 'expo-notifications';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Contacts from 'expo-contacts';
import * as Calendar from 'expo-calendar';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TaskScreen({ navigation }) {

  const [texto, setTexto] = useState('');
  const [horario, setHorario] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [photo, setPhoto] = useState(null);
  const [location, setLocation] = useState(null);
  const [contact, setContact] = useState(null);
  const [contactList, setContactList] = useState([]);
  const [showContacts, setShowContacts] = useState(false);
  const [eventId, setEventId] = useState(null);

  const openCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const openGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const obtenerUbicacion = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      setMensaje('Permiso de ubicación denegado');
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation({
      lat: loc.coords.latitude,
      lon: loc.coords.longitude
    });

    setMensaje('Ubicación obtenida');
  };

  const seleccionarContacto = async () => {
    const { status } = await Contacts.requestPermissionsAsync();

    if (status !== 'granted') {
      setMensaje('Permiso de contactos denegado');
      return;
    }

    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.PhoneNumbers],
    });

    if (!data || data.length === 0) {
      setMensaje('No hay contactos disponibles');
      return;
    }

    setContactList(data);
    setShowContacts(true);
  };

  const elegirContacto = (c) => {
    setContact({
      name: c.name || 'Sin nombre',
      phone: c.phoneNumbers?.[0]?.number || 'Sin teléfono'
    });

    setShowContacts(false);
    setMensaje(`Contacto seleccionado: ${c.name}`);
  };

  const crearEventoEnCalendario = async () => {
    const { status } = await Calendar.requestCalendarPermissionsAsync();

    if (status !== 'granted') {
      setMensaje('Permiso de calendario denegado');
      return;
    }

    const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);

    const calendario = calendars[0];

    if (!calendario) {
      setMensaje('No se encontró un calendario disponible');
      return;
    }

    const [hora, minuto] = horario.split(':').map(Number);
    const inicio = new Date();
    inicio.setHours(hora);
    inicio.setMinutes(minuto);

    const fin = new Date(inicio.getTime() + 60 * 60 * 1000);

    const evento = {
      title: texto,
      startDate: inicio,
      endDate: fin,
      notes: contact ? `Contacto: ${contact.name}` : '',
      location: location ? `${location.lat}, ${location.lon}` : ''
    };

    const id = await Calendar.createEventAsync(calendario.id, evento);

    setEventId(id);
    setMensaje('Evento creado en el calendario');
  };

  const guardarTarea = async () => {

    if (!texto.trim()) {
      setMensaje('Escribe una tarea');
      return;
    }

    if (!horario.trim()) {
      setMensaje('Ingresa un horario');
      return;
    }

    const horarioLimpio = horario.trim();

    if (!/^\d{1,2}:\d{2}$/.test(horarioLimpio)) {
      setMensaje('Formato inválido (ej: 13:00)');
      return;
    }

    const [hora, minuto] = horarioLimpio.split(':').map(Number);

    if (hora < 0 || hora > 23 || minuto < 0 || minuto > 59) {
      setMensaje('Horario fuera de rango (00:00 a 23:59)');
      return;
    }

    try {
      const nuevaTarea = {
        id: Date.now(),
        text: texto.trim(),
        horario: horarioLimpio,
        photo: photo || null,
        location: location || null,
        contact: contact || null,
        eventId: eventId || null
      };

      const stored = await AsyncStorage.getItem('tasks');
      const tareas = stored ? JSON.parse(stored) : [];

      tareas.push(nuevaTarea);
      await AsyncStorage.setItem('tasks', JSON.stringify(tareas));

      const ahora = new Date();
      const objetivo = new Date();

      objetivo.setHours(hora);
      objetivo.setMinutes(minuto);
      objetivo.setSeconds(0);

      if (objetivo <= ahora) {
        objetivo.setDate(objetivo.getDate() + 1);
      }

      const segundos = Math.floor((objetivo - ahora) / 1000);

      await Notifications.cancelAllScheduledNotificationsAsync();

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Recordatorio de tarea",
          body: `Debes realizar: ${texto}`,
          channelId: "default"
        },
        trigger: {
          type: "timeInterval",
          seconds: segundos,
          repeats: false
        },
      });

      setMensaje('Tarea guardada');

      setTimeout(() => {
        navigation.navigate('Home');
      }, 1000);

    } catch (error) {
      console.log(error);
      setMensaje('Error al guardar la tarea');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.container}>

        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>

        <View style={styles.centerContent}>
          <Text style={styles.title}>Nueva tarea</Text>

          <TextInput
            style={styles.input}
            placeholder="Escribe tu tarea..."
            placeholderTextColor="#777"
            value={texto}
            onChangeText={setTexto}
          />

          <TextInput
            style={styles.input}
            placeholder="Horario (ej: 13:00)"
            placeholderTextColor="#777"
            value={horario}
            onChangeText={setHorario}
          />

          <TouchableOpacity style={styles.cameraButton} onPress={openCamera}>
            <Text style={styles.actionText}>Sacar foto</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.galleryButton} onPress={openGallery}>
            <Text style={styles.actionText}>Elegir foto de galería</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.locationButton} onPress={obtenerUbicacion}>
            <Text style={styles.actionText}>Agregar ubicación</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.locationButton} onPress={seleccionarContacto}>
            <Text style={styles.actionText}>Seleccionar contacto</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.locationButton} onPress={crearEventoEnCalendario}>
            <Text style={styles.actionText}>Agregar al calendario</Text>
          </TouchableOpacity>

          {showContacts && (
            <View style={styles.contactList}>
              {contactList.map((c) => (
                <TouchableOpacity 
                  key={c.id} 
                  style={styles.contactItem}
                  onPress={() => elegirContacto(c)}
                >
                  <Text style={styles.contactName}>{c.name}</Text>
                  <Text style={styles.contactPhone}>
                    {c.phoneNumbers?.[0]?.number || 'Sin teléfono'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {photo && (
            <Image 
              source={{ uri: photo }} 
              style={{ width: 120, height: 120, marginTop: 10, borderRadius: 10 }}
            />
          )}

          <TouchableOpacity style={styles.saveButton} onPress={guardarTarea}>
            <Text style={styles.saveText}>Guardar</Text>
          </TouchableOpacity>

          {mensaje !== '' && (
            <Text style={styles.mensaje}>{mensaje}</Text>
          )}
        </View>

      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    paddingHorizontal: 20, 
    paddingTop: 40,
    paddingBottom: 60,
    backgroundColor: '#f2f4f7'
  },
  backButton: { 
    marginBottom: 10 
  },
  backText: { 
    fontSize: 18, 
    color: '#4a90e2', 
    fontWeight: 'bold' 
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginBottom: 25, 
    color: '#333', 
    textAlign: 'center' 
  },
  input: { 
    backgroundColor: '#fff', 
    padding: 15, 
    borderRadius: 10, 
    borderWidth: 1, 
    borderColor: '#ddd', 
    marginBottom: 20, 
    fontSize: 16 
  },
  cameraButton: {
    backgroundColor: '#0b164d',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center'
  },
  galleryButton: {
    backgroundColor: '#0b164d',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center'
  },
  locationButton: {
    backgroundColor: '#0b164d',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center'
  },
  contactList: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  contactItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#eee'
  },
  contactName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333'
  },
  contactPhone: {
    fontSize: 16,
    color: '#555'
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },
  saveButton: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 10,
    marginTop: 40,
    alignItems: 'center'
  },
  saveText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },
  mensaje: { 
    textAlign: 'center', 
    marginTop: 15, 
    fontSize: 15, 
    color: '#9b59b6', 
    fontWeight: '600' 
  },
});
