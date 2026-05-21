import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, Image } from "react-native";
import { getPokemonDetail } from "../services/pokemonService";

export default function DetailScreen({ route }) {
  const { name } = route.params;

  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPokemon = async () => {
    try {
      setError(null);

      const data = await getPokemonDetail(name);
      setPokemon(data);

    } catch (err) {
      setError("No se pudo cargar el Pokémon");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPokemon();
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

  if (!pokemon) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Pokémon no encontrado</Text>
      </View>
    );
  }

  return (
    <View style={{ alignItems: "center", padding: 20 }}>

      <Image
        source={{ uri: pokemon.sprites.front_default }}
        style={{ width: 150, height: 150 }}
      />

      <Text style={{ fontSize: 28, fontWeight: "bold" }}>
        {pokemon.name}
      </Text>

      <Text>ID: {pokemon.id}</Text>

      <Text>Altura: {pokemon.height}</Text>
      <Text>Peso: {pokemon.weight}</Text>

      <Text style={{ marginTop: 10, fontWeight: "bold" }}>
        Tipos:
      </Text>
      {pokemon.types.map((t, index) => (
        <Text key={index}>• {t.type.name}</Text>
      ))}

      <Text style={{ marginTop: 10, fontWeight: "bold" }}>
        Habilidades:
      </Text>
      {pokemon.abilities.map((a, index) => (
        <Text key={index}>• {a.ability.name}</Text>
      ))}

    </View>
  );
}