'use client'

import { useReactBricksContext, usePageValues } from 'react-bricks/rsc/client'

import { Bar, BarChart, LabelList, XAxis, YAxis } from 'recharts'

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

import { types, Text } from 'react-bricks/rsc'

const chartConfig = {} satisfies ChartConfig

export interface PokemonStatsClientProps {
  title: types.TextValue
  bgColor: types.IColor & { className: string }
  barColor: types.IColor & { className: string }
  stats: { name: string; value: number }[]
}

export function PokemonStatsClient({
  title,
  bgColor,
  barColor,
  stats,
}: PokemonStatsClientProps) {
  const { isRtlLanguage } = useReactBricksContext()
  const [page] = usePageValues()
  const isRtl = isRtlLanguage({ language: page.language })
  return (
    <section className={`py-8 ${bgColor?.className}`}>
      <div className="max-w-3xl mx-auto">
        <div className="rounded-2xl border border-blue-100 dark:border-blue-200/10 bg-white dark:bg-white/5">
          <div className="rounded-t-2xl px-6 py-3 bg-blue-500/5 dark:bg-blue-200/10">
            <Text
              propName="title"
              value={title}
              placeholder="Type a title..."
              renderBlock={({ children }) => (
                <h3 className="text-sm text-blue-900/70 dark:text-white/90 uppercase tracking-widest font-bold">
                  {children}
                </h3>
              )}
            />
          </div>
          <div className="px-6 py-6">
            <ChartContainer config={chartConfig} className="w-full aspect-[3]">
              <BarChart
                accessibilityLayer
                data={stats}
                layout="vertical"
                margin={
                  {
                    //left: 120,
                    //left: -20,
                  }
                }
              >
                <XAxis type="number" dataKey="value" hide reversed={isRtl} />
                <YAxis
                  dataKey="name"
                  type="category"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  className="text-base capitalize"
                  hide
                  //tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Bar dataKey="value" className={barColor?.className} radius={5}>
                  <LabelList
                    dataKey="name"
                    position="insideLeft"
                    offset={8}
                    fill="currentColor"
                    className="text-white capitalize"
                    fontSize={16}
                    fontWeight={600}
                  />
                  <LabelList
                    dataKey="value"
                    position="right"
                    offset={8}
                    fill="currentColor"
                    className="text-gray-700 dark:text-white"
                    fontSize={14}
                  />
                </Bar>
              </BarChart>
            </ChartContainer>
          </div>
        </div>
      </div>
    </section>
  )
}
