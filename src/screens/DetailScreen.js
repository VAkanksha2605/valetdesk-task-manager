import { View, Text, StyleSheet, Button, Alert } from 'react-native';

export default function DetailScreen({ route, navigation, markCompleted }) {
  const { task } = route.params;

  const handleComplete = () => {
    if (task.completed) {
      Alert.alert('Info', 'Task is already completed');
      return;
    }

    Alert.alert(
      'Complete Task',
      'Mark this task as completed?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Complete',
          onPress: () => {
            markCompleted(task.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, task.completed && styles.completed]}>
        {task.title}
      </Text>

      <Text style={styles.description}>{task.description}</Text>

      <Button
        title={task.completed ? 'Completed ✔' : 'Mark as Completed'}
        onPress={handleComplete}
        color="green"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginBottom: 30,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});
