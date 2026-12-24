import Hero from "@/components/slide/Hero";
import Marquee from "@/components/slide/Marquee";
import Values from "@/components/body/home/Values";
import FeaturedProducts from "@/components/body/home/FeaturedProducts";
import TeaPairing from "@/components/body/home/TeaPairing";
import Regions from "@/components/body/home/Regions";
import GiftBanner from "@/components/body/home/GiftBanner";
import Artisan from "@/components/body/home/Artisan";
import Testimonials from "@/components/body/home/Testimonials";
import LatestPosts from "@/components/body/home/LatestPosts";

export const metadata = { title: "Hương Vị Xưa — Tiệm Bánh Truyền Thống Thủ Công Từ 1986" };

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Values />
      <FeaturedProducts />
      <TeaPairing />
      <Regions />
      <GiftBanner />
      <Artisan />
      <Testimonials />
      <LatestPosts />
    </main>
  );
}
