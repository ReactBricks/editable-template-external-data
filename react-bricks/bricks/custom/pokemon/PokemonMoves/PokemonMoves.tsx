import React from 'react'
import { types, Text } from 'react-bricks/rsc'

import imgPreview from './pokemon_moves.png'

interface PokemonMovesProps {
  title: types.TextValue
  badgeColor: types.IColor & { className: string }
  maxNumber: number
  moves: string[]
}

const PokemonMoves: types.Brick<PokemonMovesProps> = ({
  title,
  badgeColor,
  maxNumber,
  moves,
}) => {
  return (
    <section className="py-8">
      <div className="max-w-3xl mx-auto">
        <Text
          propName="title"
          value={title}
          placeholder="Type a title..."
          renderBlock={({ children }) => (
            <h3 className="text-sm text-blue-900/70 uppercase tracking-widest font-bold mb-2">
              {children}
            </h3>
          )}
        />

        <div className="">
          <ul className="flex items-center flex-wrap gap-x-2">
            {moves?.slice(0, maxNumber).map((move) => (
              <li
                className={`mt-2 py-0.5 px-2 font-semibold rounded-lg ${badgeColor?.className}`}
                key={move}
              >
                {move}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

PokemonMoves.schema = {
  name: 'pokemon-moves',
  label: 'Pokemon Moves',
  previewImageUrl: imgPreview.src,
  getDefaultProps: () => ({
    title: 'Moves',
    badgeColor: {
      color: 'blue',
      className: 'bg-blue-200 text-blue-950',
    },
    maxNumber: 200,
  }),
  getExternalData: (page, brickProps, args) => {
    if (!args?.pokemon) {
      return {
        moves: [
          'mega-punch',
          'pay-day',
          'thunder-punch',
          'slam',
          'double-kick',
          'mega-kick',
          'headbutt',
          'body-slam',
          'take-down',
          'double-edge',
          'tail-whip',
          'growl',
          'surf',
          'submission',
          'counter',
          'seismic-toss',
          'strength',
          'thunder-shock',
          'thunderbolt',
          'thunder-wave',
          'thunder',
          'dig',
          'toxic',
          'agility',
          'quick-attack',
          'rage',
          'mimic',
          'double-team',
          'defense-curl',
          'light-screen',
          'reflect',
          'bide',
          'swift',
          'skull-bash',
          'flash',
          'rest',
        ],
      }
    }
    return args.pokemon
  },

  // Sidebar Edit controls for props
  sideEditProps: [
    {
      name: 'badgeColor',
      label: 'Badges Color',
      type: types.SideEditPropType.Select,
      selectOptions: {
        display: types.OptionsDisplay.Color,
        options: [
          {
            value: {
              color: '#bfdbfe',
              className: 'bg-blue-200 text-blue-950',
            },
            label: 'Blue',
          },
          {
            value: {
              color: '#a5f3fc',
              className: 'bg-cyan-400/50 text-cyan-950',
            },
            label: 'Cyan',
          },
          {
            value: {
              color: '#fde68a',
              className: 'bg-amber-200 text-amber-950',
            },
            label: 'Amber',
          },
          {
            value: {
              color: '#f5d0fe',
              className: 'bg-fuchsia-200 text-fuchsia-950',
            },
            label: 'Fuchsia',
          },
        ],
      },
    },
    {
      name: 'maxNumber',
      label: 'Max number of moves',
      type: types.SideEditPropType.Range,
      rangeOptions: {
        min: 20,
        max: 200,
        step: 20,
      },
    },
  ],
}

export default PokemonMoves
