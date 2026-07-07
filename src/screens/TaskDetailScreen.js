import { View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TaskDetailScreen({ route, navigation }) {

  const { tarea } = route.params;

  const eliminarTarea = async () => {
    const stored = await AsyncStorage.getItem('tasks');
    const tareas = stored ? JSON.parse(stored) : [];

    const nuevas = tareas.filter(t => t.id !== tarea.id);

    await AsyncStorage.setItem('tasks', JSON.stringify(nuevas));

    navigation.goBack();
  };

  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Volver</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Detalle de la tarea</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Tarea:</Text>
        <Text style={styles.value}>{tarea.text}</Text>

        <Text style={styles.label}>Horario:</Text>
        <Text style={styles.value}>{tarea.horario}</Text>

        {tarea.location && (
          <>
            <Text style={styles.label}>Ubicación:</Text>
            <Text style={styles.value}>
              {tarea.location.lat}, {tarea.location.lon}
            </Text>
          </>
        )}

        {tarea.contact && (
          <>
            <Text style={styles.label}>Contacto relacionado:</Text>
            <Text style={styles.value}>{tarea.contact.name}</Text>
            <Text style={styles.value}>{tarea.contact.phone}</Text>
          </>
        )}

        {tarea.eventId && (
          <>
            <Text style={styles.label}>Evento en calendario:</Text>
            <Text style={styles.value}>ID: {tarea.eventId}</Text>
          </>
        )}


        {tarea.photo && (
          <Image
            source={{ uri: tarea.photo }}
            style={styles.photo}
          />
        )}
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={eliminarTarea}>
        <Text style={styles.deleteText}>Eliminar tarea</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    padding: 20,
    paddingTop: 40
  },
  back: {
    fontSize: 18,
    color: '#4a90e2',
    fontWeight: 'bold',
    marginBottom: 20
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333'
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 30
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#555',
    marginTop: 10
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 10
  },
  photo: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginTop: 15,
    alignSelf: 'center'
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 10
  },
  deleteText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  }
});
