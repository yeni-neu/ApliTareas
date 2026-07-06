import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TaskScreen({ navigation }) {

  const [texto, setTexto] = useState('');
  const [mensaje, setMensaje] = useState('');

  const guardarTarea = async () => {
    if (!texto.trim()) {
      setMensaje('Escribe una tarea');
      return;
    }

    try {
      const nuevaTarea = {
        id: Date.now(),
        text: texto.trim(),
      };

      const storedTasks = await AsyncStorage.getItem('tasks');
      const tareas = storedTasks ? JSON.parse(storedTasks) : [];

      tareas.push(nuevaTarea);

      await AsyncStorage.setItem('tasks', JSON.stringify(tareas));

      setMensaje('Tarea guardada');

      setTimeout(() => {
        navigation.navigate('Home');
      }, 1000);

    } catch (error) {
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

          <TouchableOpacity style={styles.button} onPress={guardarTarea}>
            <Text style={styles.buttonText}>Guardar</Text>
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
    flex: 1,
    backgroundColor: '#f2f4f7',
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  backButton: {
    marginBottom: 10,
  },
  backText: {
    fontSize: 18,
    color: '#4a90e2',
    fontWeight: 'bold',
  },

  centerContent: {
    flex: 1,
    justifyContent: 'center',
    marginTop: -20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#333',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#4a90e2',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  mensaje: {
    textAlign: 'center',
    marginTop: 15,
    fontSize: 15,
    color: '#9b59b6',
    fontWeight: '600',
  },
});
