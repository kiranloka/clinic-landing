import { Button } from "./ui/Button";

export function PromoSections() {
  return (
    <>
      {/* Promo 1: Online Consultation */}
      <section className="py-20 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                24/7 Online Doctor Consultations
              </h2>
              <p className="text-primary-foreground/90 text-lg mb-8 max-w-xl">
                Get quality medical advice from the comfort of your home. Our
                experienced doctors are available round the clock to assist you
                with your health concerns.
              </p>
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-gray-100 border-none shadow-xl"
              >
                Book Appointment Now
              </Button>
            </div>
            {/* Visual element (abstract or could be image) */}
            <div className="hidden md:block">
              <div className="grid grid-cols-2 gap-4 opacity-50">
                <div className="w-24 h-24 rounded-2xl bg-white/20"></div>
                <div className="w-24 h-24 rounded-2xl bg-white/20 translate-y-8"></div>
                <div className="w-24 h-24 rounded-2xl bg-white/20"></div>
                <div className="w-24 h-24 rounded-2xl bg-white/20 translate-y-8"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
