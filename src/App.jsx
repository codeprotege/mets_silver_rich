import { useEffect, useRef, useState } from "react";
import {
  Activity,
  HeartPulse,
  Gauge,
  Droplets,
  ArrowUpRight
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE =
  "https://images.pexels.com/photos/6787160/pexels-photo-6787160.jpeg?cs=srgb&dl=pexels-marcus-aurelius-6787160.jpg&fm=jpg";
const MANIFESTO_IMAGE =
  "https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=2000&q=80";

const copy = {
  en: {
    navLinks: [
      { label: "Protocol", href: "#protocol" },
      { label: "Results", href: "#results" },
      { label: "For Silver-Rich", href: "#silver-rich" },
      { label: "Pricing", href: "#pricing" }
    ],
    navCta: "Become a METS Partner",
    hero: {
      eyebrow: "Metabolic Scientific Management System",
      headline: "Metabolic science beyond",
      highlight: "plateaus.",
      purpose:
        "Metabolic Scientific Management System — a 1-hour, science-backed metabolic reset protocol for Hong Kong’s silver-rich adults.",
      primaryCta: "Understand the program and become a partner",
      secondaryCta: "View 6-session protocol"
    },
    pillars: [
      {
        label: "Metabolic",
        detail: "Reset glucose stability and fat-burning capacity."
      },
      {
        label: "Essential",
        detail: "Precision nutrition with Proflex and GC Control."
      },
      {
        label: "Timing (1hr)",
        detail: "Structured 60-minute HIIT-based sessions."
      },
      {
        label: "Science",
        detail: "Data-led tracking with lab-grade comparisons."
      }
    ],
    results: {
      eyebrow: "Interactive Functional Artifacts",
      title: "METS in motion: clinical precision with human rhythm.",
      body:
        "Every interaction mirrors the METS methodology—structured, timed, measurable, and tailored to metabolic risk profiles."
    },
    features: [
      {
        label: "Diagnostic Shuffler",
        title: "Structured 1-hour metabolic sessions",
        description:
          "Each cycle begins with metabolic risk screening—waist, glucose, blood pressure, and lipids—then flows into a 60-minute HIIT protocol."
      },
      {
        label: "Telemetry Typewriter",
        title: "Science-led tracking with measurable change",
        description:
          "Lab-grade comparisons and vitals logging validate the METS reset, without overpromising outcomes."
      },
      {
        label: "Protocol Scheduler",
        title: "Designed for silver-rich professionals",
        description:
          "6-session and 11-session pathways with partner-ready scheduling and SOP-aligned timing."
      }
    ],
    diagnosticStackSeed: [
      {
        title: "Metabolic Screening",
        subtitle: "Waist, BP, glucose, lipids baseline."
      },
      {
        title: "1-Hour HIIT Block",
        subtitle: "Warm-up, intervals, cool-down in SOP."
      },
      {
        title: "Vitals + Recovery",
        subtitle: "Post-session checks and adjustment notes."
      }
    ],
    telemetryMessages: [
      "Fasting glucose trend: stable",
      "Waist circumference -2.6 cm (6 sessions)",
      "Blood pressure calibration: normalized",
      "HIIT workload +18% tolerance",
      "Proflex compliance: 92% adherence"
    ],
    liveFeedLabel: "METS Live Feed",
    scheduler: {
      label: "Protocol Scheduler",
      timing: "Timing",
      save: "Save METS Plan",
      duration: "60 min"
    },
    manifesto: {
      title: "The Manifesto",
      line1: "Most metabolic programs focus on unsupervised exercise or generic diet plans.",
      line2: "We focus on structured, measurable, evidence-based 1-hour protocols."
    },
    protocol: {
      eyebrow: "Sticky Stacking Archive",
      title: "The METS SOP: assess → activate → adapt.",
      body:
        "A repeatable system built for metabolic syndrome management, anchored by assessment, 1-hour HIIT sessions, and data-driven adjustments.",
      steps: [
        {
          label: "01 — Baseline METS Scan",
          title: "Assess metabolic risk markers.",
          desc:
            "Document waist, blood pressure, fasting glucose, lipids, and fitness capacity before starting the METS protocol."
        },
        {
          label: "02 — 1-Hour Metabolic Session",
          title: "Activate with structured HIIT + nutrition.",
          desc:
            "Deliver a 60-minute METS session: warm-up, HIIT intervals, cool-down, then Proflex + GC Control timing."
        },
        {
          label: "03 — Track & Adjust",
          title: "Adapt with 6- or 11-session loops.",
          desc:
            "Review telemetry, adjust intensity, and calibrate nutrition while aligning the 50/50 partner model with client outcomes."
        }
      ]
    },
    silver: {
      eyebrow: "For Silver-Rich Adults",
      title: "Built for Hong Kong’s senior professionals who demand evidence.",
      body:
        "METS is engineered for middle-aged and older adults managing metabolic risk factors. Every session is structured, monitored, and aligned with measurable indicators.",
      riskFactors: [
        "Waist circumference",
        "Fasting glucose",
        "Blood pressure",
        "Blood lipids"
      ],
      highlightTitle: "Premium health management with clinical discipline.",
      highlightBody:
        "The program pairs supervised exercise, nutrition compliance, and data governance to build trust with older, affluent clients who expect precision.",
      highlightLink: "Designed for longevity-minded professionals"
    },
    pricing: {
      eyebrow: "Membership & Pricing",
      title: "Clear pricing, transparent economics.",
      body:
        "Packages reflect METS SOP depth and the 50/50 partner model while preserving premium service for silver-rich members.",
      tiers: [
        {
          name: "Essential",
          price: "HK$ 8,880",
          desc: "6-session METS cycle with baseline + comparison assessment.",
          details: [
            "1-hour structured HIIT sessions",
            "Proflex + GC Control nutrition guidance",
            "METS tracking dashboard",
            "Silver-Rich concierge check-ins"
          ],
          highlight: false
        },
        {
          name: "Performance",
          price: "11-session Deep Reset",
          desc: "Extended protocol with additional adjustment loops and recovery.",
          details: [
            "11-session metabolic reset cadence",
            "Enhanced Proflex intake planning",
            "Weekly telemetry review",
            "Priority scheduling for silver-rich members"
          ],
          highlight: true
        },
        {
          name: "Enterprise",
          price: "50 / 50 Partner Model",
          desc: "Clinic partnership with transparent profit-sharing economics.",
          details: [
            "HK$ 4,200 partner margin per cohort",
            "HK$ 2,500 nutrition consultant share",
            "Partner training + certification",
            "Silver-Rich Academy co-marketing"
          ],
          highlight: false
        }
      ]
    },
    footer: {
      tagline:
        "A data-driven metabolic system for older professionals seeking precision health management.",
      status: "System Operational · METS Cohort Live",
      navLabel: "Navigation",
      contactLabel: "Contact",
      contactLine: "Request an assessment or partner intake via the METS protocol team.",
      disclaimer:
        "This program is for education and wellness management only and does not provide medical advice."
    }
  },
  zh: {
    navLinks: [
      { label: "方案流程", href: "#protocol" },
      { label: "成果", href: "#results" },
      { label: "銀富族族群", href: "#silver-rich" },
      { label: "方案價格", href: "#pricing" }
    ],
    navCta: "成為 METS 夥伴",
    hero: {
      eyebrow: "代謝科學管理系統",
      headline: "代謝科學，超越",
      highlight: "停滯期。",
      purpose:
        "代謝科學管理系統——專為香港銀富族打造的 1 小時、科學驗證的代謝重塑方案。",
      primaryCta: "了解課程並成為合作夥伴",
      secondaryCta: "查看 6 次方案流程"
    },
    pillars: [
      {
        label: "Metabolic",
        detail: "穩定血糖與燃脂能力，啟動代謝重啟。"
      },
      {
        label: "Essential",
        detail: "Proflex 與 GC Control 的精準營養支援。"
      },
      {
        label: "Timing（1 小時）",
        detail: "60 分鐘結構化 HIIT 方案。"
      },
      {
        label: "Science",
        detail: "數據追蹤與實證比對。"
      }
    ],
    results: {
      eyebrow: "互動式功能載體",
      title: "METS 的節奏：臨床精度與人本節律。",
      body: "每個互動都反映 METS 方法論：結構化、可量化、以時間為核心。"
    },
    features: [
      {
        label: "診斷洗牌",
        title: "結構化 1 小時代謝課程",
        description:
          "每一輪從代謝風險評估開始（腰圍、血糖、血壓、血脂），再進入 60 分鐘 HIIT SOP。"
      },
      {
        label: "數據電文",
        title: "以科學追蹤支撐可衡量變化",
        description: "以檢測數據與生理指標記錄驗證 METS 重塑，不做醫療承諾。"
      },
      {
        label: "節奏排程",
        title: "為銀富族專業人士設計",
        description: "6 次與 11 次週期安排，結合合作夥伴排程與 SOP 時間邏輯。"
      }
    ],
    diagnosticStackSeed: [
      {
        title: "代謝初檢",
        subtitle: "腰圍、血壓、血糖、血脂基準。"
      },
      {
        title: "1 小時 HIIT 模組",
        subtitle: "熱身、間歇、緩和的 SOP。"
      },
      {
        title: "生命徵象與恢復",
        subtitle: "課後檢測與調整紀錄。"
      }
    ],
    telemetryMessages: [
      "空腹血糖趨勢：穩定",
      "腰圍 -2.6 cm（6 次）",
      "血壓校準：穩定",
      "HIIT 負荷 +18%",
      "Proflex 遵從率 92%"
    ],
    liveFeedLabel: "METS 即時紀錄",
    scheduler: {
      label: "節奏排程",
      timing: "時間",
      save: "儲存 METS 計畫",
      duration: "60 分鐘"
    },
    manifesto: {
      title: "宣言",
      line1: "多數代謝方案著重於自助式運動或通用飲食。",
      line2: "我們專注於結構化、可衡量、以證據為本的 1 小時方案。"
    },
    protocol: {
      eyebrow: "黏貼式流程檔案",
      title: "METS SOP：評估 → 啟動 → 調整。",
      body:
        "為代謝症候群建立可複製的流程：評估、1 小時 HIIT、數據化調整。",
      steps: [
        {
          label: "01 — METS 基準掃描",
          title: "評估代謝風險指標。",
          desc:
            "記錄腰圍、血壓、空腹血糖、血脂與體能基準後啟動方案。"
        },
        {
          label: "02 — 1 小時代謝課",
          title: "結構化 HIIT + 營養介入。",
          desc:
            "完成 60 分鐘課程：熱身、HIIT、緩和，再銜接 Proflex + GC Control。"
        },
        {
          label: "03 — 追蹤與調整",
          title: "以 6 / 11 次週期迭代。",
          desc:
            "根據數據調整強度與營養，同步呈現 50/50 合作模式價值。"
        }
      ]
    },
    silver: {
      eyebrow: "銀富族族群",
      title: "專為重視證據的香港中高齡專業人士設計。",
      body:
        "METS 專注於有代謝風險的中高齡族群，每一次課程皆被監控、記錄並可被驗證。",
      riskFactors: ["腰圍", "空腹血糖", "血壓", "血脂"],
      highlightTitle: "以臨床紀律打造高端健康管理。",
      highlightBody:
        "透過運動監控、營養遵從與數據管理，建立銀富族客群對精準健康的信任。",
      highlightLink: "為長壽型專業人士設計"
    },
    pricing: {
      eyebrow: "會員與價格",
      title: "價格清晰，收益透明。",
      body: "方案設計反映 METS SOP 深度與 50/50 合作模型。",
      tiers: [
        {
          name: "Essential 基礎",
          price: "HK$ 8,880",
          desc: "6 次 METS 方案，含基準與對比檢測。",
          details: [
            "1 小時 HIIT 結構化課程",
            "Proflex + GC Control 營養引導",
            "METS 追蹤儀表板",
            "銀富族專屬關懷"
          ],
          highlight: false
        },
        {
          name: "Performance 強化",
          price: "11 次深度重塑",
          desc: "延伸週期，增加調整與恢復回合。",
          details: [
            "11 次代謝重塑節奏",
            "強化 Proflex 攝取規劃",
            "每週數據回顧",
            "銀富族優先排程"
          ],
          highlight: true
        },
        {
          name: "Enterprise 夥伴",
          price: "50 / 50 合作模式",
          desc: "診所合作與透明分潤。",
          details: [
            "每期約 HK$ 4,200 夥伴利潤",
            "營養顧問分成 HK$ 2,500",
            "夥伴訓練與認證",
            "銀富族教育學院共同行銷"
          ],
          highlight: false
        }
      ]
    },
    footer: {
      tagline: "為高端專業人士打造的數據化代謝管理系統。",
      status: "系統運作中 · METS 梯隊進行",
      navLabel: "導覽",
      contactLabel: "聯絡",
      contactLine: "透過 METS 團隊預約評估或合作接洽。",
      disclaimer: "本方案為健康管理與教育用途，不提供醫療建議。"
    }
  }
};

function splitWords(text, lang) {
  if (lang === "zh") {
    return text.split("").map((char, idx) => (
      <span key={`${char}-${idx}`} className="inline-block mr-1">
        {char}
      </span>
    ));
  }
  return text.split(" ").map((word, idx) => (
    <span key={`${word}-${idx}`} className="inline-block mr-2">
      {word}
    </span>
  ));
}

function getInitialLang() {
  if (typeof window === "undefined") {
    return "en";
  }
  const params = new URLSearchParams(window.location.search);
  const paramLang = params.get("lang");
  if (paramLang === "zh" || paramLang === "en") {
    return paramLang;
  }
  const stored = window.localStorage.getItem("lang");
  if (stored === "zh" || stored === "en") {
    return stored;
  }
  if (navigator.language && navigator.language.startsWith("zh")) {
    return "zh";
  }
  return "en";
}

export default function App() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const manifestoRef = useRef(null);
  const schedulerRef = useRef(null);
  const cursorRef = useRef(null);
  const [lang, setLang] = useState(getInitialLang);
  const t = copy[lang];
  const [navSolid, setNavSolid] = useState(false);
  const [diagnosticStack, setDiagnosticStack] = useState(t.diagnosticStackSeed);
  const [typedText, setTypedText] = useState("");
  const [typeIndex, setTypeIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    }
    if (typeof window !== "undefined") {
      window.localStorage.setItem("lang", lang);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    }
  }, [lang]);

  useEffect(() => {
    setDiagnosticStack(t.diagnosticStackSeed);
    setTypedText("");
    setTypeIndex(0);
    setCharIndex(0);
  }, [lang, t.diagnosticStackSeed]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setNavSolid(!entry.isIntersecting);
      },
      { threshold: 0.4 }
    );
    if (heroRef.current) {
      observer.observe(heroRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const currentMessage =
      t.telemetryMessages[typeIndex % t.telemetryMessages.length];
    let resetTimeout;
    const timeout = setTimeout(() => {
      if (charIndex < currentMessage.length) {
        setTypedText((prev) => prev + currentMessage[charIndex]);
        setCharIndex((prev) => prev + 1);
      } else {
        resetTimeout = setTimeout(() => {
          setTypedText("");
          setCharIndex(0);
          setTypeIndex((prev) => (prev + 1) % t.telemetryMessages.length);
        }, 1200);
      }
    }, 40);
    return () => {
      clearTimeout(timeout);
      if (resetTimeout) {
        clearTimeout(resetTimeout);
      }
    };
  }, [charIndex, typeIndex, t.telemetryMessages]);

  useEffect(() => {
    const shufflerInterval = setInterval(() => {
      setDiagnosticStack((prev) => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, 3000);

    const ctx = gsap.context(() => {
      gsap.from(".js-hero", {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: "power3.out"
      });

      gsap.utils.toArray(".js-fade-up").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 85%"
          },
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        });
      });

      const manifestoWords = manifestoRef.current?.querySelectorAll("span");
      if (manifestoWords?.length) {
        gsap.from(manifestoWords, {
          scrollTrigger: {
            trigger: manifestoRef.current,
            start: "top 70%"
          },
          y: 24,
          opacity: 0,
          stagger: 0.05,
          ease: "power3.out"
        });
      }

      gsap.to(".js-parallax", {
        y: 80,
        ease: "none",
        scrollTrigger: {
          trigger: ".js-parallax-wrap",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      gsap.to(".js-helix", {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%"
      });

      gsap.to(".js-scan", {
        x: 160,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });

      gsap.to(".js-wave", {
        strokeDashoffset: 0,
        duration: 3,
        repeat: -1,
        ease: "power2.inOut"
      });

      const protocolCards = gsap.utils.toArray(".js-protocol-card");
      protocolCards.forEach((card, index) => {
        gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top top",
            end: "+=100%",
            scrub: true,
            pin: true,
            pinSpacing: true
          }
        }).to(card, {
          scale: index === protocolCards.length - 1 ? 1 : 0.9,
          opacity: index === protocolCards.length - 1 ? 1 : 0.5,
          filter: index === protocolCards.length - 1 ? "blur(0px)" : "blur(20px)",
          ease: "power2.inOut"
        });
      });

      const schedule = schedulerRef.current;
      const cursor = cursorRef.current;
      if (schedule && cursor) {
        const days = schedule.querySelectorAll("[data-day]");
        const saveBtn = schedule.querySelector("[data-save]");
        const getPos = (el) => {
          const rect = el.getBoundingClientRect();
          const parent = schedule.getBoundingClientRect();
          return {
            x: rect.left - parent.left + rect.width / 2 - 10,
            y: rect.top - parent.top + rect.height / 2 - 10
          };
        };
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
        days.forEach((day) => {
          const pos = getPos(day);
          tl.to(cursor, {
            x: pos.x,
            y: pos.y,
            duration: 0.6,
            ease: "power2.inOut"
          });
          tl.to(
            day,
            { backgroundColor: "var(--accent)", color: "#fff", duration: 0.2 },
            "<"
          );
          tl.to(day, { backgroundColor: "transparent", color: "inherit", duration: 0.2 }, ">0.6");
        });
        if (saveBtn) {
          const pos = getPos(saveBtn);
          tl.to(cursor, {
            x: pos.x,
            y: pos.y,
            duration: 0.7,
            ease: "power2.inOut"
          });
          tl.to(saveBtn, { scale: 0.96, duration: 0.15 }, "<");
          tl.to(saveBtn, { scale: 1, duration: 0.15 });
        }
      }
    }, rootRef);
    return () => {
      clearInterval(shufflerInterval);
      ctx.revert();
    };
  }, []);

  const features = t.features;

  return (
    <div ref={rootRef} className="relative">
      <nav
        className={`fixed top-6 left-1/2 z-50 flex w-[92%] max-w-5xl -translate-x-1/2 items-center justify-between rounded-full px-6 py-3 transition-all ${
          navSolid
            ? "bg-white/80 text-[color:var(--text)] shadow-[var(--shadow)] backdrop-blur-xl border border-black/5"
            : "bg-white/40 text-[color:var(--text)] backdrop-blur-md border border-black/5"
        }`}
      >
        <div className="flex items-center gap-3 font-semibold tracking-wide">
          METS
          <span className="hidden text-xs text-[color:var(--muted)] md:inline">
            Silver-Rich Academy
          </span>
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "zh" : "en")}
            className="rounded-full border border-black/5 px-2 py-0.5 text-[10px] font-semibold text-[color:var(--text)] md:hidden"
          >
            {lang === "en" ? "繁中" : "EN"}
          </button>
        </div>
        <div className="hidden items-center gap-6 text-sm md:flex">
          {t.navLinks.map((link) => (
            <a key={link.href} className="link-hover" href={link.href}>
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "zh" : "en")}
            className="rounded-full border border-black/5 px-3 py-1 text-xs font-semibold text-[color:var(--text)]"
          >
            {lang === "en" ? "繁中" : "EN"}
          </button>
        </div>
        <a className="btn btn-primary" href="#pricing">
          <span className="btn-bg" />
          <span className="relative z-10">{t.navCta}</span>
        </a>
      </nav>

      <section
        id="hero"
        ref={heroRef}
        className="relative flex min-h-[100dvh] items-end overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${HERO_IMAGE})`,
            backgroundPosition: "center 5%"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/70 to-transparent" />
        <div className="relative z-10 w-full px-6 pb-24 pt-40 md:px-16 lg:px-24">
          <div className="max-w-2xl">
            <p className="mono js-hero text-[color:var(--muted)]">{t.hero.eyebrow}</p>
            <h1 className="hero-headline text-[color:var(--text)] js-hero">
              {t.hero.headline}
              <span className="block hero-italic text-[color:var(--accent)]">{t.hero.highlight}</span>
            </h1>
            <p className="mt-6 text-lg text-[color:var(--muted)] js-hero">{t.hero.purpose}</p>
            <div className="mt-8 flex flex-wrap gap-4 js-hero">
              <a className="btn btn-primary" href="#protocol">
                <span className="btn-bg" />
                <span className="relative z-10">{t.hero.primaryCta}</span>
              </a>
              <a className="btn btn-secondary" href="#results">
                <span className="btn-bg" />
                <span className="relative z-10">{t.hero.secondaryCta}</span>
              </a>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 js-hero">
              {t.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="rounded-[2rem] border border-black/5 bg-white/80 px-5 py-4 text-[color:var(--text)] backdrop-blur"
                >
                  <div className="text-sm uppercase tracking-[0.2em] text-[color:var(--muted)]">
                    {pillar.label}
                  </div>
                  <div className="mt-2 text-sm text-[color:var(--muted)]">{pillar.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="results" className="section-pad">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono js-fade-up">{t.results.eyebrow}</p>
              <h2 className="text-3xl md:text-4xl js-fade-up">{t.results.title}</h2>
            </div>
            <p className="max-w-xl text-[color:var(--muted)] js-fade-up">
              {t.results.body}
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            <div className="noise-card bg-white/90 p-8 js-fade-up">
              <p className="mono">{features[0].label}</p>
              <h3 className="mt-4 text-xl">{features[0].title}</h3>
              <p className="mt-3 text-sm text-[color:var(--muted)]">{features[0].description}</p>
              <div className="relative mt-8 h-40">
                {diagnosticStack.map((card, idx) => (
                  <div
                    key={`${card.title}-${idx}`}
                    className="absolute inset-0 rounded-[1.5rem] border border-black/5 bg-white px-4 py-3 shadow-md"
                    style={{
                      transform: `translateY(${idx * 12}px) scale(${1 - idx * 0.04})`,
                      zIndex: 3 - idx,
                      opacity: 1 - idx * 0.18
                    }}
                  >
                    <div className="text-sm font-semibold">{card.title}</div>
                    <div className="text-xs text-[color:var(--muted)]">{card.subtitle}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="noise-card bg-white/90 p-8 js-fade-up">
              <div className="flex items-center gap-3">
                <span className="mono">{t.liveFeedLabel}</span>
                <span className="h-2 w-2 rounded-full bg-[color:var(--accent)] glow-dot" />
              </div>
              <h3 className="mt-4 text-xl">{features[1].title}</h3>
              <p className="mt-3 text-sm text-[color:var(--muted)]">{features[1].description}</p>
              <div className="mt-8 rounded-[1.5rem] border border-black/5 bg-white px-4 py-5 font-mono text-sm">
                <span>{typedText}</span>
                <span className="type-cursor" />
              </div>
            </div>

            <div className="noise-card bg-white/90 p-8 js-fade-up">
              <p className="mono">{t.scheduler.label}</p>
              <h3 className="mt-4 text-xl">{features[2].title}</h3>
              <p className="mt-3 text-sm text-[color:var(--muted)]">{features[2].description}</p>
              <div ref={schedulerRef} className="relative mt-8 rounded-[1.5rem] border border-black/5 bg-white p-4">
                <div className="flex items-center justify-between text-xs text-[color:var(--muted)]">
                  <span>{t.scheduler.duration}</span>
                  <span className="rounded-full border border-black/5 px-2 py-1">{t.scheduler.timing}</span>
                </div>
                <div className="scheduler-grid mt-4 grid grid-cols-7 gap-2 text-center text-xs">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
                    <div
                      key={day}
                      data-day
                      className="rounded-full border border-black/5 py-2"
                    >
                      {day}
                    </div>
                  ))}
                </div>
                <button
                  data-save
                  className="mt-4 w-full rounded-full border border-black/5 bg-white py-2 text-xs font-semibold"
                  type="button"
                >
                  {t.scheduler.save}
                </button>
                <div
                  ref={cursorRef}
                  className="absolute left-0 top-0 h-5 w-5 rounded-full border-2 border-[color:var(--accent)] bg-white shadow"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden bg-[#EEF1FF] text-[color:var(--text)] js-parallax-wrap">
        <div
          className="js-parallax absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${MANIFESTO_IMAGE})` }}
        />
        <div className="relative mx-auto max-w-5xl px-6 md:px-12">
          <p className="mono text-[color:var(--muted)] js-fade-up">{t.manifesto.title}</p>
          <div className="mt-8 space-y-6 text-2xl md:text-4xl font-display js-manifesto" ref={manifestoRef}>
            <div>{splitWords(t.manifesto.line1, lang)}</div>
            <div className="text-[color:var(--accent)]">
              {splitWords(t.manifesto.line2, lang)}
            </div>
          </div>
        </div>
      </section>

      <section id="protocol" className="section-pad">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono js-fade-up">{t.protocol.eyebrow}</p>
              <h2 className="text-3xl md:text-4xl js-fade-up">{t.protocol.title}</h2>
            </div>
            <p className="max-w-xl text-[color:var(--muted)] js-fade-up">
              {t.protocol.body}
            </p>
          </div>

          <div className="mt-16 space-y-16">
            {t.protocol.steps.map((step, index) => (
              <div
                key={step.label}
                className="protocol-card js-protocol-card relative flex min-h-[70vh] flex-col gap-8 overflow-hidden p-10 md:flex-row"
                style={{ zIndex: 30 - index }}
              >
                <div className="flex-1">
                  <p className="mono text-[color:var(--muted)]">
                    {step.label}
                  </p>
                  <h3 className="mt-4 text-2xl md:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-[color:var(--muted)]">
                    {step.desc}
                  </p>
                </div>
                <div className="flex-1">
                  {index === 0 && (
                    <svg viewBox="0 0 220 220" className="h-full w-full">
                      <circle cx="110" cy="110" r="80" stroke="var(--accent-2)" strokeWidth="2" fill="none" />
                      <circle className="js-helix" cx="110" cy="110" r="55" stroke="var(--accent)" strokeWidth="4" fill="none" />
                      <circle cx="110" cy="110" r="12" fill="var(--accent)" />
                      <circle cx="60" cy="110" r="6" fill="var(--accent-2)" />
                      <circle cx="160" cy="110" r="6" fill="var(--accent-2)" />
                    </svg>
                  )}
                  {index === 1 && (
                    <svg viewBox="0 0 220 220" className="h-full w-full">
                      <rect x="30" y="50" width="160" height="120" rx="20" fill="var(--cream)" stroke="var(--accent-2)" strokeWidth="2" />
                      <line x1="40" y1="80" x2="180" y2="80" stroke="var(--accent)" strokeWidth="6" className="js-scan" />
                      <line x1="40" y1="110" x2="180" y2="110" stroke="var(--accent-2)" strokeWidth="2" />
                      <line x1="40" y1="140" x2="180" y2="140" stroke="var(--accent-2)" strokeWidth="2" />
                    </svg>
                  )}
                  {index === 2 && (
                    <svg viewBox="0 0 260 140" className="h-full w-full">
                      <path
                        className="js-wave"
                        d="M10 70 L40 70 L55 40 L70 100 L90 50 L110 70 L140 70 L155 40 L175 100 L195 50 L215 70 L250 70"
                        stroke="var(--accent)"
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray="400"
                        strokeDashoffset="400"
                      />
                    </svg>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="silver-rich" className="section-pad bg-[#F6F8FF]">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <div className="grid gap-10 md:grid-cols-[1.3fr,1fr] md:items-center">
            <div>
              <p className="mono js-fade-up">{t.silver.eyebrow}</p>
              <h2 className="mt-4 text-3xl md:text-4xl js-fade-up">
                {t.silver.title}
              </h2>
              <p className="mt-4 text-[color:var(--muted)] js-fade-up">
                {t.silver.body}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {t.silver.riskFactors.map((item, idx) => (
                  <div key={item} className="rounded-[2rem] border border-black/5 bg-white p-4 js-fade-up">
                    <div className="flex items-center gap-3">
                      {idx === 0 && <Activity className="h-5 w-5 text-[color:var(--accent)]" />}
                      {idx === 1 && <Droplets className="h-5 w-5 text-[color:var(--accent)]" />}
                      {idx === 2 && <Gauge className="h-5 w-5 text-[color:var(--accent)]" />}
                      {idx === 3 && <HeartPulse className="h-5 w-5 text-[color:var(--accent)]" />}
                      <span>{item}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="noise-card bg-white/90 p-8 js-fade-up">
              <p className="mono">Silver-Rich Academy</p>
              <h3 className="mt-4 text-2xl">
                {t.silver.highlightTitle}
              </h3>
              <p className="mt-3 text-[color:var(--muted)]">
                {t.silver.highlightBody}
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[color:var(--accent)]">
                {t.silver.highlightLink} <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="section-pad">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mono js-fade-up">{t.pricing.eyebrow}</p>
              <h2 className="text-3xl md:text-4xl js-fade-up">
                {t.pricing.title}
              </h2>
            </div>
            <p className="max-w-xl text-[color:var(--muted)] js-fade-up">
              {t.pricing.body}
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {t.pricing.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`noise-card bg-white/90 p-8 js-fade-up ${
                  tier.highlight ? "scale-[1.02] border-[color:var(--accent)]" : ""
                }`}
              >
                <p className="mono">{tier.name}</p>
                <h3 className="mt-4 text-2xl">{tier.price}</h3>
                <p className="mt-3 text-sm text-[color:var(--muted)]">{tier.desc}</p>
                <ul className="mt-6 space-y-3 text-sm">
                  {tier.details.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[color:var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a className="btn btn-primary mt-8 w-full justify-center" href="#hero">
                  <span className="btn-bg" />
                  <span className="relative z-10">{t.navCta}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="rounded-t-[4rem] bg-[#EDEFFF] text-[color:var(--text)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.5fr,1fr,1fr] md:px-12">
          <div>
            <h3 className="text-2xl font-display">METS — Silver-Rich Academy</h3>
            <p className="mt-3 text-sm text-[color:var(--muted)]">
              {t.footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 glow-dot animate-pulse" />
              <span className="font-mono uppercase tracking-[0.2em] text-[color:var(--muted)]">
                {t.footer.status}
              </span>
            </div>
          </div>
          <div className="space-y-2 text-sm text-[color:var(--muted)]">
            <p className="font-semibold text-[color:var(--text)]">{t.footer.navLabel}</p>
            {t.navLinks.map((link) => (
              <a key={link.href} className="block link-hover" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="space-y-2 text-sm text-[color:var(--muted)]">
            <p className="font-semibold text-[color:var(--text)]">{t.footer.contactLabel}</p>
            <p>Silver-Rich Academy · Hong Kong</p>
            <p>{t.footer.contactLine}</p>
            <p className="text-xs text-[color:var(--muted)]">
              {t.footer.disclaimer}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
