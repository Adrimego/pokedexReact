import React from "react";
import { TouchableOpacity, Text, View, Image, StyleSheet } from "react-native";

const TYPE_COLORS = {
  normal:   "#A8A878",
  fire:     "#F08030",
  water:    "#6890F0",
  electric: "#F8D030",
  grass:    "#78C850",
  ice:      "#98D8D8",
  fighting: "#C03028",
  poison:   "#A040A0",
  ground:   "#E0C068",
  flying:   "#A890F0",
  psychic:  "#F85888",
  bug:      "#A8B820",
  rock:     "#B8A038",
  ghost:    "#705898",
  dragon:   "#7038F8",
  dark:     "#705848",
  steel:    "#B8B8D0",
  fairy:    "#EE99AC",
};

export default function PokemonCard({ pokemon, navigation }) {
  const primaryType = pokemon.types?.[0] || "normal";
  const cardColor = TYPE_COLORS[primaryType] || "#68A090";

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate("Detail", { name: pokemon.name })}
      activeOpacity={0.85}
    >
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <View style={styles.info}>
          <Text style={styles.id}>
            #{String(pokemon.id).padStart(3, "0")}
          </Text>
          <Text style={styles.name}>
            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
          </Text>
          <View style={styles.typesRow}>
            {pokemon.types.map((type, i) => (
              <View key={i} style={styles.typeBadge}>
                <Text style={styles.typeText}>{type}</Text>
              </View>
            ))}
          </View>
        </View>

        {pokemon.sprite ? (
          <Image source={{ uri: pokemon.sprite }} style={styles.sprite} />
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  info: {
    flex: 1,
  },
  id: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255,255,255,0.8)",
    marginBottom: 2,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    textTransform: "capitalize",
    marginBottom: 8,
  },
  typesRow: {
    flexDirection: "row",
    gap: 6,
  },
  typeBadge: {
    backgroundColor: "rgba(255,255,255,0.3)",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  typeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
    textTransform: "capitalize",
  },
  sprite: {
    width: 90,
    height: 90,
  },
});
