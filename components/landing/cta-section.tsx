"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { AnimatedDualOrbit } from "./animated-dual-orbit";
import { BookingModal } from "./booking-modal";
import { WaitlistModal } from "./waitlist-modal";

export function CtaSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [waitlistModalOpen, setWaitlistModalOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section id="cta" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="w-full px-3 lg:px-4">
        <div
          className={`relative transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          onMouseMove={handleMouseMove}
        >
          {/* Spotlight effect */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(0,0,0,0.15), transparent 40%)`
            }}
          />
          
          <div className="relative z-10 py-16 lg:py-24">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              {/* Left content */}
              <div className="flex-1">
                <h2 className="text-4xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                  Ready to predict
                  <br />
                  what&apos;s next?
                </h2>

                <p className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-xl">
                  Join thousands of teams predicting ahead with aplil. 
                  Start free, foresee infinitely.
                </p>

                <div className="flex flex-col sm:flex-row items-start gap-3">
                  <Button
                    size="sm"
                    className="bg-foreground hover:bg-foreground/90 text-background px-6 h-9 text-sm rounded-full group"
                    onClick={() => setWaitlistModalOpen(true)}
                  >
                    Join the waitlist
                    <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-9 px-6 text-sm rounded-full border-foreground/20 hover:bg-foreground/5"
                    onClick={() => setBookingModalOpen(true)}
                  >
                    Book an appointment
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground mt-8 font-mono">
                  No credit card required
                </p>
              </div>

              {/* Right animation */}
              <div className="hidden lg:flex items-center justify-center w-[480px] h-[480px] shrink-0 -ml-64 mr-0">
                <AnimatedDualOrbit />
              </div>
            </div>
          </div>


        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal 
        open={bookingModalOpen} 
        onOpenChange={setBookingModalOpen}
      />

      {/* Waitlist Modal */}
      <WaitlistModal 
        open={waitlistModalOpen} 
        onOpenChange={setWaitlistModalOpen}
      />
    </section>
  );
}
