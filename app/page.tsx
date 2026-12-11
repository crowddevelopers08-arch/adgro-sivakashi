// import AdvertisementBanner from "@/component/comparison-section";
// import BannerCtaSection from "@/component/banner-cta-section";
// import DermatologistSection from "@/component/dermatologist-section";
// import RequestCallbackSection from "@/component/drag";
// import FAQSection from "@/component/faq";
// import Footer from "@/component/footer";
// import GrohairTopBar from "@/component/header";
// import LocationSection from "@/component/location-section";
// import ClinicVideosResponsiveGrid from "@/component/review";
// import TrustSection from "@/component/trust-section";
// import WhyChooseSection from "@/component/why-choose-section";


// export default function Home() {
//   return (
//     <main className="min-h-screen bg-background">
//       {/* <RedTopAnnouncementBar /> */}
//       <GrohairTopBar />

//       <section id="hero">
//         <BannerCtaSection />
//         {/* <PromoHeroSlider /> */}
//       </section>
//       <section id="hero-details">
//         {/* <AdGloHeroReplica /> */}
//       </section>
//     {/* <HairTreatmentsGrid /> */}
//     <WhyChooseSection />
//    <DermatologistSection />
//    {/* <OurTreatmentsSection /> */}
//    <TrustSection />
//    <LocationSection />

//       {/* <HairConsultationCardExact /> */}
    
//       {/* <section id="why">
//         <ImageCarouselGrid />
//       </section> */}

//     <AdvertisementBanner />
//     <ClinicVideosResponsiveGrid />
//     {/* <InstagramVideosSection /> */}
//       {/* <GloskinHighlightSection /> */}

// <RequestCallbackSection />
//       <section id="faq">
//         <FAQSection />
//       </section>

//         {/* <AppointmentFormnew /> */}

//       <Footer />
//     </main>
//   );
// }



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
