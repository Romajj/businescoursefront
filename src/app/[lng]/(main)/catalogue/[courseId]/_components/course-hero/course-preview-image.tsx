import useGetFile from "@/hooks/useGetFile";

interface CoursePreviewImageProps {
  imageKey: string;
}

const CoursePreviewImage = ({ imageKey }: CoursePreviewImageProps) => {
  const fileData = useGetFile(imageKey);

  return (
    <div className="img-container">
      <img
        src={fileData?.fileSrc || ""}
        onError={(e) => {
          console.error(`Failed to load image: ${imageKey}`);
        }}
      />
    </div>
  );
};

export default CoursePreviewImage;
