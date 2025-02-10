import Image from 'next/image'
import React from 'react'
import { types, Text } from 'react-bricks/rsc'

interface PokemonProps {
  title: types.TextValue
  pokemonName: string
  id: number
  name: string
  height: number
  weight: number
  imageUrl: string
  types: string[]
}

const Pokemon: types.Brick<PokemonProps> = ({
  title,
  id,
  name,
  height,
  weight,
  imageUrl,
  types,
}) => {
  if (!id || !name || !height || !weight || !imageUrl) {
    return null
  }
  return (
    <div className="my-6 pb-6 container max-w-3xl mx-auto border-2 border-slate-200">
      <div className="p-2 bg-slate-100 mb-6">
        <Text
          propName="title"
          value={title}
          placeholder="Type a title..."
          renderBlock={({ children }) => (
            <p className="text-sm text-slate-700 uppercase tracking-widest font-bold text-center mb-1">
              {children}
            </p>
          )}
        />
      </div>
      <Image
        alt=""
        src={imageUrl}
        width={144}
        height={144}
        className="mx-auto w-36 mb-4"
      />

      <h1 className="text-5xl font-extrabold text-center mb-6">{name}</h1>

      <p className="text-center">
        #{id} - Height {height} m - Weight {weight} Kg
      </p>
      <div>
        Types:{' '}
        <ul>
          {types.map((type) => (
            <li key={type}>{type}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

Pokemon.schema = {
  name: 'pokemon2',
  label: 'Pokemon2',
  previewImageUrl: `/bricks-preview-images/pokemon.png`,
  getDefaultProps: () => ({}),
  getExternalData: (page, brickProps, args) => {
    if (!args?.pokemon) {
      return {
        id: 1,
        name: 'Pikachu',
        height: 100,
        weight: 49,
        imageUrl: `https://img.pokemondb.net/artwork/large/pikachu.jpg`,
        types: ['Electro'],
      }
    }
    return args.pokemon
  },

  // Sidebar Edit controls for props
  sideEditProps: [
    {
      name: 'pokemonName',
      label: 'Pokemon Name',
      type: types.SideEditPropType.Text,
      helperText:
        'Enter a valid Pokemon name, like "pikachu" or "charizard" and save.',
    },
  ],
}

export default Pokemon
