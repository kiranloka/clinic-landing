"use client";
import Image from "next/image";
import { Linkedin, Twitter, Facebook } from "lucide-react";
import { motion } from "framer-motion";

const doctors = [
  {
    name: "Dr. Sarah Chen",
    role: "Cardiologist",
    image: "/images/doctors/dr-1.png",
  },
  {
    name: "Dr. Marcus Johnson",
    role: "Neurologist",
    image: "/images/doctors/dr-2.png",
  },
  {
    name: "Dr. Alejandro Rodriguez",
    role: "Pediatrician",
    image: "/images/doctors/dr-3.png",
  },
];

export function Doctors() {
  return (
    <section className="py-20 bg-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet our team
            </h2>
            <p className="text-gray-600 max-w-lg">
              Our team of highly qualified and experienced doctors are dedicated
              to providing the best possible care.
            </p>
          </div>
          <a
            href="#"
            className="font-semibold text-primary hover:text-primary-hover"
          >
            View All Specialists &rarr;
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {doctors.map((doc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="relative h-80 w-full bg-gray-100 overflow-hidden">
                <Image
                  src={doc.image}
                  alt={doc.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900">{doc.name}</h3>
                <p className="text-primary font-medium mb-4">{doc.role}</p>
                <div className="flex gap-4">
                  <button className="text-gray-400 hover:text-blue-600 transition-colors">
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button className="text-gray-400 hover:text-sky-500 transition-colors">
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button className="text-gray-400 hover:text-blue-700 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
