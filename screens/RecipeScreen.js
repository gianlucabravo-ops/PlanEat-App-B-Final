import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const recipes = {
  Desayuno: ['Avena', 'Pan con palta', 'Huevos revueltos'],
  Almuerzo: ['Pollo con arroz', 'Pasta', 'Ensalada'],
  Cena: ['Sopa', 'Tortilla', 'Sandwich']
};

export default function RecipeScreen({ route }) {
  const { category } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recetas de {category}</Text>

      <FlatList
        data={recipes[category]}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, marginBottom: 10 },
  item: { padding: 10, borderBottomWidth: 1 }
});
