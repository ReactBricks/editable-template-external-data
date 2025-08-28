//import { randomInt } from 'crypto'

type Variant = {
  variantId: string
  slug: string
  weight: number
}

type Test = {
  testId: string
  slug: string
  variants: Variant[]
}

type ABTestingConfig = {
  tests: Test[]
}

export function selectVariant(
  testId: string,
  config: ABTestingConfig
): Variant | null {
  const test = config.tests.find((t) => t.testId === testId)
  if (!test) return null

  const totalWeight = test.variants.reduce((sum, v) => sum + v.weight, 0)
  //const rand = randomInt(0, totalWeight)
  const rand = Math.random() * totalWeight

  let cumulative = 0
  for (const variant of test.variants) {
    cumulative += variant.weight
    if (rand < cumulative) return variant
  }

  return null
}
