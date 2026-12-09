import type { Metadata } from "next";
import Image from "next/image";
import { getLocalization } from "../utils/getLocalization";

export const metadata = ((): Metadata => {
  const { about, siteName } = getLocalization();
  return {
    title: `${about.title} – ${siteName}`,
    description: about.content.split("\n")[0],
    alternates: { canonical: "/about/" },
  };
})();

export default function AboutPage() {
  const { about } = getLocalization();
  if (!about) return null;

  return (
    <section className="py-10">
      <div className="max-w-[1180px] mx-auto px-4 md:px-6">
        <h1 className="text-[34px] text-[#2b2b2b] mb-6">{about.title}</h1>
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-10 items-start">
          <div className="zen-content text-[17px] whitespace-pre-line">{about.content}</div>
          {about.imagePath && (
            <Image
              src={about.imagePath}
              alt={about.title}
              width={400}
              height={400}
              className="w-full max-w-[320px] h-auto mx-auto"
            />
          )}
        </div>
      </div>
      <div className="max-w-[800px] mx-auto px-4 py-12">
      <h1 className="text-[32px] font-bold">About Zen Templates</h1>
      <div className="mt-6 space-y-4 text-[#444] leading-relaxed">
        <p>
          Welcome to Zen Templates - a small independent studio based in Sofia, Bulgaria,
          creating minimalistic, fast and human-made WordPress themes.
        </p>
        <p>
          We believe a website should feel calm, not cluttered. Our themes are inspired by
          Zen philosophy - simplicity, balance and harmony. No heavy page builders, no bloat.
          Every theme is designed and coded by a human - HUMAN-BUILT, HUMAN-MADE.
        </p>
        <p>
          Our themes are fully responsive, fast-loading and easy to customize. They are perfect
          for blogs, portfolios, small businesses and online stores who want a peaceful online presence.
        </p>
        <p>
          Founder: Aneliya - Informatics graduate from Sofia University, 10+ years as UI & Front-End developer.
          You can find our free themes on WordPress.org and follow our journey on Instagram.
        </p>
        <p>
          Contact us: <a href="/contacts/" className="underline">zen templates contacts</a> | Sofia, Bulgaria
        </p>
      </div>
    </div>
    </section>
  
  
  );
}
