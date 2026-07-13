import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PhoneMockup } from "@/components/PhoneMockup";
import { GrowthChart, PieDonut } from "@/components/GrowthChart";
import { GoldenTree } from "@/components/GoldenTree";
import { MutasiStream, MutasiFolders } from "@/components/MutasiStream";
import { ChevronDown, Wallet, Vault, ReceiptText } from "lucide-react";

gsap.registerPlugin(useGSAP);

const symbols = [
  { t: "Rp", x: "8%", y: "18%", tx: "38vw", ty: "26vh", c: "#00e676" },
  { t: "$", x: "88%", y: "22%", tx: "-34vw", ty: "22vh", c: "#ffd700" },
  { t: "%", x: "12%", y: "72%", tx: "34vw", ty: "-18vh", c: "#3b52a3" },
  { t: "▲", x: "84%", y: "68%", tx: "-30vw", ty: "-14vh", c: "#00e676" },
  { t: "●", x: "20%", y: "40%", tx: "26vw", ty: "6vh", c: "#ffd700" },
  { t: "◆", x: "78%", y: "44%", tx: "-24vw", ty: "4vh", c: "#2b3f87" },
  { t: "Rp", x: "30%", y: "12%", tx: "16vw", ty: "32vh", c: "#3b52a3" },
  { t: "+", x: "68%", y: "10%", tx: "-14vw", ty: "34vh", c: "#00e676" },
];

export default function ScrollyTelling() {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const balRef = useRef(null);
  const monthRef = useRef(null);
  const returnRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, reduced } = ctx.conditions;

          if (reduced) {
            gsap.set(wrapRef.current, { height: "100vh" });
            gsap.set(".screen-off", { opacity: 0 });
            gsap.set(".panel:not(.panel-hero)", { display: "none" });
            gsap.set(".float-sym, .scroll-hint", { display: "none" });
            return;
          }

          let cleanup;
          try {
          const chartPath = stageRef.current.querySelector(".chart-path");
          if (chartPath) {
            const len = chartPath.getTotalLength();
            gsap.set(chartPath, { strokeDasharray: len, strokeDashoffset: len });
          }
          gsap.set(".chart-area", { opacity: 0 });
          gsap.set(".chart-dot", { scale: 0, transformOrigin: "center" });
          gsap.set(".panel:not(.panel-hero)", { opacity: 0 });
          gsap.set(".panel:not(.panel-hero)", { pointerEvents: "none" });
          gsap.set(".tree-grow", { scaleY: 0 });
          gsap.set(".tree-coin", { scale: 0, opacity: 0 });
          gsap.set(".muta-tag", { opacity: 0, scale: 0.4 });
          gsap.set(".muta-folder", { opacity: 0, y: 30 });

          gsap.from(".hero-line", { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: "power3.out", delay: 0.2 });
          gsap.from(".phone-holder", { y: 80, opacity: 0, duration: 1.2, ease: "power3.out" });

          const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });

          // ============ SEGMEN A: layar menyala + simbol tergravitasi ============
          tl.addLabel("A", 0);
          tl.to(".screen-off", { opacity: 0, duration: 6 }, "A");
          tl.to(
            ".float-sym",
            { x: (i, el) => el.dataset.tx, y: (i, el) => el.dataset.ty, scale: 0.15, opacity: 0, duration: 10, stagger: 0.6, ease: "power1.in" },
            "A"
          );
          tl.to(".panel-hero", { opacity: 0, y: -80, duration: 6 }, "A+=4");
          tl.to(".scroll-hint", { opacity: 0, duration: 3 }, "A");

          // ============ SEGMEN B: saldo real-time ============
          tl.addLabel("B", 13);
          tl.to(".phone-holder", { x: desktop ? "-26vw" : 0, rotateY: desktop ? 18 : 8, rotateZ: -4, scale: desktop ? 1 : 0.72, duration: 8 }, "B");
          tl.to(".panel-balance", { opacity: 1, y: 0, duration: 6 }, "B+=4");
          tl.to(".chart-path", { strokeDashoffset: 0, duration: 12 }, "B+=5");
          tl.to(".chart-area", { opacity: 1, duration: 8 }, "B+=9");
          tl.to(".chart-dot", { scale: 1, duration: 3 }, "B+=15");
          tl.to(".pie-seg", { strokeDashoffset: 96, duration: 10 }, "B+=6");
          tl.to(".pie-seg2", { opacity: 1, duration: 6 }, "B+=10");
          const bal = { v: 0 };
          tl.to(
            bal,
            {
              v: 100000000,
              duration: 12,
              onUpdate: () => {
                if (balRef.current) balRef.current.textContent = "Rp " + Math.round(bal.v).toLocaleString("id-ID");
              },
            },
            "B+=5"
          );

          // ============ SEGMEN C: deposito / brankas digital ============
          tl.addLabel("C", 36);
          tl.to(".panel-balance", { opacity: 0, y: -60, duration: 5 }, "C");
          tl.to(".bg-dark", { opacity: 1, duration: 8 }, "C");
          tl.to(".phone-holder", { x: desktop ? "22vw" : 0, rotateY: desktop ? -14 : -6, rotateZ: 2, duration: 8 }, "C+=2");
          tl.to(".ps-dash", { opacity: 0, duration: 4 }, "C+=3");
          tl.to(".ps-depo", { opacity: 1, duration: 4 }, "C+=4");
          tl.to(".panel-depo", { opacity: 1, y: 0, duration: 6 }, "C+=6");
          tl.to(".tree-grow", { scaleY: 1, duration: 10, ease: "power1.out" }, "C+=8");
          tl.to(".tree-coin", { scale: 1, opacity: 1, stagger: 1.2, duration: 4 }, "C+=13");
          tl.to(".depo-fill", { width: "100%", duration: 14 }, "C+=8");
          tl.to(".depo-thumb", { left: "100%", duration: 14 }, "C+=8");
          const depo = { m: 1, r: 250000 };
          tl.to(
            depo,
            {
              m: 12,
              r: 3000000,
              duration: 14,
              onUpdate: () => {
                if (monthRef.current) monthRef.current.textContent = Math.round(depo.m);
                if (returnRef.current) returnRef.current.textContent = "+Rp " + (Math.round(depo.r / 1000) * 1000).toLocaleString("id-ID");
              },
            },
            "C+=8"
          );

          // ============ SEGMEN D: mutasi rekening ============
          tl.addLabel("D", 62);
          tl.to(".panel-depo", { opacity: 0, y: -60, duration: 5 }, "D");
          tl.to(".bg-dark", { opacity: 0, duration: 8 }, "D");
          tl.to(".phone-holder", { x: 0, rotateY: 0, rotateZ: 0, rotateX: 46, scale: desktop ? 0.82 : 0.6, y: "8vh", duration: 8 }, "D+=1");
          tl.to(".ps-depo", { opacity: 0, duration: 4 }, "D+=2");
          tl.to(".ps-muta", { opacity: 1, duration: 4 }, "D+=3");
          tl.to(".panel-muta", { opacity: 1, y: 0, duration: 6 }, "D+=4");
          tl.fromTo(".muta-col", { y: "35vh", opacity: 0 }, { y: "-55vh", opacity: 1, duration: 22 }, "D+=5");
          tl.to(".muta-folder", { opacity: 1, y: 0, stagger: 1.5, duration: 5 }, "D+=8");
          tl.to(".muta-tag", { opacity: 1, scale: 1, x: (i, el) => el.dataset.tx, y: (i, el) => el.dataset.ty, stagger: 2, duration: 8, ease: "power2.inOut" }, "D+=10");

          // ============ SEGMEN E: menuju CTA ============
          tl.addLabel("E", 94);
          tl.to(".panel-muta", { opacity: 0, duration: 3 }, "E");
          tl.to(".muta-col", { opacity: 0, duration: 3 }, "E");
          tl.to(".phone-holder", { scale: 0.5, opacity: 0, y: "-6vh", rotateX: 0, duration: 6 }, "E");
          tl.to({}, { duration: 2 });

          // ====== PENGGERAK SCROLL MANUAL (tidak bergantung ScrollTrigger) ======
          // Membaca posisi wrapper via getBoundingClientRect setiap event scroll,
          // sehingga bekerja di scroller apa pun (window, div, iframe) tanpa pengukuran basi.
          const clamp01 = gsap.utils.clamp(0, 1);
          const update = () => {
            const wrap = wrapRef.current;
            if (!wrap) return;
            const rect = wrap.getBoundingClientRect();
            const total = rect.height - window.innerHeight;
            const p = clamp01(total > 0 ? -rect.top / total : 0);
            gsap.to(tl, { progress: p, duration: 0.5, ease: "power1.out", overwrite: true });
          };
          update();
          if (document.fonts?.ready) document.fonts.ready.then(update);
          document.addEventListener("scroll", update, { capture: true, passive: true });
          window.addEventListener("resize", update);
          cleanup = () => {
            document.removeEventListener("scroll", update, { capture: true });
            window.removeEventListener("resize", update);
          };
          } catch (e) {
            console.error("Scrollytelling fallback:", e);
            gsap.set(wrapRef.current, { height: "100vh" });
            gsap.set(".screen-off", { opacity: 0 });
            gsap.set(".panel:not(.panel-hero)", { display: "none" });
            gsap.set(".float-sym, .scroll-hint", { display: "none" });
            return;
          }
          return cleanup;
        }
      );
    },
    { scope: stageRef }
  );

  return (
    <div ref={wrapRef} className="relative" style={{ height: "620vh" }} data-testid="scrolly-wrapper">
      <section ref={stageRef} className="sticky top-0 h-screen w-full overflow-hidden bg-[#f8fafc]" style={{ perspective: "1400px" }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(43,63,135,0.08),transparent_60%)]" />
        <div className="bg-dark absolute inset-0 bg-[#0f172a] opacity-0">
          <div className="noise-overlay" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(255,215,0,0.07),transparent_55%)]" />
        </div>

        {symbols.map((s, i) => (
          <div key={i} className="float-sym absolute z-10 pointer-events-none" style={{ left: s.x, top: s.y }} data-tx={s.tx} data-ty={s.ty}>
            <span
              className="anim-float block font-display font-black text-3xl md:text-5xl opacity-60"
              style={{ color: s.c, animationDelay: `${i * 0.4}s` }}
            >
              {s.t}
            </span>
          </div>
        ))}

        {/* PHONE */}
        <div className="phone-holder absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20" style={{ transformStyle: "preserve-3d" }}>
          <PhoneMockup />
        </div>

        {/* PANEL HERO */}
        <div className="panel panel-hero absolute inset-x-0 top-[12%] lg:top-auto lg:left-16 lg:bottom-24 lg:max-w-lg z-30 px-6 lg:px-0 text-center lg:text-left">
          <div className="glass rounded-3xl p-6 md:p-8 inline-block">
            <p className="hero-line text-xs font-bold tracking-[0.3em] text-[#00a854] mb-3">PT BPR BANGUNARTA · OJK · LPS</p>
            <h1 className="hero-line font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-[0.95] text-[#1d2b5c]">
              Simbo: Kekayaan Anda,
              <br />
              <span className="text-[#2b3f87]">Lebih </span>
              <span className="relative text-[#00a854]">
                Sederhana.
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 9 C 60 2, 140 2, 198 8" stroke="#00e676" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="hero-line mt-5 text-slate-600 text-sm md:text-base leading-relaxed max-w-md">
              Cek saldo, kelola deposito, dan pantau mutasi rekening — semua dalam satu genggaman. Gulir untuk menjelajah.
            </p>
          </div>
        </div>

        <div className="scroll-hint absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center text-slate-400">
          <p className="text-[10px] tracking-[0.3em] mb-1">GULIR</p>
          <ChevronDown size={18} className="animate-bounce" />
        </div>

        {/* PANEL SALDO */}
        <div className="panel panel-balance absolute inset-x-4 bottom-6 lg:inset-x-auto lg:bottom-auto lg:right-14 lg:top-1/2 lg:-translate-y-1/2 lg:max-w-xl z-30 translate-y-10">
          <div className="glass rounded-3xl p-6 md:p-10">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-9 h-9 rounded-xl bg-[#2b3f87] flex items-center justify-center"><Wallet size={16} className="text-[#00e676]" /></span>
              <p className="text-xs font-bold tracking-[0.25em] text-[#2b3f87]">FITUR 01</p>
            </div>
            <h2 className="font-display font-bold text-2xl md:text-4xl tracking-tight text-[#1d2b5c]">Saldo Real-Time & Analitik</h2>
            <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed hidden md:block">
              Pantau saldo rekening Anda secara langsung dengan visualisasi pertumbuhan yang hidup.
            </p>
            <p ref={balRef} className="font-mono-num text-3xl md:text-5xl font-bold text-[#2b3f87] mt-4 md:mt-6" data-testid="balance-countup">Rp 0</p>
            <div className="mt-4 md:mt-6 flex items-end gap-6">
              <GrowthChart />
              <div className="hidden md:block"><PieDonut /></div>
            </div>
          </div>
        </div>

        {/* PANEL DEPOSITO */}
        <div className="panel panel-depo absolute inset-x-4 bottom-6 lg:inset-x-auto lg:bottom-auto lg:left-14 lg:top-1/2 lg:-translate-y-1/2 lg:max-w-xl z-30 translate-y-10">
          <div className="glass-dark rounded-3xl p-6 md:p-8 text-white">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-9 h-9 rounded-xl bg-[#ffd700]/15 border border-[#ffd700]/30 flex items-center justify-center"><Vault size={16} className="text-[#ffd700]" /></span>
              <p className="text-xs font-bold tracking-[0.25em] text-[#ffd700]">FITUR 02</p>
            </div>
            <h2 className="font-display font-bold text-2xl md:text-4xl tracking-tight">Deposito Berbunga Tinggi</h2>
            <p className="mt-3 text-slate-300 text-sm md:text-base leading-relaxed hidden md:block">
              Seperti benih yang tumbuh menjadi pohon emas — dana Anda berkembang aman dalam brankas digital, dijamin LPS.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <div className="hidden md:block shrink-0 w-36"><GoldenTree /></div>
              <div className="flex-1">
                <div className="flex justify-between items-baseline mb-2">
                  <p className="text-xs text-slate-400">Tenor</p>
                  <p className="font-mono-num text-lg font-bold text-[#ffd700]"><span ref={monthRef} data-testid="depo-month">1</span> bulan</p>
                </div>
                <div className="relative h-2.5 rounded-full bg-slate-700/80">
                  <div className="depo-fill absolute left-0 top-0 h-full w-0 rounded-full bg-gradient-to-r from-[#00e676] to-[#ffd700]" />
                  <div className="depo-thumb absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white shadow-[0_0_12px_rgba(255,215,0,0.8)] border-2 border-[#ffd700]" />
                </div>
                <div className="flex justify-between mt-1.5 text-[10px] text-slate-500 font-mono-num"><span>1 bln</span><span>12 bln</span></div>
                <p className="text-xs text-slate-400 mt-3">Proyeksi bunga (Rp 50 jt @6% p.a.)</p>
                <p ref={returnRef} className="font-mono-num text-xl md:text-3xl font-bold text-[#00e676] whitespace-nowrap" data-testid="depo-return">+Rp 250.000</p>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL MUTASI */}
        <div className="panel panel-muta absolute inset-x-4 top-20 lg:inset-x-auto lg:top-auto lg:left-14 lg:bottom-1/2 lg:translate-y-1/2 lg:max-w-md z-30 translate-y-10">
          <div className="glass rounded-3xl p-6 md:p-10">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-9 h-9 rounded-xl bg-[#2b3f87] flex items-center justify-center"><ReceiptText size={16} className="text-[#00e676]" /></span>
              <p className="text-xs font-bold tracking-[0.25em] text-[#2b3f87]">FITUR 03</p>
            </div>
            <h2 className="font-display font-bold text-2xl md:text-4xl tracking-tight text-[#1d2b5c]">Mutasi Rekening Cerdas</h2>
            <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed hidden md:block">
              Riwayat transaksi mengalir rapi seperti sungai data — dikategorikan otomatis ke dalam folder pintar.
            </p>
            <MutasiFolders />
          </div>
        </div>

        <MutasiStream />
      </section>
    </div>
  );
}
