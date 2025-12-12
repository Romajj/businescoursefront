import MainContainer from "@/app/_components/containers/main-container";
import Subtitle from "@/app/_components/subtitle";
import TextGrayBlock from "@/app/_components/text-block/text-gray-block";
import CounterItems, { CounterItemProps } from "@/app/[lng]/_components/about/counter-items";
import { LocalizationKeys } from "@/i18n/i18n.models";

interface CourseAuthorProps {
  subtitle: string;
  title: string;
  description: string;
  authorImage: string;
  authorQuote: string;
  counterData: CounterItemProps[];
}

const CourseAuthor = (props: CourseAuthorProps) => {
  const { subtitle, title, description, authorImage, authorQuote, counterData } = props;

  return (
    <MainContainer 
      sectionClassName="about gray-bg"
      additionalSectionContentClassName="grid-2"
    >
      <div className="content">
        <div>
          <Subtitle text={subtitle as LocalizationKeys} />
          <h2>{title}</h2>
          <TextGrayBlock text={description as LocalizationKeys} />
          <CounterItems items={counterData} />
        </div>
      </div>
      <div className="media">
        <div className="img-container">
          <img src={authorImage} alt="Author" />
        </div>
        <div className="text">
          {authorQuote}
        </div>
      </div>
    </MainContainer>
  );
};

export default CourseAuthor;