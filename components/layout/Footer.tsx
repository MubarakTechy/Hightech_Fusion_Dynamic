
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MessageCircle } from 'lucide-react';
import { SITE } from '@/lib/site';
import { SERVICES } from '@/lib/content';

const COMPANY = [
  ['/about', 'About us'],
  ['/projects', 'Projects'],
  ['/products', 'Products'],
  ['/solar-estimator', 'Solar estimator'],
  ['/blog', 'Resources'],
  ['/faq', 'FAQ'],
  ['/contact', 'Contact'],
];

export default function Footer() {
  const h = 'mb-4 font-display text-base font-bold text-white';

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy pt-20 text-silver">

      {/* Background decoration */}
      <div className="grid-bg absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      {/* Main Footer */}
      <div className="wrap relative grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">

        {/* Company Information */}
        <div>
          <Image
            src="/images/logo.webp"
            width={150}
            height={146}
            alt="Hightech Fusion Dynamic Nigerian LTD official logo"
            className="mb-4 rounded-2xl"
          />

          <p className="max-w-sm leading-7 text-silver/80">
            A multidisciplinary technology and engineering company offering
            solar energy solutions, electrical engineering, electronics
            and gadget services.
          </p>
        </div>

        {/* Services */}
        <div>
          <h2 className={h}>Services</h2>

          <ul className="space-y-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="transition-colors duration-300 hover:text-cyan"
                >
                  {s.n}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h2 className={h}>Company</h2>

          <ul className="space-y-2">
            {COMPANY.map(([u, t]) => (
              <li key={u}>
                <Link
                  href={u}
                  className="transition-colors duration-300 hover:text-cyan"
                >
                  {t}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h2 className={h}>Contact</h2>

          <ul className="space-y-3">
            <li>
              <a
                href={SITE.wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-cyan"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                WhatsApp: {SITE.phone}
              </a>
            </li>

            <li>
              <a
                href={`tel:${SITE.tel}`}
                className="flex items-center gap-2 transition-colors hover:text-cyan"
              >
                <Phone className="h-4 w-4 shrink-0" />
                Call: {SITE.phone}
              </a>
            </li>
          </ul>

          <p className="mt-4 text-sm leading-6 text-silver/60">
            Address, email and opening hours will be published once confirmed.
          </p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="wrap relative mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 py-6 text-sm md:flex-row">

        {/* Copyright */}
        <p className="text-center text-silver/70 md:text-left">
          © 2026 Hightech Fusion Dynamic Nigerian LTD. All Rights Reserved.
        </p>

        {/* Legal Links and Agency Credit */}
        <div className="flex flex-wrap items-center justify-center gap-5">

          <Link
            href="/privacy-policy"
            className="transition-colors hover:text-cyan"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms"
            className="transition-colors hover:text-cyan"
          >
            Terms
          </Link>

          <span className="hidden h-4 w-px bg-white/20 sm:block" />

          {/* Worbix Agency Credit */}
          <p className="text-silver/70">
            Designed & Developed by{' '}
            <a
              href="https://worbixagency.com.ng/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white transition-colors duration-300 hover:text-cyan"
            >
              Worbix Agency
            </a>
          </p>

        </div>
      </div>

    </footer>
  );
}
