import { types, wrapClientComponent } from 'react-bricks/rsc'
import { RegisterComponent } from 'react-bricks/rsc/client'

import imgPreview from './pokemon_stats.png'

import {
  PokemonStatsClient,
  PokemonStatsClientProps,
} from './PokemonStatsClient'

const schema: types.IBlockType<PokemonStatsClientProps> = {
  name: 'pokemon-stats',
  label: 'Pokemon Stats',
  previewImageUrl: imgPreview.src,
  getDefaultProps: () => ({
    title: 'Stats',
    bgColor: {
      color: 'white',
      className: 'bg-white',
    },
    barColor: {
      color: '#0d9488',
      className: 'fill-teal-600',
    },
  }),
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
          {
            value: {
              color: '#000',
              className: 'bg-gray-950 dark',
            },
            label: 'Dark',
          },
        ],
      },
    },
    {
      name: 'barColor',
      label: 'Bar Color',
      type: types.SideEditPropType.Select,
      selectOptions: {
        display: types.OptionsDisplay.Color,
        options: [
          {
            value: {
              color: '#0d9488',
              className: 'fill-teal-700/80',
            },
            label: 'Teal',
          },
          {
            value: {
              color: '#0284c7',
              className: 'fill-sky-700/70',
            },
            label: 'Sky',
          },
          {
            value: {
              color: '#2563eb',
              className: 'fill-blue-700/70',
            },
            label: 'Blue',
          },
        ],
      },
    },
  ],
  getExternalData: (page, brickProps, args) => {
    if (!args?.pokemon) {
      return {
        stats: [
          { name: 'hp', value: 35 },
          { name: 'attack', value: 55 },
          { name: 'defense', value: 40 },
          { name: 'special-attack', value: 50 },
          { name: 'special-defense', value: 50 },
          { name: 'speed', value: 90 },
        ],
      }
    }
    return args.pokemon
  },
}

export default wrapClientComponent({
  ClientComponent: PokemonStatsClient,
  RegisterComponent,
  schema,
})
