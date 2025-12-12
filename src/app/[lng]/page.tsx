"use client";
import HeaderDesktop from "@/app/_components/headers/header/header-desktop";
import HeaderMobile from "@/app/_components/headers/header/header-mobile";
import MainBlock from "@/app/[lng]/_components/main-block";
import About from "@/app/[lng]/_components/about/about";
import Advantages from "@/app/[lng]/_components/advantages/advantages";
import PopularCourses from "@/app/[lng]/_components/popular-courses/popular-courses";
import Banner from "@/app/[lng]/_components/banner";
import Testimonials from "@/app/[lng]/_components/testimonials";
import Contact from "@/app/[lng]/_components/contact";
import Footer from "@/app/_components/footer/footer";
import "../../../public/css/styles-to-sections.css";

export default function Home() {
  return (
    <>
      <header>
        <HeaderDesktop />
        <HeaderMobile />
      </header>
      <MainBlock />
      <About />
      <Advantages />
      <PopularCourses />
      <Banner />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
