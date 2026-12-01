import ExploreMenu from "@/components/home/ExploreMenu";
import SignatureDesi from "@/components/home/SignatureDesi";
import TopDeals from "@/components/home/TopDeals";
import Hero from "@/components/home/Hero";
import CulinarySecrets from "@/components/home/CulinarySecrets";
import DealsSlider from "@/components/home/DealsSlider";
// import PromoBanners from "@/components/home/PromoBanners";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] relative overflow-x-hidden">
      <Hero />
      <DealsSlider />
      <ExploreMenu />
      <SignatureDesi />
      <TopDeals />
      <CulinarySecrets />
      {/* <PromoBanners /> */}
    </main>
  );
}
