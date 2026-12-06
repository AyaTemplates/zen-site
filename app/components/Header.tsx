import Link from "next/link";
import Image from "next/image";
import MobileMenu from "./MobileMenu";
import { getLocalization } from "../utils/getLocalization";

export default function Header() {
  const content = getLocalization();

  return (
    <>
      {/* MAIN HEADER: centered logo + navigation (ZenTemplates layout) */}
      <header className="bg-white relative z-50">
        <div className="max-w-[1180px] mx-auto px-4 pt-4 pb-2 flex flex-col items-center relative">
          <Link href="/" aria-label={content.siteName} className="block">
            {content.logoPath ? (
              <Image
                src={content.logoPath}
                alt={content.siteName}
                width={230}
                height={230}
                priority
                className="w-[150px] md:w-[230px] h-auto"
              />
            ) : (
              <span className="block text-center">
                <span className="block text-3xl text-[#555]">{content.siteName}</span>
                <span className="block text-[#82b440]">{content.siteTagline}</span>
              </span>
            )}
          </Link>

          <MobileMenu menuItems={content.menu} />
        </div>
      </header>

      {/* PROMO BAND */}
      {content.promoBanner && content.promoBanner.lines.length > 0 && (
        <div className="max-w-[1180px] mx-auto px-4">
          <div className="bg-[#e2d9f6] py-6 px-4 text-center">
            {content.promoBanner.lines.map((line) => (
              <p key={line} className="text-lg md:text-xl text-[#2b2b2b]">
                {line}
              </p>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
