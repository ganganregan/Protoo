import { useCallback, useEffect, useRef, useState } from "react";
import { tracks } from "../data/portfolioConfig.js";

export default function useAmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrack, setActiveTrack] = useState(0);
  const audioRef = useRef(null);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const { context, oscillators, master } = audio;
    try {
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setTargetAtTime(0, context.currentTime, 0.12);
      window.setTimeout(() => {
        oscillators.forEach((oscillator) => {
          try { oscillator.stop(); } catch { /* already stopped */ }
        });
        context.close();
      }, 500);
    } catch { /* browser is already cleaning up audio */ }
    audioRef.current = null;
    setIsPlaying(false);
  }, []);

  const play = useCallback(async (trackIndex = activeTrack) => {
    stop();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    try {
      const context = new AudioContextClass();
      await context.resume();
      const master = context.createGain();
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;
      master.gain.value = 0.035;
      filter.connect(master);
      master.connect(context.destination);
      const oscillators = tracks[trackIndex].frequencies.map((frequency, index) => {
        const oscillator = context.createOscillator();
        const voice = context.createGain();
        oscillator.type = index === 1 ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        voice.gain.value = index === 0 ? 0.34 : 0.18;
        oscillator.connect(voice);
        voice.connect(filter);
        oscillator.start();
        return oscillator;
      });
      audioRef.current = { context, oscillators, master };
      setActiveTrack(trackIndex);
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, [activeTrack, stop]);

  const toggle = useCallback(() => (isPlaying ? stop() : play(activeTrack)), [activeTrack, isPlaying, play, stop]);
  const selectTrack = useCallback((index) => {
    setActiveTrack(index);
    if (isPlaying) play(index);
  }, [isPlaying, play]);

  useEffect(() => () => {
    const audio = audioRef.current;
    if (audio) {
      audio.oscillators.forEach((oscillator) => {
        try { oscillator.stop(); } catch { /* already stopped */ }
      });
      audio.context.close();
    }
  }, []);

  return { isPlaying, activeTrack, play, stop, toggle, selectTrack };
}
