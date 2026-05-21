const BASE_URL = "https://pokeapi.co/api/v2";

export const getPokemons = async () => {
  const res = await fetch(`${BASE_URL}/pokemon?limit=20`);
  const data = await res.json();

  const detailed = await Promise.all(
    data.results.map(async (p) => {
      const detail = await fetch(p.url);
      const info = await detail.json();
      return {
        name: info.name,
        id: info.id,
        types: info.types.map((t) => t.type.name),
        sprite: info.sprites.front_default,
      };
    })
  );

  return detailed;
};

export const getPokemonDetail = async (name) => {
  const res = await fetch(`${BASE_URL}/pokemon/${name}`);
  if (!res.ok) throw new Error("Pokemon no encontrado");
  return await res.json();
};