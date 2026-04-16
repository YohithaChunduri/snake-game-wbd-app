import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { Track } from '../types';
import { motion } from 'motion/react';

interface MusicPlayerProps {
  tracks: Track[];
  currentIndex: number;
  onTrackChange: (index: number) => void;
}

export default function MusicPlayer({ tracks, currentIndex, onTrackChange }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = tracks[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress || 0);
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleNext = () => {
    onTrackChange((currentIndex + 1) % tracks.length);
    setProgress(0);
  };

  const handlePrev = () => {
    onTrackChange((currentIndex - 1 + tracks.length) % tracks.length);
    setProgress(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <div className="flex items-center justify-center gap-6">
        <button
          onClick={handlePrev}
          className="text-text-primary hover:text-accent-cyan transition-colors"
        >
          <SkipBack size={20} />
        </button>

        <button
          onClick={togglePlay}
          className="w-12 h-12 flex items-center justify-center bg-text-primary text-bg rounded-full hover:scale-105 transition-transform"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>

        <button
          onClick={handleNext}
          className="text-text-primary hover:text-accent-cyan transition-colors"
        >
          <SkipForward size={20} />
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <div className="h-1 bg-border rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-accent-cyan absolute left-0 top-0"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-text-secondary font-mono">
          <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : "0:00"}</span>
          <span>{audioRef.current ? formatTime(audioRef.current.duration) : "0:00"}</span>
        </div>
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
