import Image from 'next/image'
import React from 'react'
import { types, Text } from 'react-bricks/rsc'

import imgPreview from './pokemon_header.png'

interface PokemonHeaderProps {
  bgColor: types.IColor & { className: string }
  id: number
  name: string
  height: number
  weight: number
  imageUrl: string
  types: string[]
}

const PokemonHeader: types.Brick<PokemonHeaderProps> = ({
  bgColor,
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
    <section className={`py-8 ${bgColor?.className}`}>
      <div className="max-w-3xl mx-auto flex gap-x-12">
        <div
          className={`bg-white p-5 rounded-3xl outline-slate-500/5 ${
            bgColor?.color !== 'white' ? 'outline' : ''
          }`}
        >
          <Image
            alt=""
            src={imageUrl}
            width={500}
            height={500}
            className="w-72"
          />
        </div>
        <div className="flex-1">
          <div className="mt-12 text-lg text-pink-600 uppercase tracking-widest font-bold mb-2">
            #{id}
          </div>
          <h1 className="text-5xl text-gray-950 font-extrabold mb-6 capitalize">
            {name}
          </h1>

          <ul className="flex items-center flex-wrap gap-x-2">
            {types?.map((type) => (
              <li
                className={`py-0.5 px-2 font-semibold rounded-lg bg-blue-200 text-blue-950 capitalize`}
                key={type}
              >
                {type}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

PokemonHeader.schema = {
  name: 'pokemon-header',
  label: 'Pokemon Header',
  previewImageUrl: imgPreview.src,
  getDefaultProps: () => ({
    bgColor: {
      color: 'white',
      className: 'bg-white',
    },
  }),
  getExternalData: (page, brickProps, args) => {
    if (!args?.pokemon) {
      return {
        id: 25,
        name: 'Pikachu',
        height: 0.4,
        weight: 6,
        imageUrl: `https://img.pokemondb.net/artwork/large/pikachu.jpg`,
        types: ['electric'],
      }
    }
    return args.pokemon
  },

  // Sidebar Edit controls for props
  sideEditProps: [
    {
      name: 'bgColor',
      label: 'Background Color',
      type: types.SideEditPropType.Select,
      selectOptions: {
        display: types.OptionsDisplay.Color,
        options: [
          {
            value: {
              color: 'white',
              className: 'bg-white',
            },
            label: 'White',
          },
          {
            value: {
              color: '#f9fafb',
              className: 'bg-gray-50',
            },
            label: 'Gray',
          },
          {
            value: {
              color: '#f0f9ff',
              className: 'bg-blue-50',
            },
            label: 'Blue',
          },
          {
            value: {
              color: '#f7fee7',
              className: 'bg-lime-50',
            },
            label: 'Lime',
          },
        ],
      },
    },
  ],
}

export default PokemonHeader
