"use client";
import React from "react";
import EmptyListBanner from "../_components/empty-list-banner";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import CertificateItem, {
  CertificateItemProps,
} from "./_components/certificate-item";
import WhiteBannerWrapper from "../_components/white-banner-wrapper";
import { useGetCertificatesQuery } from "@/api/userCoursesApi/userCoursesApi";

const certificatesData: CertificateItemProps[] = [
  { title: "Excepteur sint occaecat" },
  { title: "Excepteur sint occaecat" },
  { title: "Excepteur sint occaecat" },
  { title: "Excepteur sint occaecat" },
];

const CertificatesPage = () => {
  const { t } = useTranslationWrapper();
  const { data: certificates, isLoading, error } = useGetCertificatesQuery({});

  return (
    <WhiteBannerWrapper>
      <h2>{t("account.my_certificates")}</h2>
      {certificates?.length === 0 && !isLoading && !error ? (
        <EmptyListBanner
          title={"account.certificates.empty_title"}
          description={"account.certificates.empty_description"}
        />
      ) : (
        <div className="certificates-items grid-2">
          {certificates?.map((certificate, index) => (
            <CertificateItem
              key={index}
              title={certificate.title}
              previewImage={certificate.previewImage}
            />
          ))}
        </div>
      )}
    </WhiteBannerWrapper>
  );
};

export default CertificatesPage;
