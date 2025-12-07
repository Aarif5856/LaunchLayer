import { HeroDefault } from "./hero-default"
import { HeroSplit } from "./hero-split"
import { HeroBackgroundImage } from "./hero-background-image"
import { layoutConfig } from "@/config/layout"

export const heroVariants = {
  default: HeroDefault,
  split: HeroSplit,
  backgroundImage: HeroBackgroundImage,
}

export function HeroSection() {
  const HeroComponent = heroVariants[layoutConfig.heroVariant]
  return <HeroComponent />
}

