import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import TrendingSection from "@/components/TrendingSection";
import TopSelling from "@/components/TopSelling";
import ReviewsSection from "@/components/ReviewsSection";
import O2Section from "@/components/O2Section";
import Footer from "@/components/Footer";
import {
  navLinks,
  heroData,
  trendingPlants,
  topSellingPlants,
  reviews,
  o2Data,
  footerLinks,
} from "@/data";

export default function Home() {
  return (
    <>
      <Navbar links={navLinks} />

      <main>
        <HeroBanner data={heroData} />
        <TrendingSection plants={trendingPlants} />
        <TopSelling plants={topSellingPlants} />
        <ReviewsSection reviews={reviews} />
        <O2Section data={o2Data} />
      </main>

      <Footer links={footerLinks} />
    </>
  );
}
