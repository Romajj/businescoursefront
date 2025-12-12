import React from "react";

export interface CounterItemProps {
  title: string;
  subTitle: string;
}

interface CounterItemsProps {
  items?: CounterItemProps[];
}

const counterItems: CounterItemProps[] = [
  {
    title: "20,000+",
    subTitle: "students",
  },
  {
    title: "345+",
    subTitle: "courses",
  },
  {
    title: "50+",
    subTitle: "students",
  },
  {
    title: "75+",
    subTitle: "students",
  },
];

const CounterItems = (props: CounterItemsProps) => {
  const { items = counterItems } = props;
  return (
    <div className="counter-items">
      {items.map((item, index) => (
        <CounterItem key={index} {...item} />
      ))}
    </div>
  );
};

export default CounterItems;

const CounterItem = (props: CounterItemProps) => {
  const { title, subTitle } = props;

  return (
    <div className="counter-item">
      <div className="counter-item__number">{title}</div>
      <div className="counter-item__text text-gray">{subTitle}</div>
    </div>
  );
};
