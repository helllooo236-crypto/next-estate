import FrontendLayout from "@/components/layouts/FrontendLayout";
import Navbar from "@/components/navbar/Navbar";
import React from "react";
import { FaMapMarkerAlt, FaRulerCombined } from "react-icons/fa";
import { LuBath, LuBedDouble } from "react-icons/lu";
import Image from "next/image";
import EmailForm from "@/components/properties/EmailForm";

export default function PropertyPage() {
  return (
    <FrontendLayout>
      <Navbar variant="solid" />
      <section className="py-15 ">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            {/* left */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em]">
                For Sale
              </p>
              <h2 className="mt-3 text-4xl font-bold text-text md:text-5xl">
                Modern Luxury Apartment
              </h2>
              {/* location rooms baths ... */}
              <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600 my-6">
                <div className="flex item-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5">
                  <FaMapMarkerAlt size={16} className="text-neutral-400" />
                  <span className="font-medium text-neutral-800">
                    Manhaten, New York
                  </span>
                </div>
                <div className="flex item-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5">
                  <FaRulerCombined size={16} className="text-neutral-400" />
                  <span className="font-medium text-neutral-800">
                    2200 sqft
                  </span>
                </div>
                <div className="flex item-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5">
                  <LuBedDouble size={16} className="text-neutral-400" />
                  <span className="font-medium text-neutral-800">7 roooms</span>
                </div>
                <div className="flex item-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5">
                  <LuBath size={16} className="text-neutral-400" />
                  <span className="font-medium text-neutral-800">2 baths</span>
                </div>
              </div>
            </div>
            {/* right */}
            <div className="rounded-[28px] border border-black/5 bg-card p-6 shadow-sm">
              <p className="text-sm text-text/60">Property Price</p>
              <h2 className="mt-2 text-4xl font-bold text-primary">$ 25 000</h2>
            </div>
          </div>
          <div className="w-full h-60 md:h-100 lg:h-120 relative my-6">
            <Image
              src="/images/image1.jpg"
              alt="property"
              fill
              className="rounded-2xl object-cover"
            />
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-3">
            {/* left */}
            <div className="lg:col-span-2">
              <div className="rounded-4xl border border-black/5 bg-card p-8 shadow-sm">
                <h2 className="text-3xl font-bold text-text">
                  About this property
                </h2>
                <p className="mt-6 leading-relaxed text-text/70">
                  Experience luxury living in this modern apartment located in
                  one of the most desirable neighborhoods in the city, Featuring
                  spacious interiors , prenium ...
                </p>
              </div>
            </div>
            {/* right */}
            <EmailForm />
          </div>
        </div>
      </section>
    </FrontendLayout>
  );
}
