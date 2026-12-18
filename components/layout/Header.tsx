
'use client'

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  Sun,
  Zap,
  Cpu,
  PackageCheck
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { waLink } from '@/lib/site';
import { SERVICES } from '@/lib/content';
import { btn } from '@/components/ui/button';

const ICON: Record<string, any> = {
  Sun,
  Zap,
  Cpu,
  PackageCheck
};

const LINKS = [
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/products', 'Products'],
  ['/solar-estimator', 'Estimator'],
  ['/blog', 'Resources'],
  ['/contact', 'Contact']
] as const;

export default function Header() {
  const p = usePathname();
  const [s, setS] = useState(false);
  const [dd, setDd] = useState(false);
  const [o, setO] = useState(false);

  useEffect(() => {
    setO(false);
    setDd(false);
  }, [p]);

  useEffect(() => {
    const f = () => setS(scrollY > 40);
    f();

    addEventListener('scroll', f, { passive: true });

    return () => removeEventListener('scroll', f);
  }, []);

  const on = (h: string) => p === h || p.startsWith(h + '/');

  const L = (h: string, t: string) => (
    <Link
      key={h}
      href={h}
      aria-current={on(h) ? 'page' : undefined}
      className={`rounded-full px-4 py-2 text-[15px] font-medium transition hover:bg-white/10 hover:text-white ${
        on(h) ? 'bg-white/15 text-white' : 'text-silver'
      }`}
    >
      {t}
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6">
      <div
        className={`mx-auto flex max-w-[1240px] items-center justify-between gap-3 rounded-full border py-2 pl-4 pr-2 transition duration-500 ${
          s
            ? 'border-white/15 bg-navy/85 shadow-2xl shadow-black/30 backdrop-blur-xl'
            : 'border-white/10 bg-white/5 backdrop-blur-md'
        }`}
      >

        {/* LOGO */}
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display font-bold text-white"
          aria-label="Hightech Fusion Dynamic Nigerian LTD home"
        >
          <Image
            src="/images/mark.webp"
            width={40}
            height={40}
            alt="Hightech Fusion Dynamic logo emblem"
            className="rounded-full"
            priority
          />

          <span className="hidden leading-none sm:block">
            Hightech Fusion
            <small className="mt-0.5 block text-[10px] font-medium text-silver">
              Dynamic Nigerian LTD
            </small>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {L('/about', 'About')}

          {/* SERVICES DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setDd(true)}
            onMouseLeave={() => setDd(false)}
          >
            <Link
              href="/services"
              onFocus={() => setDd(true)}
              className={`flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium transition hover:bg-white/10 hover:text-white ${
                on('/services')
                  ? 'bg-white/15 text-white'
                  : 'text-silver'
              }`}
            >
              Services

              <ChevronDown
                className={`h-4 w-4 transition ${
                  dd ? 'rotate-180' : ''
                }`}
              />
            </Link>

            <AnimatePresence>
              {dd && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full w-80 pt-3"
                >
                  <ul className="rounded-3xl border border-white/15 bg-navy/95 p-2 shadow-2xl backdrop-blur-xl">
                    {SERVICES.map((x) => {
                      const I = ICON[x.icon];

                      return (
                        <li key={x.slug}>
                          <Link
                            href={`/services/${x.slug}`}
                            className="flex items-start gap-3 rounded-2xl p-3 text-white transition hover:bg-white/10"
                          >
                            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-cyan">
                              {I && <I className="h-5 w-5" />}
                            </span>

                            <span>
                              <b className="block text-sm">{x.n}</b>
                              <span className="text-xs text-silver">
                                {x.tagline}
                              </span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {LINKS.slice(1).map(([h, t]) => L(h, t))}
        </nav>

        {/* RIGHT SIDE ACTIONS */}
        <div className="flex items-center gap-2">

          {/* DESKTOP GET A QUOTE BUTTON ONLY */}
          <Link
            href="/request-quotation"
            className={`${btn('primary', 'sm')} hidden xl:inline-flex`}
          >
            Get a Quote
          </Link>

          {/* MOBILE MENU */}
          <Dialog.Root open={o} onOpenChange={setO}>
            <Dialog.Trigger
              className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white xl:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-navy/70 backdrop-blur-sm" />

              <Dialog.Content className="fixed bottom-0 right-0 top-0 z-[70] flex w-[min(92vw,380px)] flex-col overflow-y-auto bg-navy p-6 text-white shadow-2xl">
                <Dialog.Title className="sr-only">
                  Menu
                </Dialog.Title>

                <Dialog.Description className="sr-only">
                  Site navigation
                </Dialog.Description>

                {/* MOBILE MENU HEADER */}
                <div className="mb-6 flex items-center justify-between">
                  <Image
                    src="/images/mark.webp"
                    width={40}
                    height={40}
                    alt=""
                    className="rounded-full"
                  />

                  <Dialog.Close
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/25"
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" />
                  </Dialog.Close>
                </div>

                {/* MOBILE NAVIGATION */}
                <nav
                  aria-label="Mobile"
                  className="flex flex-col gap-1 font-display text-2xl font-semibold"
                >
                  <Link
                    href="/"
                    className="rounded-xl px-3 py-2.5 hover:bg-white/10"
                  >
                    Home
                  </Link>

                  <Link
                    href="/about"
                    className="rounded-xl px-3 py-2.5 hover:bg-white/10"
                  >
                    About
                  </Link>

                  <Link
                    href="/services"
                    className="rounded-xl px-3 py-2.5 hover:bg-white/10"
                  >
                    Services
                  </Link>

                  <ul className="mb-1 ml-3 border-l border-white/15 pl-3 text-base font-medium text-silver">
                    {SERVICES.map((x) => (
                      <li key={x.slug}>
                        <Link
                          href={`/services/${x.slug}`}
                          className="block rounded-lg px-3 py-2 hover:text-white"
                        >
                          {x.n}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {LINKS.slice(1).map(([h, t]) => (
                    <Link
                      key={h}
                      href={h}
                      className="rounded-xl px-3 py-2.5 hover:bg-white/10"
                    >
                      {t}
                    </Link>
                  ))}
                </nav>

                {/* MOBILE MENU ACTION BUTTONS */}
                <div className="mt-auto flex flex-col gap-3 pt-8">
                  <Link
                    href="/request-quotation"
                    className={btn('primary', 'md', 'w-full')}
                  >
                    Request a Quotation
                  </Link>

                  <a
                    href={waLink('Hello Hightech Fusion Dynamic, I have an enquiry.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btn('outline', 'md', 'w-full')}
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp us
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
