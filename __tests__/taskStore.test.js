import { useTaskStore } from '../store/taskStore';

test('agrega una tarea al store', () => {
  useTaskStore.getState().addTask({ id: 1, text: 'Test' });
  const tasks = useTaskStore.getState().tasks;
  expect(tasks.length).toBe(1);
});

test('elimina una tarea del store', () => {
  useTaskStore.getState().addTask({ id: 2, text: 'Otra tarea' });
  useTaskStore.getState().removeTask(2);
  const tasks = useTaskStore.getState().tasks;
  expect(tasks.find(t => t.id === 2)).toBeUndefined();
});
