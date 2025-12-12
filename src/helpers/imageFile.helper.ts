export const handleImageOnChange = async (event: any, onChange: any) => {
  const file = event.target.files[0] as File;

  if (!file) return;
  const image = new Image();
  image.src = URL.createObjectURL(file);

  image.onload = () => {
    onChange(file);
    URL.revokeObjectURL(image.src);
  };
};
