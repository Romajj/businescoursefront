import { useState, useRef, RefObject } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);

interface UseVideoPlayerProps {
  autoPlay?: boolean;
  loop?: boolean;
}

interface UseVideoPlayerReturn {
  videoRef: RefObject<HTMLVideoElement>;
  lineRef: RefObject<HTMLDivElement>;
  playing: boolean;
  progress: number;
  currentTime: number;
  duration: number;
  formatTime: (time: number) => string;
  togglePlay: () => Promise<void>;
  handleMouseDown: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
  handleLoadedMetadata: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
  handleTimeUpdate: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
  handleEnded: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
  handlePlay: (e: React.SyntheticEvent<HTMLVideoElement, Event>) => void;
  handlePause: (e: React.MouseEvent | React.SyntheticEvent<HTMLVideoElement, Event>) => void;
}

export const useVideoPlayer = ({ autoPlay = false, loop = false }: UseVideoPlayerProps = {}): UseVideoPlayerReturn => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<boolean>(autoPlay);
  const [progress, setProgress] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);

  const formatTime = (time: number): string => {
    return dayjs.utc(time * 1000).format("m:ss");
  };

  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    const video = e.currentTarget;
    setDuration(video.duration);
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    const video = e.currentTarget;
    setCurrentTime(video.currentTime);
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleEnded = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    if (!loop) {
      setPlaying(false);
    }
  };

  const handlePlay = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    setPlaying(true);
  };

  const handlePause = (e: React.MouseEvent | React.SyntheticEvent<HTMLVideoElement, Event>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (video) {
      video.pause();
      setPlaying(false);
    }
  };

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (playing) {
      video.pause();
    } else {
      await video.play();
    }
    setPlaying(!playing);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.preventDefault();
    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!lineRef.current || !videoRef.current) return;
      const rect = lineRef.current.getBoundingClientRect();
      let newX = moveEvent.clientX - rect.left;
      newX = Math.max(0, Math.min(newX, rect.width));
      const newProgress = (newX / rect.width) * 100;
      const newTime = (newProgress / 100) * duration;
      setProgress(newProgress);
      setCurrentTime(newTime);
      videoRef.current.currentTime = newTime;
    };

    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  return {
    videoRef,
    lineRef,
    playing,
    progress,
    currentTime,
    duration,
    formatTime,
    togglePlay,
    handleMouseDown,
    handleLoadedMetadata,
    handleTimeUpdate,
    handleEnded,
    handlePlay,
    handlePause
  };
};