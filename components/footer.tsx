"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { useVendorRegistration } from "@/components/vendor-registration-context";

export function Footer() {
  const pathname = usePathname();
  const { openVendorRegistration } = useVendorRegistration();

  if (pathname?.startsWith("/admin")) {
    return null;
  }
  return (
    <footer className="w-full bg-black text-white pt-16 pb-4 font-syne relative z-20 flex flex-col justify-between overflow-hidden">

      {/* Top Links & Info Section */}
      <div className="max-w-8xl mx-auto w-full px-6 md:px-12 flex flex-col md:flex-row justify-between items-start gap-12 mb-12 z-10">

        {/* Left Column */}
        <div className="max-w-sm flex flex-col gap-10">
          <div className="flex flex-col gap-1">
            <h3 className="text-base font-bold tracking-[0.2em] uppercase text-white">KAVACHX PVT. LTD.</h3>
            <p className="text-base text-gray-500 tracking-[0.2em] uppercase">ALL RIGHTS RESERVED</p>
          </div>
          <p className="text-[15px] text-gray-400 leading-relaxed max-w-[320px] font-sans">
            Empowering your personal safety through intuitive technology and strong security.
          </p>
        </div>

        {/* Right Columns */}
        <div className="flex flex-col sm:flex-row gap-16 md:gap-32 w-full md:w-auto items-start">
          {/* Links */}
          <div className="flex flex-col gap-3 shrink-0">
            <h4 className="text-base font-bold tracking-[0.2em] mb-3 uppercase text-gray-500">VISIT</h4>
            <div className="flex flex-col gap-3">
              <Link href="/suraksha-kavach" className="text-sm text-gray-400 hover:text-white transition-colors font-medium tracking-wide">Suraksha Kavach</Link>
              <Link href="/kairos" className="text-sm text-gray-400 hover:text-white transition-colors font-medium tracking-wide">Kairos</Link>
              <Link href="/store" className="text-sm text-gray-400 hover:text-white transition-colors font-medium tracking-wide">Store</Link>
              <Link href="/blogs" className="text-sm text-gray-400 hover:text-white transition-colors font-medium tracking-wide">Blogs</Link>
              <Link href="/team" className="text-sm text-gray-400 hover:text-white transition-colors font-medium tracking-wide">Team</Link>
              <button
                onClick={() => {
                  trackEvent({
                    name: "cta_click",
                    params: { cta_name: "become_vendor_modal", cta_location: "footer" },
                  });
                  openVendorRegistration();
                }}
                className="text-left text-sm text-gray-400 hover:text-white transition-colors font-medium tracking-wide cursor-pointer"
              >
                Become a Vendor
              </button>
              <Link href="/achievements" className="text-sm text-gray-400 hover:text-white transition-colors font-medium tracking-wide">Achievements</Link>
              <Link href="/resources" className="text-sm text-gray-400 hover:text-white transition-colors font-medium tracking-wide">Resources</Link>
              <Link href="/delete-account" className="text-sm text-gray-400 hover:text-white transition-colors font-medium tracking-wide">Delete Account</Link>
            </div>
          </div>

          {/* Socials */}
          <div className="flex gap-6 sm:mt-1">
             
             {/* <Link
              href="https://www.facebook.com/profile.php?id=61589563642066"
              target="_blank"
              onClick={() => trackEvent({ name: "social_link_click", params: { platform: "facebook", location: "footer" } })}
              className="text-gray-100 hover:text-white transition-colors"
            >
              <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.971.844-2.971 2.51v1.461h3.766l-.554 3.667h-3.212v7.98C20.301 22.84 24 17.848 24 12 24 5.373 18.627 0 12 0S0 5.373 0 12c0 5.848 3.699 10.84 9.101 11.691z" /></svg>
            </Link> */}
            <Link
              href="https://x.com/KavachX"
              target="_blank"
              onClick={() => trackEvent({ name: "social_link_click", params: { platform: "x", location: "footer" } })}
              className="text-gray-100 hover:text-white transition-colors"
            >
              <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </Link>
            <Link
              href="https://www.instagram.com/kavachx/"
              target="_blank"
              onClick={() => trackEvent({ name: "social_link_click", params: { platform: "instagram", location: "footer" } })}
              className="text-gray-100 hover:text-white transition-colors"
            >
              <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
            </Link>
            <Link
              href="https://www.linkedin.com/company/suraksha-kawach1/?viewAsMember=true"
              target="_blank"
              onClick={() => trackEvent({ name: "social_link_click", params: { platform: "linkedin", location: "footer" } })}
              className="text-gray-100 hover:text-white transition-colors"
            >
              <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Massive Bottom Text */}
      <div className="w-[90%] mx-auto text-center select-none relative z-0 flex justify-between items-end mt-8 pb-1 px-4 overflow-hidden">
        <div className="text-[10vw] font-bold text-transparent bg-clip-text bg-linear-to-b from-[#7a7a7a] to-black leading-none m-0 p-0 w-full flex justify-between uppercase tracking-normal">
          <span>K</span>
          <span>A</span>
          <span>V</span>
          <span>A</span>
          <span>C</span>
          <span>H</span>
          <span>X</span>
        </div>
      </div>

    </footer>
  );
}
