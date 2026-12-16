import { SITE_CONFIG } from "@/config/site";
import { Logo } from "@/components/Logo";
import {
  FooterText,
  FooterTagline,
  FooterPrivacyLink,
  FooterMethodologyLink,
  FooterNavLinks,
  FooterNavigateHeader,
  FooterConnectHeader,
} from "@/components/FooterLangText";

export function Footer() {
  return (
    <footer className="hero-midnight mt-16 border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            <FooterTagline />
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-sky">
            <FooterNavigateHeader />
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <FooterNavLinks />
            <li>
              <FooterPrivacyLink />
            </li>
            <li>
              <FooterMethodologyLink />
            </li>
            <li>
              <a
                href="/llms.txt"
                className="text-[0.7rem] text-slate-500 hover:text-white"
              >
                llms.txt
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-sky">
            <FooterConnectHeader />
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {SITE_CONFIG.substackUrl && (
              <li>
                <a
                  href={SITE_CONFIG.substackUrl}
                  className="text-slate-300 hover:text-white"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Substack
                </a>
              </li>
            )}
            {SITE_CONFIG.linkedinUrl && (
              <li>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  className="text-slate-300 hover:text-white"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn
                </a>
              </li>
            )}
            <li>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-slate-300 hover:text-white"
              >
                {SITE_CONFIG.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <FooterText />
        </div>
      </div>
    </footer>
  );
}