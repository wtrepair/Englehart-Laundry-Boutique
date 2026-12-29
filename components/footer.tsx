import type { NextPage } from "next";
import Image from "next/image";
import { site } from "../lib/site";

export type FooterType = { className?: string };

const Footer: NextPage<FooterType> = ({ className = "" }) => (
  <footer
    id="contact"
    className={`self-stretch overflow-hidden flex flex-col items-start justify-start max-w-full text-left text-21xl text-gray-100 font-outfit ${className}`}
    data-scroll-to="footer"
  >
    <div className="footer-content self-stretch flex flex-row items-start justify-between flex-wrap py-5 box-border gap-5 max-w-full md:px-[35px] sm:px-5">
      <Image className="w-[345px] max-h-full object-cover" loading="lazy" width={345} height={281} alt="Englehart Laundry Boutique logo" src="/whitebackground-logo-1@2x.png" />
      <div className="flex-1 flex flex-col items-start justify-start gap-5 px-[50px]">
        <div className="flex flex-col items-start justify-start gap-2.5">
          <h2 className="m-0 text-inherit font-semibold text-13xl sm:text-5xl">Contact Us</h2>
          <div className="contact-details text-6xl text-black sm:text-xl">
            <a className="font-medium text-[inherit]" href={`tel:${site.telephone}`}>{site.phone}</a>
            <a className="block font-medium text-[inherit]" href={site.directions}>
              <p className="m-0">41 Third St.</p>
              <p className="m-0">Englehart, ON</p>
              <p className="m-0">P0J 1H0</p>
            </a>
            <a className="inline-flex items-center min-h-[44px] text-xl text-[inherit]" href={site.facebook}>Englehart Laundry Boutique on Facebook</a>
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col items-start justify-start gap-5 px-[50px]">
        <h2 className="m-0 text-inherit font-semibold text-13xl sm:text-5xl">Business Hours</h2>
        <div className="opening-hours text-6xl text-black font-medium sm:text-xl">Monday-Sunday: 7am-10pm</div>
      </div>
      <nav aria-label="Footer navigation" className="flex flex-col items-start justify-start pt-5 px-[50px] font-bold leading-[154.9%] sm:text-lg sm:leading-[30px]">
        <a className="text-[inherit]" href="#home">Home</a>
        <a className="text-[inherit]" href="#about">About Us</a>
        <a className="text-[inherit]" href="#services">Services</a>
        <a className="text-[inherit]" href="#contact">Contact</a>
      </nav>
    </div>
    <div className="self-stretch bg-gainsboro-200 flex flex-col md:flex-row items-center justify-between py-2 px-5 gap-5 text-sm text-black">
      <div className="font-medium">Self-service laundry in Englehart, Ontario.</div>
      <div className="text-center font-medium">© {new Date().getFullYear()} Englehart Laundry Boutique. All rights reserved.</div>
    </div>
  </footer>
);

export default Footer;
