"use client";

import { useRef, useState } from "react";

export default function AudioPlayer({
  title,
  src,
}: {
  title: string;
  src: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  const changeSpeed = (newSpeed: number) => {
    if (!audioRef.current) return;
    audioRef.current.playbackRate = newSpeed;
    setSpeed(newSpeed);
  };

  return (
    <div className="space-y-4">
      <p className="font-medium">{title}</p>

      <audio ref={audioRef} src={src} />

      <div className="flex items-center gap-4">
        <button
          onClick={togglePlay}
          className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm"
        >
          {playing ? "Pause" : "Play"}
        </button>

        <div className="flex gap-2">
          {[1, 1.25, 1.5].map((s) => (
            <button
              key={s}
              onClick={() => changeSpeed(s)}
              className={`px-3 py-1 text-sm rounded-md border ${
                speed === s
                  ? "bg-gray-900 text-white"
                  : "bg-white"
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
