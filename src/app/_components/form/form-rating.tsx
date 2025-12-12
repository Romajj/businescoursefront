import React from "react";
import { useFormContext } from "react-hook-form";
import { Rating } from "@mui/material";
import StarGradient from "/public/img/icons/star-main-gradient.svg";

interface FormRatingProps {
  name: string;
  label: string;
}

const FormRating: React.FC<FormRatingProps> = ({ name, label }) => {
  const { register, setValue, watch } = useFormContext();
  const value = watch(name) || 0;

  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <div className="rating-input">
        <Rating
          value={value}
          onChange={(event, newValue) => {
            setValue(name, newValue || 0, { shouldValidate: true });
          }}
          precision={0.5}
          size="large"
          icon={<StarGradient fontSize="inherit" />}
          emptyIcon={
            <StarGradient fontSize="inherit" style={{ opacity: 0.3 }} />
          }
          sx={{
            "& .MuiRating-decimal": {
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              "& > span": {
                position: "absolute",
                top: 0,
                left: 0,
                display: "flex",
                alignItems: "center",
              },
            },
            "& .MuiRating-icon": {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            },
            "& .MuiRating-iconEmpty, & .MuiRating-iconFilled, & .MuiRating-iconHover":
              {
                display: "flex",
                alignItems: "center",
              },
          }}
        />
      </div>
      <input type="hidden" {...register(name)} />
    </div>
  );
};

export default FormRating;
