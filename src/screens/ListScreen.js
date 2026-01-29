import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function ListScreen({ navigation, tasks }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Tasks</Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('Create')}
      >
        <Text style={styles.addButtonText}>+ Add Task</Text>
      </TouchableOpacity>
      
      {tasks.length === 0 && (
        <Text style={{ textAlign: 'center', color: '#777', marginBottom: 10 }}>
          No tasks yet. Add one!
        </Text>   
      )}

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', { task: item })}
          >
            <Text style={[styles.title, item.completed && styles.completed]}>
              {item.title} {item.completed ? '✔' : ''}
            </Text>
            <Text style={styles.desc}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 6,
    marginBottom: 15,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  card: {
    padding: 12,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  desc: {
    color: '#555',
  },
  completed: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});
