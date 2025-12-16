import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function HomeScreen({ navigation }) {
  const [category, setCategory] = useState('Desayuno');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PlanEat</Text>

      <Text>Selecciona tipo de comida:</Text>
      <Picker
        selectedValue={category}
        onValueChange={(itemValue) => setCategory(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Desayuno" value="Desayuno" />
        <Picker.Item label="Almuerzo" value="Almuerzo" />
        <Picker.Item label="Cena" value="Cena" />
      </Picker>

      <Button
        title="Ver recetas"
        onPress={() => navigation.navigate('Recetas', { category })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  picker: { marginVertical: 20 }
});
