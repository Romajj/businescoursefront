export interface MainSwiperSlideItem {
  id: string;
  image: string;
}

interface MainSwiperItemProps {
  item: MainSwiperSlideItem;
}

const MainSwiperItem = (props: MainSwiperItemProps) => {
  const { item } = props;
  return (
    <div className="slider__item">
      <div className="img-container">
        <img src={item.image} alt="" />
      </div>
      <div className="img-container">
        <img src={item.image} alt="" />
      </div>
      <div className="img-container">
        <img src={item.image} alt="" />
      </div>
    </div>
  );
};

export default MainSwiperItem;
