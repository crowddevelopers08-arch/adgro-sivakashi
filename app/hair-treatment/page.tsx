
import BannerCtaSection from "@/component/regrowth/banner-section";
import ClinicIntro from "@/component/regrowth/clinic-intro";
import SimpleMap from "@/component/regrowth/comparison-section";
import FaqSection from "@/component/regrowth/faq-section";
import Footer from "@/component/regrowth/footer";
import HairProblems from "@/component/regrowth/hair-problems";
import GrohairTopBar from "@/component/regrowth/header";
import IVFHeroExact from "@/component/regrowth/hero-section";
import InstagramVideoSection from "@/component/regrowth/instagram-video-section";
import CareFeaturesExact from "@/component/regrowth/logoslider";
import TestimonialCard from "@/component/regrowth/review";
import ImageGridCarousel from "@/component/regrowth/video";
import WhyBestClinic from "@/component/regrowth/why-best-clinic";
import WhyChooseUs from "@/component/regrowth/why-choose-us";




export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-background">
        <GrohairTopBar />
        <BannerCtaSection />
        <IVFHeroExact />
        {/* <HairTreatmentsBeforeAfter /> */}
        <ImageGridCarousel />
        <ClinicIntro />
        <WhyChooseUs />
        <HairProblems />
        {/* <CareSection /> */}
        <WhyBestClinic />
        <CareFeaturesExact />
        <FaqSection />
        {/* <InstagramVideoSection /> */}
        <TestimonialCard />
        <SimpleMap />
        <Footer />
      </main>
    </>
  );
}
