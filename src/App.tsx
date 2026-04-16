import React, { useState, useEffect } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Track } from './types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Electric Dreams',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    color: '#00FFD1'
  },
  {
    id: '2',
    title: 'Cyber City',
    artist: 'Neon Pulse',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    color: '#FF007A'
  },
  {
    id: '3',
    title: 'Digital Sunset',
    artist: 'Silicon Soul',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    color: '#FFD700'
  },
  {
    id: '4',
    title: 'Oo Antava (Peelings)',
    artist: 'Pushpa: The Rise',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    color: '#FF4500'
  }
];

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  return (
    <div className="h-screen w-screen grid grid-cols-[280px_1fr_240px] grid-rows-[60px_1fr_100px] bg-border gap-[1px]">
      {/* Header */}
      <header className="col-span-3 bg-bg flex items-center px-6 justify-between border-b border-border">
        <div className="font-extrabold text-sm tracking-[0.2em] uppercase text-accent-cyan">
          NEON // SYNTH
        </div>
        <div className="flex gap-8 text-[11px] uppercase tracking-[0.1em]">
          <div className="flex items-center">
            <span className="text-text-secondary mr-2">SCORE</span>
            <span className="text-text-primary">{score.toString().padStart(5, '0')}</span>
          </div>
          <div className="flex items-center">
            <span className="text-text-secondary mr-2">HIGH SCORE</span>
            <span className="text-text-primary">{highScore.toString().padStart(5, '0')}</span>
          </div>
          <div className="flex items-center">
            <span className="text-text-secondary mr-2">LEVEL</span>
            <span className="text-text-primary">{(Math.floor(score / 100) + 1).toString().padStart(2, '0')}</span>
          </div>
        </div>
      </header>

      {/* Sidebar - Library */}
      <aside className="bg-bg p-6 border-r border-border overflow-y-auto">
        <h2 className="text-[10px] uppercase tracking-[0.15em] text-text-secondary mb-4">LIBRARY</h2>
        <div className="flex flex-col gap-2">
          {DUMMY_TRACKS.map((track, index) => (
            <div 
              key={track.id}
              onClick={() => setCurrentTrackIndex(index)}
              className={`flex items-center p-3 rounded cursor-pointer transition-all duration-200 border ${
                currentTrackIndex === index 
                ? 'bg-surface border-accent-cyan' 
                : 'bg-transparent border-transparent hover:bg-surface/50'
              }`}
            >
              <div 
                className="w-10 h-10 rounded mr-3 flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${track.color}, #000)` }}
              />
              <div className="overflow-hidden">
                <span className="block text-[13px] font-semibold truncate text-text-primary">{track.title}</span>
                <span className="block text-[11px] text-text-secondary truncate">{track.artist}</span>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main - Game */}
      <main className="bg-[#080808] flex items-center justify-center relative">
        <SnakeGame 
          onScoreChange={(s) => setScore(s)} 
          onHighScoreChange={(hs) => setHighScore(hs)}
        />
      </main>

      {/* Right Panel - Frequency & Info */}
      <aside className="bg-bg p-6 border-l border-border flex flex-col gap-10">
        <div>
          <h2 className="text-[10px] uppercase tracking-[0.15em] text-text-secondary mb-4">FREQUENCY</h2>
          <div className="h-[120px] flex items-end gap-[3px]">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: ["20%", "60%", "40%", "90%", "30%"] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                className="flex-1 bg-accent-cyan opacity-50"
              />
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-[10px] uppercase tracking-[0.15em] text-text-secondary mb-4">CONTROLS</h2>
          <p className="text-[11px] leading-relaxed text-text-secondary">
            Use arrow keys to navigate the grid. Music pace accelerates with score.
          </p>
        </div>
      </aside>

      {/* Footer - Player Bar */}
      <footer className="col-span-3 bg-surface border-t border-border grid grid-cols-[280px_1fr_280px] items-center px-6">
        <div className="flex flex-col">
          <div className="text-sm font-bold text-text-primary">{DUMMY_TRACKS[currentTrackIndex].title}</div>
          <div className="text-[11px] text-text-secondary">{DUMMY_TRACKS[currentTrackIndex].artist}</div>
        </div>
        
        <div className="flex flex-col gap-2 w-full max-w-[500px] mx-auto">
          <MusicPlayer 
            tracks={DUMMY_TRACKS} 
            currentIndex={currentTrackIndex} 
            onTrackChange={setCurrentTrackIndex}
          />
        </div>

        <div className="text-right text-[12px] text-text-secondary uppercase tracking-widest">
          VOL 75%
        </div>
      </footer>
    </div>
  );
}
