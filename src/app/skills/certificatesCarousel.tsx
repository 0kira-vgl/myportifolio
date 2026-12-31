"use client";

import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselIndicators,
} from "../../components/ui/carousel";
import Image from "next/image";
import * as motion from "framer-motion/client";

const AUTOPLAY_DELAY = 3500;
// largura real do slide (max-w-xl dividido pelo basis de cada breakpoint)
const SIZES = "(min-width: 1024px) 432px, (min-width: 768px) 288px, 100vw";

// certificates images
import DiscoverPng from "@/assets/certificates/discover.png";
import IAPng from "@/assets/certificates/ia.png";
import PocketPng from "@/assets/certificates/pocket.png";
import ExpertPng from "@/assets/certificates/expert.png";
import JourneyPng from "@/assets/certificates/journey.png";
import UnitePng from "@/assets/certificates/unite.png";
import PocketMobilePng from "@/assets/certificates/pocketMobile.png";

export function CertificatesCarousel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
    >
      <Carousel
        opts={{
          align: "start",
          dragFree: true,
        }}
        plugins={[
          Autoplay({
            delay: AUTOPLAY_DELAY,
          }),
        ]}
        className="w-full max-w-xl"
      >
        <CarouselContent>
          <CarouselItem className="md:basis-1/2 lg:basis-3/4">
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl border bg-card text-card-foreground shadow">
              <a
                href="/certificates/discover.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="rounded-xl p-1.5"
                  src={DiscoverPng}
                  loading="lazy"
                  sizes={SIZES}
                  alt="certificate"
                />
              </a>
            </div>
          </CarouselItem>
          <CarouselItem className="md:basis-1/2 lg:basis-3/4">
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl border bg-card text-card-foreground shadow">
              <a
                href="/certificates/ia.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="rounded-xl p-1.5"
                  src={IAPng}
                  loading="lazy"
                  sizes={SIZES}
                  alt="certificate"
                />
              </a>
            </div>
          </CarouselItem>
          <CarouselItem className="md:basis-1/2 lg:basis-3/4">
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl border bg-card text-card-foreground shadow">
              <a
                href="/certificates/pocket.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="rounded-xl p-1.5"
                  src={PocketPng}
                  loading="lazy"
                  sizes={SIZES}
                  alt="certificate"
                />
              </a>
            </div>
          </CarouselItem>
          <CarouselItem className="md:basis-1/2 lg:basis-3/4">
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl border bg-card text-card-foreground shadow">
              <a
                href="/certificates/expert.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="rounded-xl p-1.5"
                  src={ExpertPng}
                  loading="lazy"
                  sizes={SIZES}
                  alt="certificate"
                />
              </a>
            </div>
          </CarouselItem>
          <CarouselItem className="md:basis-1/2 lg:basis-3/4">
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl border bg-card text-card-foreground shadow">
              <a
                href="/certificates/journey.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="rounded-xl p-1.5"
                  src={JourneyPng}
                  loading="lazy"
                  sizes={SIZES}
                  alt="certificate"
                />
              </a>
            </div>
          </CarouselItem>
          <CarouselItem className="md:basis-1/2 lg:basis-3/4">
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl border bg-card text-card-foreground shadow">
              <a
                href="/certificates/unite.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="rounded-xl p-1.5"
                  src={UnitePng}
                  loading="lazy"
                  sizes={SIZES}
                  alt="certificate"
                />
              </a>
            </div>
          </CarouselItem>
          <CarouselItem className="md:basis-1/2 lg:basis-3/4">
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl border bg-card text-card-foreground shadow">
              <a
                href="/certificates/pocketMobile.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="rounded-xl p-1.5"
                  src={PocketMobilePng}
                  loading="lazy"
                  sizes={SIZES}
                  alt="certificate"
                />
              </a>
            </div>
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious className="hidden lg:flex" />
        <CarouselNext className="hidden lg:flex" />
        <CarouselIndicators autoplayDelay={AUTOPLAY_DELAY} />
      </Carousel>
    </motion.div>
  );
}
