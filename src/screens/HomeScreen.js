import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export default function HomeScreen({ navigation }) {

  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    const cargarTareas = async () => {
      const stored = await AsyncStorage.getItem('tasks');
      const lista = stored ? JSON.parse(stored) : [];
      setTareas(lista);
    };

    const unsubscribe = navigation.addListener('focus', cargarTareas);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Mis tareas</Text>

      <View style={styles.listContainer}>
        {tareas.length === 0 ? (
          <Text style={styles.empty}>No hay tareas aún</Text>
        ) : (
          tareas.map((tarea) => (
            <TouchableOpacity
              key={tarea.id}
              style={styles.card}
              onPress={() => navigation.navigate("TaskDetail", { tarea })}
            >
              <Text style={styles.text}>{tarea.text}</Text>
              <Text style={styles.time}>{tarea.horario}</Text>
            </TouchableOpacity>
          ))
        )}
      </View>

      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => navigation.navigate("Task")}
      >
        <Text style={styles.addText}>Nueva tarea</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#f2f4f7',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    textAlign: 'center',
    marginBottom: 20,
    color: '#333'
  },
  listContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  empty: {
    textAlign: 'center',
    color: '#777',
    fontSize: 16,
  },
  card: { 
    backgroundColor: '#fff', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  text: { 
    fontSize: 18, 
    fontWeight: '600' 
  },
  time: { 
    fontSize: 16, 
    color: '#555' 
  },
  addButton: { 
    backgroundColor: '#4a90e2', 
    padding: 15, 
    borderRadius: 10,
    marginBottom: 30,
  },
  addText: { 
    color: '#fff', 
    textAlign: 'center', 
    fontWeight: 'bold', 
    fontSize: 16 
  }
});
