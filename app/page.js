import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import PopularServices from "@/components/home/PopularServices";
import TrustedBy from "@/components/home/TrustedBy";
import PromoBanner from "@/components/home/PromoBanner";
import Features from "@/components/home/Features";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedBy />
      <Categories />
      <PopularServices />
       <PromoBanner />
      <Features />
      <Footer />
    </>
  );
}