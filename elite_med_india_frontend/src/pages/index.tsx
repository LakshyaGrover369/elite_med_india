import Head from "next/head";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Products } from "@/components/Products";
import { StatsBar } from "@/components/StatsBar";
import { ContactForm } from "@/components/ContactForm";
import { CTA } from "@/components/cta/CTA";

export default function Home() {
  return (
    <>
      <Head>
        <title className="text-white">
          Elite Med India — Manufacturing the Needs
        </title>
      </Head>
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <Features />
        <Products />
        <section className="my-20">
          <div className="hr-gradient" />
        </section>
        <CTA />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
