"use client";

import { ArrowLeft, BadgeCheck, MessageCircle } from "lucide-react";

const stats = [
  { value: "10+", label: "سنوات خبرة" },
  { value: "500+", label: "عميل راضٍ" },
  { value: "1000+", label: "منتج متوفر" },
  { value: "24/7", label: "دعم مستمر" },
];

const highlights = ["تجهيز مكتبي متكامل", "توريد للشركات والمؤسسات", "توصيل داخل بغداد"];

export default function Hero() {
  const goTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden py-28 md:py-36"
      style={{
        background:
          "linear-gradient(155deg, #06101a 0%, #0a1929 45%, #152840 100%)",
      }}
    >
      {/* Decorative blobs */}
      <span
        className="blob-gold"
        style={{ width: 560, height: 560, top: -160, right: -120, opacity: 0.7 }}
      />
      <span
        className="blob-gold"
        style={{ width: 380, height: 380, bottom: -80, left: -80, opacity: 0.5 }}
      />

      {/* Subtle grid overlay */}
      <span
        aria-hidden
        className="pointer-events-none"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="site-container relative">
        <div className="mx-auto max-w-5xl text-center">
          {/* Badge */}
          <div className="animate-fade-up mx-auto mb-8 inline-flex items-center gap-2.5 rounded-full border border-[rgba(201,168,76,0.28)] bg-[rgba(201,168,76,0.07)] px-5 py-2.5 text-xs font-bold text-[#e8c97a]">
            <BadgeCheck size={15} className="shrink-0" />
            الرائدون في المواد القرطاسية — بغداد، العراق
          </div>

          {/* Heading */}
          <h1
            className="animate-fade-up mx-auto max-w-4xl font-black leading-[1.12] text-white"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              animationDelay: "0.05s",
            }}
          >
            شركة{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #c9a84c, #e8c97a, #c9a84c)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              أساس الدقة
            </span>
            <span
              className="mt-3 block font-black text-[#dde6ef]"
              style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)" }}
            >
              للتجارة العامة
            </span>
          </h1>

          {/* Sub-copy */}
          <p
            className="animate-fade-up mx-auto mt-7 max-w-2xl text-base leading-[2] text-[#8a9aaa] md:text-lg"
            style={{ animationDelay: "0.1s" }}
          >
            نوفر أجود المواد القرطاسية والمستلزمات المكتبية للأفراد والشركات
            والمؤسسات. جودة تبني الثقة، ودقة تصنع الفارق.
          </p>

          {/* Pills */}
          <div
            className="animate-fade-up mx-auto mt-7 flex max-w-3xl flex-wrap justify-center gap-2.5"
            style={{ animationDelay: "0.15s" }}
          >
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[rgba(201,168,76,0.18)] bg-[rgba(6,16,26,0.5)] px-4 py-1.5 text-xs font-bold text-[#b0bcc8]"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div
            className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animationDelay: "0.2s" }}
          >
            <button
              type="button"
              onClick={() => goTo("#products")}
              className="gold-surface btn-gold w-full rounded-xl sm:w-auto"
            >
              استكشف منتجاتنا
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => goTo("#contact")}
              className="btn-outline w-full rounded-xl sm:w-auto"
            >
              <MessageCircle size={17} />
              تواصل مع فريقنا
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="panel panel-hover animate-fade-up rounded-xl p-6 text-center"
              style={{ animationDelay: `${0.28 + i * 0.06}s` }}
            >
              <p
                className="text-3xl font-black"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-[#7a8a9a]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
