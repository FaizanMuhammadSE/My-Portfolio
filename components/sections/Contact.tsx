"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { personalInfo } from "@/lib/data";
import { Mail, Phone, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_80%,rgba(124,58,237,0.15),transparent)]" />

      <div className="relative container mx-auto px-6 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-2">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
            I&apos;m open to new opportunities, collaborations, or just a good
            conversation about tech. My inbox is always open.
          </p>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-10"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-violet-600 hover:bg-violet-500 text-white shadow-xl shadow-violet-500/30 transition-all duration-300 px-8"
            )}
          >
            <Mail className="mr-2 h-4 w-4" />
            Say Hello
          </a>
        </motion.div>

        {/* Contact details */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground mb-10"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 hover:text-violet-400 transition-colors"
          >
            <Mail className="h-4 w-4" />
            {personalInfo.email}
          </a>
          <a
            href={`tel:${personalInfo.phone}`}
            className="flex items-center gap-2 hover:text-violet-400 transition-colors"
          >
            <Phone className="h-4 w-4" />
            {personalInfo.phone}
          </a>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-violet-400" />
            {personalInfo.location}
          </span>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center gap-4"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-violet-500/30 px-4 py-2 text-sm hover:border-violet-400 hover:bg-violet-500/10 hover:text-violet-300 transition-all duration-200"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-violet-500/30 px-4 py-2 text-sm hover:border-violet-400 hover:bg-violet-500/10 hover:text-violet-300 transition-all duration-200"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
