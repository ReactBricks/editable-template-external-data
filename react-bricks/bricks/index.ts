import { types } from 'react-bricks/rsc'

import HeroUnit from './custom/MyHeroUnit'
import Pokemon from './custom/pokemon/Pokemon'
// import RegisterBrick from './custom/RegisterBrick/RegisterBrick'
import reactBricksUITheme from './react-bricks-ui'
import PokemonMoves from './custom/pokemon/PokemonMoves'
import PokemonHeader from './custom/pokemon/PokemonHeader'
import PokemonDetails from './custom/pokemon/PokemonDetails'
import PokemonStats from './custom/pokemon/PokemonStats'

const bricks: types.Theme[] = [
  reactBricksUITheme, // React Bricks UI
  {
    themeName: 'Default',
    categories: [
      {
        categoryName: 'Custom bricks',
        bricks: [
          HeroUnit,
          Pokemon,
          PokemonHeader,
          PokemonDetails,
          PokemonMoves,
          PokemonStats,
        ], // Custom Bricks
      },
    ],
  },
]

// const bricks = [HeroUnit]

export default bricks
