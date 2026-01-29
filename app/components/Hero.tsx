"use client";
import Image from "next/image";
import { Button } from "./ui/Button";
import {
  Search,
  Phone,
  ArrowUpRight,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <div className="relative mb-64 lg:mb-48">
      {/* Background Container with Overflow Hidden */}
      <div className="relative pt-20 pb-20 lg:pt-28 lg:pb-28 bg-gradient-to-br from-[#0f766e] via-[#0d9488] to-[#115e59] overflow-hidden rounded-b-[3rem] lg:rounded-b-[5rem]">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-white space-y-8 pb-12"
            >
              <div className="flex items-center gap-2 text-teal-100 font-medium tracking-wide text-sm uppercase">
                <ShieldCheck className="w-5 h-5" />
                <span>Trusted Healthcare Provider</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                The Best Medical <br />
                and Treatment <br />
                <span className="text-teal-200">Center for You</span>
              </h1>

              <p className="text-teal-100/90 text-lg max-w-md leading-relaxed">
                We understand that injuries and acute pain can happen
                unexpectedly. Our emergency services are available 24/7.
              </p>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-white text-teal-900 hover:bg-teal-50 rounded-full px-8 py-6 text-lg font-semibold shadow-xl"
                >
                  Make Appointment
                </Button>
              </motion.div>

              <div className="flex items-center gap-12 pt-8 border-t border-teal-500/30">
                <div>
                  <p className="text-3xl font-bold">24/7</p>
                  <p className="text-teal-200 text-sm">Emergency Service</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">80+</p>
                  <p className="text-teal-200 text-sm">Specialist Doctor</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">100k+</p>
                  <p className="text-teal-200 text-sm">Happy Patients</p>
                </div>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[400px] lg:h-[600px] flex items-end justify-center"
            >
              {/* Circle Background */}
              <div className="absolute center bottom-0 w-[400px] h-[400px] bg-teal-800/40 rounded-full blur-3xl -z-10"></div>
              <div className="absolute center bottom-0 w-[350px] h-[350px] bg-[#064e3b] rounded-full -z-10"></div>

              <Image
                src="/images/hero-doctor-minimal.png"
                alt="Doctor"
                width={600}
                height={800}
                className="object-contain drop-shadow-2xl"
                priority
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Bento Cards - Outside overflow-hidden container */}
      <div className="absolute bottom-0 translate-y-1/2 left-0 right-0 w-full px-4 z-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Latest Visited */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100 flex flex-col justify-between group hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="font-bold text-gray-800 text-lg">
                Latest Visited <br /> Doctor
              </span>
              <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
            </div>
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 relative overflow-hidden"
                >
                  <Image
                    src={`/images/doctors/dr-${i}.png`}
                    fill
                    alt="doc"
                    className="object-cover"
                  />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-white bg-teal-50 flex items-center justify-center text-xs font-bold text-teal-700">
                +4k
              </div>
            </div>
          </motion.div>

          {/* Card 2: Specialist */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-teal-500 to-teal-600 p-6 rounded-3xl shadow-xl text-white flex flex-col justify-between group hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
                <Users className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Our Specialist</h3>
              <p className="text-teal-100 text-sm mb-4">Doctors</p>
              <div className="flex gap-2">
                <div className="h-2 w-8 bg-white/40 rounded-full"></div>
                <div className="h-2 w-2 bg-white/20 rounded-full"></div>
                <div className="h-2 w-2 bg-white/20 rounded-full"></div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Connect */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gray-50 p-6 rounded-3xl shadow-xl border border-gray-100 flex flex-col justify-between group hover:-translate-y-2 transition-transform duration-300"
          >
            <div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">
                Connect with our
                <br /> professional doctor
              </h3>
            </div>
            <div className="flex justify-between items-end">
              <Button
                size="sm"
                className="rounded-full bg-teal-900 text-white hover:bg-teal-800 px-6"
              >
                Connect Now
              </Button>
              <div className="bg-white p-2 rounded-xl shadow-sm">
                <UserPlus className="w-6 h-6 text-teal-600" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
