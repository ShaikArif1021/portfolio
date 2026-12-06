"use client";

import { useState, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function SoundAmbienceToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const gainRef = useRef(null);

  const toggleSound = () => {
    if (!isPlaying) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;

        // Create warm subtle ambient drone (432Hz harmonic / binaural vibe)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = "sine";
        osc.frequency.setValueAtTime(55, ctx.currentTime); // Low A hum

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(180, ctx.currentTime);

        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 2);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        oscRef.current = osc;
        gainRef.current = gain;
        setIsPlaying(true);
      } catch (err) {
        console.warn("Audio Context init blocked or unsupported", err);
      }
    } else {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.8
        );
        setTimeout(() => {
          oscRef.current?.stop();
          audioCtxRef.current?.close();
          setIsPlaying(false);
        }, 850);
      } else {
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <button
        onClick={toggleSound}
        className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#0c0e14]/80 backdrop-blur-md border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white transition-all text-xs font-mono cursor-pointer"
        aria-label="Toggle subtle ambient drone"
        title="Toggle subtle cinematic ambient audio"
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-[#a3e635] animate-pulse" />
            <span className="hidden sm:inline text-[10px] text-[#a3e635]">SOUND ON</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-zinc-500" />
            <span className="hidden sm:inline text-[10px]">SOUND OFF</span>
          </>
        )}
      </button>
    </div>
  );
}
