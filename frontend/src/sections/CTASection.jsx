import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Apple, Play, Mail, Loader2 } from "lucide-react";
import { DoveLogo } from "@/components/DoveLogo";
import { PhoneMockup } from "@/components/PhoneMockup";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await axios.post(`${API}/waitlist`, { email });
      toast.success("Berhasil! Anda terdaftar di waitlist Simbo.");
      setEmail("");
    } catch (err) {
      if (err.response?.status === 409) toast.info("Email ini sudah terdaftar.");
      else toast.error("Gagal mendaftar. Periksa format email Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="unduh" className="relative bg-[#2b3f87] text-white overflow-hidden" data-testid="cta-section">
      <div className="noise-overlay" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,230,118,0.12),transparent_50%)]" />
      <div className="relative max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="relative inline-block mb-8">
            <span className="radar-ring absolute inset-0 rounded-3xl bg-[#00e676]/40" />
            <span className="radar-ring absolute inset-0 rounded-3xl bg-[#00e676]/30" style={{ animationDelay: "0.8s" }} />
            <div className="relative w-20 h-20 rounded-3xl bg-white shadow-2xl flex items-center justify-center">
              <DoveLogo size={56} className="!shadow-none" />
            </div>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-[0.95]">
            Mulai Perjalanan
            <br />
            Finansial Anda <span className="text-[#00e676]">Hari Ini.</span>
          </h2>
          <p className="mt-5 text-blue-100/80 text-base leading-relaxed max-w-md">
            Unduh Simbo dan rasakan kemudahan mengelola simpanan Anda bersama PT BPR Bangunarta.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 bg-white text-[#1d2b5c] px-6 py-3.5 rounded-2xl font-semibold shadow-lg hover:bg-[#00e676] transition-colors"
              data-testid="download-ios-btn"
            >
              <Apple size={22} />
              <span className="text-left leading-tight"><span className="block text-[10px] font-normal opacity-70">Unduh di</span>App Store</span>
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 bg-white/10 border border-white/25 backdrop-blur-md text-white px-6 py-3.5 rounded-2xl font-semibold hover:bg-white/20 transition-colors"
              data-testid="download-android-btn"
            >
              <Play size={20} className="text-[#00e676]" />
              <span className="text-left leading-tight"><span className="block text-[10px] font-normal opacity-70">Dapatkan di</span>Google Play</span>
            </motion.a>
          </div>

          <form onSubmit={submit} className="mt-10 max-w-md" data-testid="waitlist-form">
            <p className="text-sm font-semibold mb-3 text-blue-100">Atau dapatkan kabar peluncuran lebih dulu:</p>
            <div className="glass-dark rounded-2xl p-1.5 flex items-center gap-2 focus-within:ring-2 focus-within:ring-[#00e676]">
              <Mail size={18} className="ml-3 text-blue-200 shrink-0" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alamat@email.com"
                className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-blue-200/50 py-2.5 min-w-0"
                data-testid="email-waitlist-input"
              />
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="bg-[#00e676] text-[#1d2b5c] text-sm font-bold px-5 py-2.5 rounded-xl disabled:opacity-60 hover:bg-[#69f0ae] transition-colors"
                data-testid="email-waitlist-submit"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : "Daftar"}
              </motion.button>
            </div>
          </form>
        </div>

        <div className="hidden lg:flex justify-center items-center relative">
          <div className="absolute w-72 h-72 rounded-full bg-[#00e676]/10 blur-3xl" />
          <div className="scale-[0.85] anim-float">
            <PhoneMockup dim={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
