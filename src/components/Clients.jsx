import React from "react";
import SectionHeading from "./SectionHeading";
import { clientsData } from "../data/clients";

export default function Clients() {
  // Duplicate the list so the marquee loops seamlessly
  const marqueeItems = [...clientsData, ...clientsData];

  return (
    <section
      id="clients"
      className="py-20 lg:py-24 bg-white border-y border-gray-100 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="OUR CLIENTS"
          heading="Trusted by Leading Steel Plants & Industries"
          description="Providing certified industrial signage and safety printing solutions for major heavy manufacturing facilities across India."
          alignment="center"
        />

        {/* Auto-scrolling Marquee Carousel */}
        <div className="relative mt-12 overflow-hidden py-4">
          {/* Edge fades */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex gap-5 w-max animate-marquee">
            {marqueeItems.map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="group flex-shrink-0 w-44 sm:w-52 h-28 bg-white rounded-2xl border border-gray-200/80 hover:border-safety-orange/50 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center p-4"
                title={`${client.name} — ${client.industry}`}
              >
                {client.logo ? (
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className="max-h-12 max-w-[140px] w-auto object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-light-grey border border-gray-200 flex items-center justify-center">
                    <span className="font-heading font-black text-sm text-charcoal">
                      {client.initials}
                    </span>
                  </div>
                )}
                <span className="text-[11px] font-semibold text-muted mt-3 text-center line-clamp-1">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
