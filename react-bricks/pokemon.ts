type Pokemon = {
  id: number
  name: string
  types: { type: { name: string } }[]
  height: number
  weight: number
  imageUrl: string
  abilities: { ability: { name: string } }[]
  moves: { move: { name: string } }[]
  stats: { base_stat: number; stat: { name: string } }[]
}

async function fetchPokemon(name: string): Promise<Pokemon> {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name || 'pikachu'}`
  )

  if (!response.ok) {
    throw new Error(response.statusText)
  }

  const pokemon = (await response.json()) as Pokemon

  return pokemon
}

type SimplifiedPokemon = {
  id: number
  name: string
  types: string[]
  height: number
  weight: number
  imageUrl: string
  abilities: string[]
  moves: string[]
  stats: { name: string; value: number }[]
}

export const getPokemon = async (name: string) => {
  const pokemon = await fetchPokemon(name)

  const myPokemon: SimplifiedPokemon = {
    id: pokemon.id,
    name: pokemon.name,
    types: pokemon.types.map((type) => type.type.name),
    height: pokemon.height / 10, // in meters
    weight: pokemon.weight / 10, // in Kilograms
    imageUrl: `https://img.pokemondb.net/artwork/large/${pokemon.name}.jpg`,
    abilities: pokemon.abilities.map((ability) => ability.ability.name),
    moves: pokemon.moves.map((move) => move.move.name),
    stats: pokemon.stats.map((stat) => ({
      name: stat.stat.name,
      value: stat.base_stat,
    })),
  }

  return myPokemon
}
