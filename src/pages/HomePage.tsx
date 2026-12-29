import { CollectionPanels } from '../components/home/CollectionPanels.tsx'
import { Hero } from '../components/home/Hero.tsx'
import { Manifesto } from '../components/home/Manifesto.tsx'
import { Materials } from '../components/home/Materials.tsx'
import { NewArrivals } from '../components/home/NewArrivals.tsx'
import { SizeRun } from '../components/home/SizeRun.tsx'
import { TrendingRail } from '../components/home/TrendingRail.tsx'
import { useTitle } from '../hooks/useTitle.ts'

export default function HomePage() {
  useTitle('SNKRS')
  return (
    <>
      <Hero />
      <SizeRun />
      <NewArrivals />
      <Manifesto />
      <CollectionPanels />
      <TrendingRail />
      <Materials />
    </>
  )
}
