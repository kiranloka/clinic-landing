"use client";
import {
  Stethoscope,
  Activity,
  Beaker,
  Pill,
  Skull,
  Siren,
} from "lucide-react";
import { Button } from "./ui/Button";
import { motion } from "framer-motion";

const services = [
  {
    icon: Stethoscope,
    title: "Medical Check Up",
    desc: "Comprehensive health screening for early detection and prevention.",
  },
  {
    icon: Activity,
    title: "Dental Care",
    desc: "Expert dental services including cleaning, whitening and surgery.",
  },
  {
    icon: Beaker,
    title: "Laboratory",
    desc: "Advanced diagnostic testing with quick and accurate results.",
  },
  {
    icon: Pill,
    title: "Pharmacy",
    desc: "Fully stocked pharmacy with prescription and OTC medications.",
  },
  {
    icon: Skull,
    title: "Radiology",
    desc: "State-of-the-art imaging services including X-ray and MRI.",
  },
  {
    icon: Siren,
    title: "Emergency",
    desc: "24/7 emergency care for critical medical situations.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-2">
            Our Capabilities
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Facilities and Services
          </h3>
          <p className="text-gray-600">
            We provide a wide range of medical services to cater to all your
            healthcare needs under one roof.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -5 }}
              className="group p-8 rounded-2xl border border-gray-100 bg-white hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.desc}
              </p>
              <Button
                variant="ghost"
                className="p-0 text-primary hover:text-primary-hover hover:bg-transparent inline-flex items-center gap-2 group-hover:gap-3 transition-all"
              >
                Learn More <span aria-hidden="true">&rarr;</span>
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
