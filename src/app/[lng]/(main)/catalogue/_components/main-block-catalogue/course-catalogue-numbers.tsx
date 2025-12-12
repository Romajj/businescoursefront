export interface CourseCatalogueNumbersItemProps {
  number: string;
  text: string;
}

const CourseCatalogueNumbersItem = (props: CourseCatalogueNumbersItemProps) => {
  const { number, text } = props;
  return (
    <div className="item">
      <div className="number">{number}</div>
      <div className="text">{text}</div>
    </div>
  );
};

interface CourseCatalogueNumbersProps {
  catalogueNumbers: CourseCatalogueNumbersItemProps[];
}

const CourseCatalogueNumbers = (props: CourseCatalogueNumbersProps) => {
  const { catalogueNumbers } = props;
  const items = catalogueNumbers.map((item, index) => (
    <CourseCatalogueNumbersItem key={index} {...item} />
  ));
  return (
    <div className="course-catalog__numbers">
      {items}
    </div>
  );
};
export default CourseCatalogueNumbers;
