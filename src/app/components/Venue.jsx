"use client";
import { Phone } from "lucide-react";
export default function Venue() {
  const mapUrl = "https://maps.app.goo.gl/bcM8f3AfSzL1Wgnr6";

  const embedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3469.210995751866!2d74.31910267557332!3d29.597552039606104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3916f3506ffa992f%3A0x729b198602b9ae06!2sGM%20RESORTS!5e0!3m2!1sen!2sin!4v1795957216508!5m2!1sen!2sin";

  return (
    <>
      <div className="mt-30">
        <p className="text-[12px] md:text-2xl text-[#C78617] cormorant-garamond uppercase tracking-[4px] font-semibold text-center">
          Weather at a Glance
        </p>
        <h2 className="text-[#C78617] cormorant-upright-regular text-center md:text-4xl text-[38px] lg:text-[60px] leading-tight mt-2">
          A Guide for Guests
        </h2>
        <div className="my-6 flex w-full items-center justify-center gap-4">
          <span className="h-px w-11 bg-gradient-to-r from-transparent to-[#d9a64e]" />
          <span className="text-lg leading-none text-[#b97b17]">✦</span>
          <span className="h-px w-11 bg-gradient-to-l from-transparent to-[#d9a64e]" />
        </div>

 <div className="flex justify-center items-center">
          <img src="/assets/weather.png" className="w-20"/>
        </div>
        <p className="text-[20px] md:text-[16px] cormorant-garamond text-[#C78617] text-center mt-6">
            22°C – 25°C <br/>
            </p>
 <h2 className="text-[#C78617] cormorant-upright-regular font-semibold text-center md:text-3xl text-[26px] lg:text-[40px] leading-tight ">
         Weather
        </h2>
<p className="text-[15px] md:text-[16px] cormorant-garamond text-[#C78617] text-center">
             A delightful day awaits with <br/> pleasant weather and mild<br/> temperatures.
            </p>



      </div>

      <div className="mt-30">
        <p className="text-[12px] md:text-2xl text-[#C78617] cormorant-garamond uppercase tracking-[4px] font-semibold text-center">
          Your Presence Matters
        </p>
        <h2 className="text-[#C78617] cormorant-upright-regular text-center md:text-4xl text-[38px] lg:text-[60px] leading-tight mt-2">
          RSVP
        </h2>
        <div className="my-6 flex w-full items-center justify-center gap-4">
          <span className="h-px w-11 bg-gradient-to-r from-transparent to-[#d9a64e]" />
          <span className="text-lg leading-none text-[#b97b17]">✦</span>
          <span className="h-px w-11 bg-gradient-to-l from-transparent to-[#d9a64e]" />
        </div>

        <div
          className="relative mx-auto flex max-w-[355px] md:max-w-[455px] mt-10 flex-col items-center overflow-hidden rounded-[32px] border border-[#d9c18a] px-6 py-10 text-center text-[#fff1c9] shadow-[0_12px_35px_rgba(91,104,65,0.15)]"
          style={{
            background:
              "linear-gradient(160deg, #819977 0%, #718c65 48%, #31583b 100%)",
          }}
        >
          {/* Decorative golden particles */}

          {/* Top ornament */}
          <div className="mb-10 flex h-8 items-center justify-center">
            <span className="text-[34px] text-[#fff0bd] drop-shadow-[0_0_12px_rgba(255,240,189,0.5)]">
              ✦
            </span>
          </div>

          {/* Blessing message */}
          <div className="relative z-10  text-[13px] md:text-[16px] italic cormorant-garamond leading-[1.8] text-[#fff5d9]">
            <p>
              Sealed with sacred vows, blessed by two loving families,and guided
              by the divine — we begin our forever with grateful and joyful
              hearts.
            </p>

            <p className="mt-4">
              We cannot wait to celebrate this beautiful chapter with you.
            </p>
          </div>

          {/* Divider */}
          <div className="my-4 flex w-full items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#e6d09a]/80" />
            <span className="text-[15px] text-[#f8df96]">✦</span>
            <span className="h-px w-12 bg-[#e6d09a]/80" />
          </div>

          {/* Couple names */}
          <div className="relative z-10">
            <h1
              className="text-[39px] leading-tight text-[#f5d580] sm:text-[42px]"
              style={{ fontFamily: "'Pinyon Script', cursive" }}
            >
              Ronit <br />
              <span className="text-[29px]">&</span>
            </h1>

            <h2
              className="mt-1 text-[43px] leading-tight text-[#f5d580] sm:text-[46px]"
              style={{ fontFamily: "'Pinyon Script', cursive" }}
            >
              Akila
            </h2>
          </div>
          <div className="my-3 flex w-full items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#e6d09a]/80" />
            <span className="text-[15px] text-[#f8df96]">✦</span>
            <span className="h-px w-12 bg-[#e6d09a]/80" />
          </div>
          {/* Wedding date */}

          {/* Footer divider */}
          {/* <div className="mt-10 h-px w-full bg-[#d8d6a8]/35" /> */}

          {/* Credits */}
          {/* <div className="relative z-10 mt-6 cormorant-garamond text-[9px] font-semibold uppercase leading-[1.8] tracking-[3px] text-[#e1d9b7]">
          <p>Made with love for Ronit  &</p>
          <p>Akila</p>
        </div> */}
<div className="flex flex-col items-center gap-1 mt-1">
  <p className="flex items-center gap-2 text-[20px] italic text-[#f3d17c] cormorant-garamond">
    <Phone size={16} />
    9784842021
  </p>
  <p className="flex items-center gap-2 text-[20px] italic text-[#f3d17c] cormorant-garamond">
    <Phone size={16} />
    9414481120
  </p>
</div>
          <p className="mt-1 text-[25px] italic text-[#f3d17c] cormorant-garamond">
            Warm Regards
          </p>
          <p className="mt-2 text-[15px] md:text-[16px] italic cormorant-garamond leading-[1.8] text-[#fff5d9]">
            Subhash Chander Singla <br />
            Naveen Singla
            <br />
            Ajay Singla
            <br />
            Amit Singla
            <br />
            Rakesh Singla
            <br />
            Dheeraj Singla
            <br />
            Abhijay, Arnav, Viransh & Jaivardhan
          </p>
          <p className="mt-2 text-[15px] md:text-[16px] italic cormorant-garamond leading-[1.8] text-[#f3d17c]">
            With Special Thanks
          </p>

          <p className="mt-2 text-[15px] md:text-[16px] italic cormorant-garamond leading-[1.8] text-[#fff5d9]">
            Jitesh Goyal
            <br />
            Munish Goyal
          </p>

          <p className="mt-1 text-[25px] italic text-[#f3d17c] cormorant-garamond">
            Firms
          </p>
          <p className="mt-2 text-[15px] md:text-[16px] italic cormorant-garamond leading-[1.8] text-[#fff5d9]">
            Khushi Ram Chanan Ram
            <br />
            K.C. Singla Industries
            <br />
            Ardhan Plywood Industries
            <br />
            Artino Quartz Pvt Ltd
          </p>

          <div className="my-3 flex w-full items-center justify-center gap-3">
            <span className="text-[15px] text-[#f8df96]">✦</span>
            <span className="h-px w-12 bg-[#e6d09a]/80" />
            <span className="text-[15px] text-[#f8df96]">✦</span>
          </div>
        </div>

        <p className="text-[12px] md:text-2xl text-[#C78617] cormorant-garamond uppercase tracking-[4px] font-semibold text-center mt-30">
          Find Us Here
        </p>
        <h2 className="text-[#C78617] cormorant-upright-regular text-center md:text-4xl text-[38px] lg:text-[60px] leading-tight mt-2">
          The Venue
        </h2>
        <div className="my-6 flex w-full items-center justify-center gap-4">
          <span className="h-px w-11 bg-gradient-to-r from-transparent to-[#d9a64e]" />
          <span className="text-lg leading-none text-[#b97b17]">✦</span>
          <span className="h-px w-11 bg-gradient-to-l from-transparent to-[#d9a64e]" />
        </div>

        <div className="mx-auto max-w-[360px] overflow-hidden rounded-[24px]  border border-[#f0d9ac] bg-[#fffaf1] shadow-[0_12px_30px_rgba(176,125,35,0.10)]">
          {/* Google Maps */}
          <div className="relative h-[265px] w-full overflow-hidden">
            <iframe
              src={embedUrl}
              title="Astro Celebrations Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            />
          </div>

          {/* Venue Details */}
          <div className="flex flex-col items-center px-5 pb-6 pt-6 text-center">
            <h2 className="text-[27px] leading-tight text-[#d99a2b] cormorant-upright-regular">
              Celebrations
            </h2>

            <p className="cormorant-garamond mt-4 text-[14px] italic leading-[1.6] text-[#88796b]">
              GM RESORTS
              <br /> Satipura bypass, Hanumangarh, <br />
              Rajasthan 335513
            </p>

            {/* Open in Maps Button */}
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-w-[150px] items-center justify-center rounded-full bg-gradient-to-r from-[#eab747] to-[#d99a24] px-7 py-3.5 font-serif text-[10px] font-semibold uppercase tracking-[3px] text-white shadow-[0_5px_14px_rgba(201,145,36,0.15)] transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Open in Maps
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
