import StarGradient from "/public/img/icons/star-main-gradient.svg";
import Rating from "@mui/material/Rating";
interface RatingProps {
  rating: number;
}

const CustomRating = (props: RatingProps) => {
  const { rating } = props;
  const roundedRating = Math.round(rating * 2) / 2;

  return (
    <div className="rating">
      <Rating
        value={rating}
        readOnly
        precision={0.5}
        icon={<StarGradient fontSize="inherit" />}
      />
      <div className="rating-mark">{roundedRating}</div>
    </div>
  );
};

export default CustomRating;
