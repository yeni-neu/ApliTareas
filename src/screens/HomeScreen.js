import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {

  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    cargarTareas();
  }, []);

  const cargarTareas = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem('tasks');
      if (storedTasks) {
        setTareas(JSON.parse(storedTasks));
      }
    } catch (error) {
      console.log('Error al cargar tareas');
    }
  };

  const eliminarTarea = async (id) => {
    try {
      const storedTasks = await AsyncStorage.getItem('tasks');
      const tareas = storedTasks ? JSON.parse(storedTasks) : [];

      const nuevasTareas = tareas.filter(t => t.id !== id);

      await AsyncStorage.setItem('tasks', JSON.stringify(nuevasTareas));

      setTareas(nuevasTareas);
    } catch (error) {
      console.log('Error al eliminar tarea');
    }
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>Mis tareas</Text>

      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No hay tareas aún</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text style={styles.taskText}>{item.text}</Text>

            <TouchableOpacity
              style={styles.deleteButtonSoft}
              onPress={() => eliminarTarea(item.id)}
            >
              <Text style={styles.deleteTextSoft}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('Task')}
      >
        <Text style={styles.addButtonText}>Agregar tarea</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    color: '#777',
    fontSize: 16,
  },
  taskItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  taskText: {
    fontSize: 16,
    color: '#333',
  },
  deleteButtonSoft: {
    marginTop: 8,
    alignSelf: 'flex-start',
    backgroundColor: '#ff8a80',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  deleteText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  addButton: {
    backgroundColor: '#4a90e2',
    padding: 18,
    borderRadius: 12,
    marginTop: 35,
    marginBottom: 60,
  },
  addButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
