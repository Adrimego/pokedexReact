import React, { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";

export default function SearchBar({ navigation }) {
  const [text, setText] = useState("");

  const handleSearch = () => {
    const value = text.trim().toLowerCase();

    if (!value) {
      Alert.alert("Error", "Escribe un nombre de Pokémon");
      return;
    }

    navigation.navigate("Detail", { name: value });
    setText("");
  };

  return (
    <View style={{ padding: 10 }}>
      <TextInput
        placeholder="Buscar Pokémon..."
        value={text}
        onChangeText={setText}
        style={{
          borderWidth: 1,
          padding: 8,
          borderRadius: 8,
          marginBottom: 10,
        }}
      />

      <Button title="Buscar" onPress={handleSearch} />
    </View>
  );
}