const useFileInput = (
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  accept: string = "*"
) => {
  const fileInput = document.createElement("input") as HTMLInputElement;
  fileInput.setAttribute("type", "file");
  fileInput.setAttribute("accept", accept);
  fileInput.onchange = (e: Event) =>
    handleFileChange(e as unknown as React.ChangeEvent<HTMLInputElement>);
  const fileInputClick = () => fileInput.click();

  return { fileInputClick };
};

export default useFileInput;
