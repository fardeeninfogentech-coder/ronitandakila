"use client";

import { useEffect, useState, useRef } from "react";

import Hero from "./components/Hero";
import ScratchText from "./components/ScratchText";
import MarriageCountdown from "./components/MarriageCountdown";
import Story from "./components/Story";
import Events from "./components/Events";
import Venue from "./components/Venue";
import RoseHeroTemp from "./components/RoseHeroTemp";
import IntroVideo from "./components/IntroVideo";
export default function Home() {
  const [showScroll, setShowScroll] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY < 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const audioRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio || started) return;
    try {
      audio.volume = 0.3;
      await audio.play();
      setStarted(true);
      setPlaying(true);
    } catch (err) {
      console.log("Audio play failed:", err);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch (err) {
        console.log("Audio play failed:", err);
      }
    }
  };

  useEffect(() => {
    if (started) return;
    const handler = () => startMusic();
    window.addEventListener("click", handler);
    window.addEventListener("touchstart", handler);
    return () => {
      window.removeEventListener("click", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, [started]);

  return (
    <>
      <div className="bg-[#fcecc5] px-5 pb-10">
        <button
          onClick={(e) => {
            e.stopPropagation();
            started ? toggleMusic() : startMusic();
          }}
          className="fixed bottom-4 right-4 z-50 bg-[#C78617] text-white px-3 py-1.5 rounded-xl text-xl"
        >
          {playing ? "⏸" : "▶"}
        </button>
        <IntroVideo />
        <audio
          ref={audioRef}
          src="/assets/song.mp3"
          loop
          preload="auto"
          playsInline
        />

        <div className="fixed bottom-20 right-2 z-50 flex flex-col items-center">
          <button
            type="button"
            onClick={() => {
              window.scrollBy({
                top: window.innerHeight * 0.7,
                behavior: "smooth",
              });
            }}
            className="flex flex-col items-center gap-2 text-[#fff]"
            aria-label="Scroll down to explore"
          >
            <span className="flex h-16 w-6 items-center justify-center rounded-full border-2 border-[#C78617] bg-[#C78617] cursor-pointer">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m7 10 5 5 5-5" />
                <path d="m7 5 5 5 5-5" />
              </svg>
            </span>

            <span className="animate-pulse text-[12px] tracking-[2px] poppins-bold  font-bold text-[#C78617]">
              SCROLL <br /> DOWN
            </span>
          </button>
        </div>

        <div className="pointer-events-none fixed inset-0 z-20 h-screen w-screen">
          <RoseHeroTemp />
        </div>
        <Hero />
        <div className="text-center mt-32">
          <p className="text-[12px] md:text-2xl text-[#C78617] cormorant-garamond uppercase tracking-[4px] font-semibold">
            The Date
          </p>
          <h2 className="text-[#C78617] cormorant-upright-regular text-center md:text-4xl text-[38px] lg:text-[60px] leading-tight mt-2">
            Save the Date
          </h2>
          <p className="mt-4 cormorant-garamond text-[14px] italic leading-relaxed text-[#5c5959]">
            Scratch the gold to unveil our special day
          </p>
          <ScratchText />
          <p className="mt-2 cormorant-garamond text-[10px]  uppercase tracking-[4px]  text-[#5c5959]  text-center">
            ✦ see you there ✦
          </p>
        </div>
        <MarriageCountdown />
        <Story />
        <Events />
        <Venue />
      </div>
    </>
  );
}
