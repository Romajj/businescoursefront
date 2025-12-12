export interface BlockButton {
  title: string;
  onClick: () => void;
  className?: string;
}

interface ButtonBlockProps {
  buttons: BlockButton[];
}

const ButtonBlock = (props: ButtonBlockProps) => {
  const { buttons } = props;
  return (
    <div className="btns">
      {buttons.map((button, index) => (
        <a key={index} onClick={button.onClick} className={`btn ${button.className}`}>
          {button.title}
        </a>
      ))}
    </div>
  );
};

export default ButtonBlock;
