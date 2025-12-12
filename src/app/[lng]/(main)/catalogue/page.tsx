"use client";

import "../../../../../public/css/course-catalog.css";
import "../../../../../public/css/styles-to-sections.css";
import MainBlockCatalogue from "./_components/main-block-catalogue/main-block-catalogue";
import CatalogueBlock from "./_components/catalogue-block/catalogue-block";

const CataloguePage = () => {
  return (
    <>
      <MainBlockCatalogue />
      <CatalogueBlock />
    </>
  );
};

export default CataloguePage;
