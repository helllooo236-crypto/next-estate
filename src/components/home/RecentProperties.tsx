import React from "react";
import { dummyProperties } from "@/constants/dummyPrioperties";
import PropertyCard from "../properties/PropertyCard";

export default function RecentProperties() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* header */}
        <div className="max-w-2xl ">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            New Listings
          </p>

          <h2 className="text-3xl font-bold text-text md:text-4xl">
            Discover Recently added properties
          </h2>
          <p className="mt-5 text-md leading-relaxed text-text/60 ">
            discover luxury , modern homes, and orenium properties in the best
            location in the world
          </p>
        </div>
        {/* properties grid */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3 my-6">
          {dummyProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
