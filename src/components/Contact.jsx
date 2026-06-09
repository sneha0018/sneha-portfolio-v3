import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // 'idle' | 'sending' | 'success' | 'error'

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("sending");

    try {
      // Email to Sneha
      await emailjs.send(
        "service_ooyd9pm",
        "template_aatl9ee",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "t34pDr4MSXeSV2tQS"
      );

      // Auto reply to visitor
      await emailjs.send(
        "service_ooyd9pm",
        "template_x7b6zx4",
        {
          name: formData.name,
          email: formData.email,
        },
        "t34pDr4MSXeSV2tQS"
      );

      setStatus("success");

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#10b981", "#00f5d4", "#ffffff"],
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setTimeout(() => setStatus("idle"), 6000);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-start md:justify-center px-4 md:px-12 max-w-7xl mx-auto pt-20 md:pt-24 pb-28 md:pb-12 text-left relative z-10 overflow-y-auto no-scrollbar">
      
      {/* Chapter Title Block */}
      <div className="flex items-center gap-4 mb-4 md:mb-8 shrink-0">
        <span className="text-6xl md:text-8xl font-serif font-light text-brandGreen/25 tracking-tight">
          05
        </span>
        <div className="flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-brandMint uppercase font-bold">CHAPTER</span>
          <span className="text-2xl md:text-4xl font-serif text-white tracking-wide">Get In Touch</span>
        </div>
        <div className="flex-1 h-[1px] bg-brandGreen/10 ml-4 hidden md:block" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start max-w-5xl w-full mx-auto">
        {/* Info Column */}
        <div className="lg:col-span-5 text-left space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass rounded-xl p-6 border border-brandGreen/10"
          >
            <h4 className="font-serif text-lg text-white font-semibold mb-3 tracking-wide">
              Connect Directly
            </h4>
            <p className="text-xs text-white/50 leading-relaxed mb-6">
              Have an opening, collaboration idea, or educational content prompt? Drop me a message and let's construct something impactive!
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-brandGreen/5 border border-brandGreen/20 flex items-center justify-center shrink-0 text-brandGreen">
                  <Mail size={16} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[8px] font-mono font-bold tracking-widest text-white/40 uppercase">EMAIL ADDRESS</span>
                  <a
                    href="mailto:snehapriya1801@gmail.com"
                    className="text-xs font-bold text-white hover:text-brandMint hover:underline transition-colors duration-200"
                  >
                    snehapriya1801@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-brandGreen/5 border border-brandGreen/20 flex items-center justify-center shrink-0 text-brandGreen">
                  <Phone size={16} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[8px] font-mono font-bold tracking-widest text-white/40 uppercase">PHONE NUMBER</span>
                  <a
                    href="tel:8867891629"
                    className="text-xs font-bold text-white hover:text-brandMint hover:underline transition-colors duration-200"
                  >
                    +91 88678 91629
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-brandGreen/5 border border-brandGreen/20 flex items-center justify-center shrink-0 text-brandGreen">
                  <MapPin size={16} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[8px] font-mono font-bold tracking-widest text-white/40 uppercase">LOCATION HUB</span>
                  <span className="text-xs font-bold text-white/80">
                    Bangalore, Karnataka, India
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7 w-full">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="glass rounded-xl p-6 md:p-8 border border-brandGreen/10 relative overflow-hidden text-left"
          >
            {/* Grid background decoration */}
            <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none" />

            <form
              onSubmit={handleFormSubmit}
              className="space-y-4 relative z-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label
                    htmlFor="name"
                    className="text-[9px] font-mono font-bold text-white/40 uppercase tracking-widest block"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your name"
                    className="w-full bg-[#020804]/60 border border-brandGreen/10 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:border-brandMint focus:bg-brandGreen/5 focus:outline-none transition-all duration-300"
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label
                    htmlFor="email"
                    className="text-[9px] font-mono font-bold text-white/40 uppercase tracking-widest block"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                    className="w-full bg-[#020804]/60 border border-brandGreen/10 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:border-brandMint focus:bg-brandGreen/5 focus:outline-none transition-all duration-300"
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label
                  htmlFor="message"
                  className="text-[9px] font-mono font-bold text-white/40 uppercase tracking-widest block"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="How can I help you?"
                  className="w-full bg-[#020804]/60 border border-brandGreen/10 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:border-brandMint focus:bg-brandGreen/5 focus:outline-none transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending" || status === "success"}
                className="group flex items-center justify-center gap-2 bg-gradient-to-r from-brandGreen to-brandMint text-[#020804] font-mono font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-xl shadow-[0_4px_15px_rgba(16,185,129,0.25)] hover:shadow-[0_4px_25px_rgba(16,185,129,0.4)] disabled:opacity-50 transition-all duration-300 transform hover:-translate-y-0.5 w-full md:w-auto cursor-pointer"
              >
                {status === "sending" ? (
                  <>
                    Sending Msg...
                    <Loader2 className="animate-spin" size={12} />
                  </>
                ) : status === "success" ? (
                  <>
                    Sent Successfully
                    <CheckCircle2 size={12} />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send
                      size={12}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                    />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
