"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Videos from "./components/Videos";
import ShortVideos from "./components/ShortVideos";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export type Language = "en" | "es";

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");

  return (
    <>
      <Navbar language={language} setLanguage={setLanguage} />
      <Hero language={language} />
      <Services language={language} />
      <Portfolio language={language} />
      <Videos language={language} />
      <ShortVideos language={language} />
      <Contact language={language} />
      <Footer language={language} />
      <WhatsAppButton language={language} />
    </>
  );
}