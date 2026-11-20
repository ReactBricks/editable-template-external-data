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
import { getPokemon } from '@/react-bricks/pokemon'

const getData = async (
  slug: any,
  locale: string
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

  const page = await fetchPage({
    slug: 'pokemon-template',
    language: locale,
    config,
    fetchOptions: { next: { revalidate: 3 } },
    getExternalDataArgs: { name: slug },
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
  params: Promise<{ lang: string; slug?: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const pokemon = await getPokemon(slug || 'pikachu')
  return {
    title: pokemon.name,
    description: `Here you can find info about the Pokemon ${pokemon.name}`,
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug?: string }>
}) {
  const { lang, slug } = await params
  const { page, errorNoKeys, errorPage } = await getData(slug, lang)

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
          language={lang}
          editorPath={config.editorPath || '/admin/editor'}
          clickToEditSide={config.clickToEditSide}
        />
      )}
    </>
  )
}
