import { useVideoPlayer } from "@/hooks/useVideoPlayer";

interface VideoPlayerProps {
  src: string;
}

const VideoPlayer = (props: VideoPlayerProps) => {
  const { src } = props;
  
  const {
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
  } = useVideoPlayer();

  return (
    <div className="img-container">
      <video 
        ref={videoRef} 
        src={src} 
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onPlay={handlePlay}
        onPause={handlePause}
      />
      <div
        className="play-pause"
        onClick={togglePlay}
        style={{ cursor: "pointer" }}
      >
        {!playing ? (
          <img
            src="/img/icons/account/video-play.svg"
            className="play"
            alt="Play"
          />
        ) : (
          <img
            src="/img/icons/account/video-pause.svg"
            className="pause"
            alt="Pause"
          />
        )}
      </div>
      <div className="video-track">
        <div className="line" ref={lineRef} onMouseDown={handleMouseDown}>
          <div className="fill" style={{ width: `${progress}%` }}>
            <div className="circle"></div>
          </div>
        </div>
        <div className="time">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
