import React from "react";

interface LogoProps extends React.HTMLProps<HTMLAnchorElement> {}

const Logo = (props: LogoProps) => {
  return (
    <a className="logo" {...props}>
    </a>
  );
};

export default Logo;
