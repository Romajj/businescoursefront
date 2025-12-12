interface InfiniteSliderProps {
  images?: string[];
  className?: string;
}

const InfiniteSlider = ({
  images = [
    "/img/logo-1.png",
    "/img/logo-2.png",
    "/img/logo-3.png",
    "/img/logo-1.png",
    "/img/logo-2.png",
    "/img/logo-3.png",
    "/img/logo-1.png",
    "/img/logo-2.png",
  ],
  className = "",
}: InfiniteSliderProps) => {
  return (
    <div className={`infinite-slider ${className}`}>
      <div className="infinite-slider__items">
        {images.map((img, index) => (
          <img key={index} src={img} alt={`Logo ${index + 1}`} />
        ))}
      </div>
      <div className="infinite-slider__items" aria-hidden="true">
        {images.map((img, index) => (
          <img key={`duplicate-${index}`} src={img} alt={`Logo ${index + 1}`} />
        ))}
      </div>
    </div>
  );
};

export default InfiniteSlider;
