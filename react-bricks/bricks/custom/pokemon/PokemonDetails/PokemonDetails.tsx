import React from 'react'
import { types, Text } from 'react-bricks/rsc'

import imgPreview from './pokemon_details.png'

interface PokemonDetailsProps {
  heightTitle: types.TextValue
  weightTitle: types.TextValue
  abilitiesTitle: types.TextValue
  bgColor: types.IColor & { className: string }
  height: number
  weight: number
  abilities: string[]
}

const PokemonDetails: types.Brick<PokemonDetailsProps> = ({
  heightTitle,
  weightTitle,
  abilitiesTitle,
  bgColor,
  height,
  weight,
  abilities,
}) => {
  return (
    <section className={`py-8 ${bgColor?.className}`}>
      <div className="max-w-3xl mx-auto grid grid-cols-2 gap-6">
        <div
          className={`rounded-2xl p-6 border-blue-100 ${
            bgColor?.color === 'white' ? 'bg-blue-50' : 'bg-white border'
          }`}
        >
          <Text
            propName="heightTitle"
            value={heightTitle}
            placeholder="Title for Height..."
            renderBlock={({ children }) => (
              <h3 className="text-sm text-blue-900/70 uppercase tracking-widest font-bold mb-2">
                {children}
              </h3>
            )}
          />
          <div>
            <span className="text-3xl font-semibold">{height}</span> m
          </div>
        </div>
        <div
          className={`rounded-2xl p-6 border-blue-100 row-span-2 ${
            bgColor?.color === 'white' ? 'bg-blue-50' : 'bg-white border'
          }`}
        >
          <Text
            propName="abilitiesTitle"
            value={abilitiesTitle}
            placeholder="Type a title for types..."
            renderBlock={({ children }) => (
              <h3 className="text-sm text-blue-900/70 uppercase tracking-widest font-bold mb-2">
                {children}
              </h3>
            )}
          />
          <ul className="flex flex-col gap-y-2">
            {abilities?.map((ability) => (
              <li
                className={`mt-2 py-2 px-4 text-lg font-semibold rounded-xl p-6 bg-blue-200 text-blue-950 capitalize`}
                key={ability}
              >
                {ability}
              </li>
            ))}
          </ul>
        </div>
        <div
          className={`rounded-2xl p-6 border-blue-100 ${
            bgColor?.color === 'white' ? 'bg-blue-50' : 'bg-white border'
          }`}
        >
          <Text
            propName="weightTitle"
            value={weightTitle}
            placeholder="Title for Height..."
            renderBlock={({ children }) => (
              <h3 className="text-sm text-blue-900/70 uppercase tracking-widest font-bold mb-2">
                {children}
              </h3>
            )}
          />
          <span className="text-3xl font-semibold">{weight}</span> Kg
        </div>
      </div>
    </section>
  )
}

PokemonDetails.schema = {
  name: 'pokemon-details',
  label: 'Pokemon Details',
  previewImageUrl: imgPreview.src,
  getDefaultProps: () => ({
    heightTitle: 'Height',
    weightTitle: 'Weight',
    abilitiesTitle: 'Abilities',
    bgColor: {
      color: 'white',
      className: 'bg-white',
    },
  }),
  getExternalData: (page, brickProps, args) => {
    if (!args?.pokemon) {
      return {
        height: 0.4,
        weight: 6,
        abilities: ['static', 'lightning-rod'],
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
              color: '#f0f9ff',
              className: 'bg-blue-50',
            },
            label: 'Blue',
          },
        ],
      },
    },
  ],
}

export default PokemonDetails
