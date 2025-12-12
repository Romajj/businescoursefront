import VideoPlayer from "@/app/_components/common/videoPlayer";

const LaptopVideoPlayer = () => {
  return (
    <div className="laptop">
      <img src="/img/laptop.svg" />
      <VideoPlayer src={"/video/v2.mp4"} />
    </div>
  );
};

export default LaptopVideoPlayer;
