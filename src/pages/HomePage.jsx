import React from 'react';
import Ticker        from '../components/Ticker/Ticker';
import HeroSlider    from '../components/HeroSlider/HeroSlider';
import CategoryStrip from '../components/CategoryStrip/CategoryStrip';
import Bestsellers   from '../components/Bestsellers/Bestsellers';
import IconsSection  from '../components/IconsSection/IconsSection';
import WeddingEdit   from '../components/WeddingEdit/WeddingEdit';
import BudgetSection from '../components/BudgetSection/BudgetSection';
import BlogSection   from '../components/BlogSection/BlogSection';
import TrustBar      from '../components/TrustBar/TrustBar';
import { WOMEN_CATEGORIES, MEN_CATEGORIES } from '../data/constants';

export default function HomePage() {
  return (
    <>
      {/* Ticker always on top */}
      <Ticker />

      {/* Full-viewport hero (sits behind fixed navbar) */}
      <HeroSlider />

      {/* Women's category tiles */}
      <CategoryStrip
        categories={WOMEN_CATEGORIES}
        label="EXPLORE"
        title="WOMEN'S COLLECTION"
      />

      {/* Bestsellers product grid */}
      <Bestsellers />

      {/* Celebrity feature */}
      <IconsSection />

      {/* Men's category tiles */}
      <CategoryStrip
        categories={MEN_CATEGORIES}
        label="FOR HIM"
        title="MEN'S COLLECTION"
      />

      {/* Wedding edits */}
      <WeddingEdit />

      {/* Budget shopping */}
      <BudgetSection />

      {/* Blog / stories */}
      <BlogSection />

      {/* Trust-bar strip */}
      <TrustBar />
    </>
  );
}
