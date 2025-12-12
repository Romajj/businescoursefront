import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import CourseCatalogueNumbers, {
  CourseCatalogueNumbersItemProps,
} from "./course-catalogue-numbers";
import LaptopVideoPlayer from "./laptop-video-player";

const catalogueNumbers: CourseCatalogueNumbersItemProps[] = [
  {
    number: "5K+",
    text: "студентів, які пройшли навчання",
  },
  {
    number: "230+",
    text: "освітніх програм і курсів",
  },
  {
    number: "5.5K+",
    text: "позитивних відгуків від слухачів",
  },
];

const checkMarkList: string[] = [
  "Доступ до курсів у будь-який час і з будь-якого пристрою.",
  "Навчальні програми створені практиками з реальним досвідом.",
  "Постійне оновлення матеріалів відповідно до сучасних трендів.",
];


const MainBlockCatalogue = () => {
  const { t } = useTranslationWrapper();
  return (
    <section className="main-block course-catalog">
      <div className="bg-wrap">
        <img src="/img/office.png" />
      </div>

      <div className="container">
        <div className="section-content grid-2">
          <div>
            <h1>{t("catalogue.main_block.title")}</h1>
            <p>{t("catalogue.main_block.description")}</p>

            <ul className="check-mark-list">
              {checkMarkList.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="laptop-wrap">
              <LaptopVideoPlayer />
              <CourseCatalogueNumbers catalogueNumbers={catalogueNumbers} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default MainBlockCatalogue;
