interface ModalFormWrapperProps {
  children: React.ReactNode;
}

const ModalFormWrapper = (props: ModalFormWrapperProps) => {
  const { children } = props;
  return <div className="contact-form">{children}</div>;
};

export default ModalFormWrapper;
