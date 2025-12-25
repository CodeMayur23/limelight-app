import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const Task5 = () => {
  const [exampleState, setExampleState] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task 5 Placeholder</Text>
      <Text>State value: {exampleState}</Text>
      <Button title="Increment" onPress={() => setExampleState(exampleState + 1)} />
      <Text>Add your UI and logic from PDF here</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
});

export default Task5;
