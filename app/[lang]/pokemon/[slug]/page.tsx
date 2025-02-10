import type { Metadata } from 'next'
import {
  JsonLd,
  PageViewer,
  cleanPage,
  fetchPage,
  fetchPages,
  getBricks,
  getMetadata,
  types,
} from 'react-bricks/rsc'
import { ClickToEdit } from 'react-bricks/rsc/client'

import ErrorNoKeys from '@/components/errorNoKeys'
import ErrorNoPage from '@/components/errorNoPage'
import config from '@/react-bricks/config'

const getData = async (
  slug: any
): Promise<{
  page: types.Page | null
  errorNoKeys: boolean
  errorPage: boolean
}> => {
  let errorNoKeys: boolean = false
  let errorPage: boolean = false

  if (!config.apiKey) {
    errorNoKeys = true

    return {
      page: null,
      errorNoKeys,
      errorPage,
    }
  }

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

  const pokemon = await fetchPokemon(slug)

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

  const page = await fetchPage({
    slug: 'pokemon-template',
    config,
    fetchOptions: { next: { revalidate: 3 } },
    getExternalDataArgs: { pokemon: myPokemon },
  }).catch(() => {
    errorPage = true
    return null
  })

  return {
    page,
    errorNoKeys,
    errorPage,
  }
}

export async function generateStaticParams({
  params,
}: {
  params: { lang: string }
}) {
  if (!config.apiKey) {
    return []
  }

  const pokemons = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100')
    .then((response) => response.json())
    .then((data) => data.results)

  type PokemonFromList = {
    name: string
  }

  const pages = pokemons.map((pokemon: PokemonFromList) => ({
    slug: pokemon.name,
  }))

  return pages
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const { page } = await getData(params.slug)
  if (!page?.meta) {
    return {}
  }

  return getMetadata(page)
}

export default async function Page({
  params,
}: {
  params: { lang: string; slug?: string[] }
}) {
  const { page, errorNoKeys, errorPage } = await getData(params.slug)

  // Clean the received content
  // Removes unknown or not allowed bricks
  const bricks = getBricks()
  const pageOk = page ? cleanPage(page, config.pageTypes || [], bricks) : null

  return (
    <>
      {page?.meta && <JsonLd page={page}></JsonLd>}
      {pageOk && !errorPage && !errorNoKeys && (
        <PageViewer page={pageOk} main />
      )}
      {errorNoKeys && <ErrorNoKeys />}
      {errorPage && <ErrorNoPage />}
      {pageOk && config && (
        <ClickToEdit
          pageId={pageOk?.id}
          language={params.lang}
          editorPath={config.editorPath || '/admin/editor'}
          clickToEditSide={config.clickToEditSide}
        />
      )}
    </>
  )
}
