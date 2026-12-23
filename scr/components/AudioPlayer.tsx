import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

/**
 * Optional copyright-free ambient music synthesizer built with Web Audio API.
 * Never autoplays before explicit user interaction.
 */
export function AudioPlayer() {
  const [isSupported, setIsSupported] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  // Warm major-9th harmonic progression in D major (Hz)
  const chordProgression = useRef<number[][]>([
    [146.83, 220.0, 293.66, 369.99, 440.0], // Dmaj7
    [123.47, 185.0, 246.94, 329.63, 369.99], // Bm9
    [196.0, 246.94, 293.66, 369.99, 440.0], // Gmaj9
    [164.81, 220.0, 277.18, 329.63, 493.88], // A11/E
  ]);

  const stopScheduler = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const playNote = useCallback((ctx: AudioContext, destination: AudioNode, freq: number, delay: number, duration: number, peak: number) => {
    const osc = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    const startTime = ctx.currentTime + delay;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.setValueAtTime(freq * 2, startTime);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.1, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, startTime);
    filter.frequency.exponentialRampToValueAtTime(420, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(destination);

    osc.start(startTime);
    oscHarmonic.start(startTime);
    osc.stop(startTime + duration + 0.05);
    oscHarmonic.stop(startTime + duration + 0.05);
  }, []);

  const playChordStep = useCallback(
    (ctx: AudioContext, masterGain: GainNode) => {
      const chords = chordProgression.current;
      const chord = chords[stepRef.current % chords.length];
      stepRef.current += 1;

      // Soft warm pad bass
      playNote(ctx, masterGain, chord[0] * 0.5, 0, 4.4, 0.14);
      // Gentle arpeggiated notes
      chord.forEach((freq, idx) => {
        playNote(ctx, masterGain, freq, idx * 0.48, 3.4, idx === chord.length - 1 ? 0.075 : 0.06);
      });
    },
    [playNote]
  );

  const ensureContext = useCallback(() => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      setIsSupported(false);
      return null;
    }

    if (!audioCtxRef.current) {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isMuted ? 0 : 0.32, ctx.currentTime);
      masterGain.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = masterGain;
    }
    return audioCtxRef.current;
  }, [isMuted]);

  const togglePlay = async () => {
    if (!isSupported) return;

    if (isPlaying) {
      stopScheduler();
      setIsPlaying(false);
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.12);
      }
      return;
    }

    try {
      const ctx = ensureContext();
      if (!ctx || !masterGainRef.current) return;

      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      masterGainRef.current.gain.setTargetAtTime(isMuted ? 0 : 0.32, ctx.currentTime, 0.18);
      playChordStep(ctx, masterGainRef.current);

      stopScheduler();
      intervalRef.current = window.setInterval(() => {
        if (audioCtxRef.current && masterGainRef.current) {
          playChordStep(audioCtxRef.current, masterGainRef.current);
        }
      }, 4200);

      setIsPlaying(true);
    } catch {
      setIsSupported(false);
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (masterGainRef.current && audioCtxRef.current && isPlaying) {
      masterGainRef.current.gain.setTargetAtTime(
        nextMuted ? 0 : 0.32,
        audioCtxRef.current.currentTime,
        0.08
      );
    }
  };

  useEffect(() => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      setIsSupported(false);
    }

    return () => {
      stopScheduler();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [stopScheduler]);

  if (!isSupported) {
    return null;
  }

  return (
    <div
      className="fixed bottom-4 left-4 z-40 flex items-center gap-1 rounded-full border border-[#E9EEF7]/15 bg-[#0A1428]/85 px-2 py-1.5 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
      role="group"
      aria-label="کنترل موسیقی آرام‌بخش"
    >
      <button
        type="button"
        onClick={togglePlay}
        className="flex min-h-[36px] items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-[#E9EEF7] transition-colors hover:bg-[#142747] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6AF62] whitespace-nowrap shrink-0 cursor-pointer"
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'توقف موسیقی پس‌زمینه' : 'پخش موسیقی پس‌زمینه'}
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5 text-[#D6AF62]" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 text-[#D6AF62]" aria-hidden="true" />
        )}
        <span>{isPlaying ? 'توقف موسیقی' : 'موسیقی آرام'}</span>
      </button>

      <div className="h-4 w-px bg-[#E9EEF7]/15" aria-hidden="true" />

      <button
        type="button"
        onClick={toggleMute}
        className="flex h-9 w-9 items-center justify-center rounded-full text-[#E9EEF7]/85 transition-colors hover:bg-[#142747] hover:text-[#E9EEF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6AF62] shrink-0 cursor-pointer"
        aria-pressed={isMuted}
        aria-label={isMuted ? 'باز کردن صدا' : 'بی‌صدا کردن موسیقی'}
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4 text-[#E9EEF7]/65" aria-hidden="true" />
        ) : (
          <Volume2 className="h-4 w-4 text-[#42C7D9]" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
