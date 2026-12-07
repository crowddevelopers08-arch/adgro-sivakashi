"use client";

const SimpleMap = () => {
  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
    <div className="w-full bg-white py-8 px-4 max-[470px]:pt-4"style={{fontFamily: "'Outfit', sans-serif"}}>
      <div className="max-w-4xl mx-auto">
        {/* <h2 className="text-2xl font-bold text-center text-[#d3315c] mb-4">
          Visit Us
        </h2> */}
         <h2 className="text-2xl sm:text-3xl text-center pb-4 lg:text-4xl font-bold text-[#ea2424]">
                     Visit Us
                  </h2>
        <div className="w-full h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden shadow">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3479.6438086412472!2d77.79712447502398!3d9.44431459063454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cfe6ff93c8cd%3A0xaec4b11424c76861!2sAdvanced%20GroHair%20%26%20GloSkin%20-%20Sivakasi!5e1!3m2!1sen!2sin!4v1792588963873!5m2!1sen!2sin"
            className="w-full h-full border-0"
            loading="lazy"
            title="Clinic Location"
            allowFullScreen
          />
        </div>
      </div>
    </div>
    </>
  );
};

export default SimpleMap;
