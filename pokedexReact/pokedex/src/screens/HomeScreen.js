import React, { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator, Text } from "react-native";

import { getPokemons } from "../services/pokemonService";
import PokemonCard from "../components/PokemonCard";
import SearchBar from "../components/SearchBar";

export default function HomeScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      setError(null);
      const data = await getPokemons();
      setPokemons(data);
    } catch (err) {
      setError("Error al cargar Pokémon");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "red", fontSize: 18 }}>
          {error}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>

      <SearchBar navigation={navigation} />

      <FlatList
        data={pokemons}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <PokemonCard pokemon={item} navigation={navigation} />
        )}
      />

    </View>
  );
}