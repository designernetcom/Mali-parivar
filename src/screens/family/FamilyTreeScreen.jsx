import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Title, Card } from 'react-native-paper';

export default function FamilyTreeScreen() {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
         
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  card: {
    marginTop: 16,
  },
  text: {
    marginVertical: 16,
  },
  subtitle: {
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
});
