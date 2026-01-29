import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import CreateItemScreen from '../screens/CreateItemScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks(prevTasks => [...prevTasks, task]);
  };

  const markCompleted = (id) => {
  setTasks(prevTasks =>
    prevTasks.map(task =>
      task.id === id ? { ...task, completed: true } : task
    )
  );

  // Remove task after 2 seconds
  setTimeout(() => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }, 2000);
};


  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Tasks">
          {(props) => <ListScreen {...props} tasks={tasks} />}
        </Stack.Screen>

        <Stack.Screen name="Details">
          {(props) => <DetailScreen {...props} markCompleted={markCompleted} />}
        </Stack.Screen>

        <Stack.Screen name="Create">
          {(props) => <CreateItemScreen {...props} addTask={addTask} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
