import { CheckCircle, Handshake, PackageCheck, Sparkles, Truck } from "lucide-react";

const values = [
  {
    icon: CheckCircle,
    title: "الجودة أولاً",
    desc: "نلتزم بتوفير منتجات قرطاسية بمعايير عالية من علامات محلية وعالمية موثوقة.",
  },
  {
    icon: Handshake,
    title: "ثقة راسخة",
    desc: "نبني علاقات طويلة الأمد مع عملائنا عبر الوضوح والالتزام بالمواعيد.",
  },
  {
    icon: Truck,
    title: "توصيل سريع",
    desc: "نوصل الطلبات داخل بغداد بعناية كاملة في التغليف والتسليم.",
  },
  {
    icon: PackageCheck,
    title: "حلول مؤسسية",
    desc: "نقدم عقود تجهيز دورية للشركات والمؤسسات الحكومية والخاصة.",
  },
];

const facts = [
  ["التخصص", "المواد القرطاسية والمستلزمات المكتبية"],
  ["الموقع", "بغداد، الكرادة - محلة 904"],
  ["الهاتف", "07702501154"],
];

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden py-28"
      style={{ background: "linear-gradient(180deg, #0a1929 0%, #06101a 100%)" }}
    >
      {/* Decorative blob */}
      <span
        className="blob-gold"
        style={{ width: 480, height: 480, top: "10%", left: "-10%", opacity: 0.45 }}
      />

      <div className="site-container relative">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="section-eyebrow">من نحن</p>
          <h2 className="section-title">
            عن <span className="gold-text">شركتنا</span>
          </h2>
          <div className="gold-divider mx-auto mt-6 w-20" />
          <p className="section-copy">
            شركة أساس الدقة للتجارة العامة محدودة المسؤولية، اسم بنيناه على أساس
            من الالتزام والجودة في قطاع المواد القرطاسية والمستلزمات المكتبية في العراق.
          </p>
        </div>

        {/* Main two-col */}
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Story card */}
          <article className="panel panel-hover rounded-2xl p-8 md:p-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.07)] px-4 py-2 text-xs font-bold text-[#e8c97a]">
              <Sparkles size={14} />
              شراكة موثوقة
            </div>
            <h3 className="text-2xl font-black leading-snug text-white md:text-3xl">
              نبني علاقات شراكة حقيقية
              <span className="gold-text mt-1 block">مبنية على الثقة والدقة</span>
            </h3>
            <div className="mt-7 grid gap-4 text-sm leading-[2] text-[#8a9aaa] md:text-[0.95rem]">
              <p>
                انطلقنا من بغداد بهدف تغيير مفهوم تجارة القرطاسية وتحويلها إلى تجربة
                تجمع بين الجودة والسعر المناسب والخدمة المميزة.
              </p>
              <p>
                نوفر طيفاً واسعاً من المواد القرطاسية التي تخدم الطلاب والموظفين
                والشركات والمؤسسات في بغداد والمحافظات.
              </p>
              <p>
                نعتز بعلاقاتنا المباشرة مع الموردين، مما يمكننا من تقديم أسعار
                تنافسية دون المساومة على الجودة.
              </p>
            </div>
          </article>

          {/* Info card */}
          <aside className="panel panel-hover rounded-2xl p-8 md:p-10">
            <div className="mb-8 flex items-center gap-4">
              <span
                className="gold-surface flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-2xl font-black shadow-[0_0_32px_rgba(201,168,76,0.22)]"
              >
                أ
              </span>
              <div>
                <h3 className="text-xl font-black text-white">أساس الدقة</h3>
                <p className="mt-1 text-sm font-bold text-[#c9a84c]">
                  للتجارة العامة م.م.
                </p>
              </div>
            </div>

            <div className="grid gap-3">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="panel-soft rounded-xl p-4 transition-colors duration-200 hover:border-[rgba(201,168,76,0.22)]"
                >
                  <p className="text-[0.65rem] font-black uppercase tracking-widest text-[#5a6a7a]">
                    {label}
                  </p>
                  <p
                    className="mt-1.5 text-sm font-bold leading-7 text-[#dde6ef]"
                    dir={label === "الهاتف" ? "ltr" : "rtl"}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* Values grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="panel panel-hover rounded-2xl p-7"
              >
                <span className="icon-box mb-5">
                  <Icon size={20} />
                </span>
                <h3 className="text-base font-black text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.9] text-[#8a9aaa]">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
