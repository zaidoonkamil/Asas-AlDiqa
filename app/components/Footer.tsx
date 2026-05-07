"use client";

export default function Footer() {
  const year = new Date().getFullYear();
  const goTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <footer
      className="w-full"
      style={{
        background: "linear-gradient(180deg, #06101a 0%, #03090f 100%)",
        borderTop: "1px solid rgba(201, 168, 76, 0.15)",
      }}
    >
      <div className="site-container py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-3.5">
              <span
                className="gold-surface flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl font-black shadow-[0_0_24px_rgba(201,168,76,0.2)]"
              >
                أ
              </span>
              <div>
                <p className="text-sm font-black text-white">أساس الدقة للتجارة العامة</p>
                <p className="mt-0.5 text-xs text-[#5a6a7a]">محدودة المسؤولية</p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-[2] text-[#6a7a8a]">
              رواد في توفير المواد القرطاسية والمستلزمات المكتبية بجودة عالية في بغداد والعراق.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-5 text-xs font-black uppercase tracking-widest text-[#c9a84c]">
              روابط سريعة
            </h3>
            <nav className="grid gap-2.5">
              {[
                ["الرئيسية", "#home"],
                ["عن الشركة", "#about"],
                ["منتجاتنا", "#products"],
                ["لماذا نحن", "#why-us"],
                ["تواصل معنا", "#contact"],
              ].map(([label, href]) => (
                <button
                  key={href}
                  type="button"
                  onClick={() => goTo(href)}
                  className="group flex items-center gap-2 text-right text-sm text-[#6a7a8a] transition-colors duration-200 hover:text-[#c9a84c]"
                >
                  <span className="h-px w-3 bg-[rgba(201,168,76,0)] transition-all duration-200 group-hover:w-5 group-hover:bg-[#c9a84c]" />
                  {label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="mb-5 text-xs font-black uppercase tracking-widest text-[#c9a84c]">
              معلومات الاتصال
            </h3>
            <div className="grid gap-3 text-sm leading-[2] text-[#6a7a8a]">
              <a
                href="tel:07702501154"
                dir="ltr"
                className="transition-colors duration-200 hover:text-[#c9a84c]"
              >
                07702501154
              </a>
              <p>بغداد، الكرادة — محلة 904</p>
              <p>السبت - الخميس: 9 صباحاً - 6 مساءً</p>
              <a
                href="https://wa.me/9647702501154"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-bold text-[#25d366] transition-opacity duration-200 hover:opacity-80"
              >
                واتساب
              </a>
            </div>
          </div>
        </div>

        <div className="gold-divider mt-12" />
        <div className="mt-6 text-center text-xs text-[#3a4a5a]">
          © {year} شركة أساس الدقة للتجارة العامة م.م. — جميع الحقوق محفوظة
        </div>
      </div>
    </footer>
  );
}
