import { BadgeCheck, Building2, CircleDollarSign, Headphones, Package, Truck } from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "جودة مضمونة 100%",
    desc: "جميع المنتجات مصدرها موردون موثوقون ومعتمدون مع التزام بالمواصفات.",
  },
  {
    icon: CircleDollarSign,
    title: "أسعار تنافسية",
    desc: "نقدم أفضل الأسعار دون التنازل عن جودة المنتج أو مستوى الخدمة.",
  },
  {
    icon: Truck,
    title: "توصيل سريع لبغداد",
    desc: "خدمة توصيل داخل بغداد بعناية ووقت مناسب لطلبات الأفراد والشركات.",
  },
  {
    icon: Package,
    title: "تغليف احترافي",
    desc: "نغلف الطلبات بعناية لضمان وصول المنتجات سليمة ومنظمة.",
  },
  {
    icon: Building2,
    title: "خدمة الشركات والمؤسسات",
    desc: "عقود تزويد دورية بأسعار خاصة وأولوية في الخدمة.",
  },
  {
    icon: Headphones,
    title: "دعم مستمر",
    desc: "فريقنا جاهز للإجابة على الاستفسارات واستلام الطلبات بكفاءة.",
  },
];

const testimonials = [
  {
    name: "أحمد محمد",
    role: "مدير مدرسة ابتدائية",
    text: "أفضل مورد قرطاسية تعاملنا معه. الجودة عالية والتوصيل سريع والأسعار ممتازة.",
    initials: "أ",
  },
  {
    name: "سارة علي",
    role: "صاحبة مكتبة",
    text: "التزام واضح بالمواصفات والأسعار التنافسية، وأصبحوا شريكنا الأول.",
    initials: "س",
  },
  {
    name: "كريم حسن",
    role: "مدير مشتريات شركة",
    text: "وفروا لنا عقد تزويد سنوي منظم، ومواعيد التسليم دقيقة جداً.",
    initials: "ك",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative w-full overflow-hidden py-28"
      style={{ background: "linear-gradient(180deg, #0c1e30 0%, #0a1929 100%)" }}
    >
      <span
        className="blob-gold"
        style={{ width: 420, height: 420, top: "-5%", left: "40%", opacity: 0.35 }}
      />

      <div className="site-container relative">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="section-eyebrow">ميزتنا التنافسية</p>
          <h2 className="section-title">
            لماذا تختار <span className="gold-text">أساس الدقة؟</span>
          </h2>
          <div className="gold-divider mx-auto mt-6 w-20" />
          <p className="section-copy">
            نحن لا نبيع فقط، بل نبني شراكة حقيقية مبنية على الثقة والجودة والالتزام.
          </p>
        </div>

        {/* Features */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="panel panel-hover rounded-2xl p-8">
                <span className="icon-box mb-6">
                  <Icon size={20} />
                </span>
                <h3 className="text-base font-black text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-[1.9] text-[#8a9aaa]">{feature.desc}</p>
              </article>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <div className="mb-10 text-center">
            <p className="section-eyebrow">آراء عملائنا</p>
            <h3 className="text-2xl font-black text-white md:text-3xl">
              ماذا يقول <span className="gold-text">عملاؤنا</span>
            </h3>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="panel panel-hover rounded-2xl p-8"
              >
                {/* Stars */}
                <div className="mb-5 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-sm text-[#c9a84c]">★</span>
                  ))}
                </div>
                <p className="text-sm leading-[2] text-[#b0bcc8]">
                  &ldquo;{item.text}&rdquo;
                </p>
                <div className="mt-7 flex items-center gap-3.5">
                  <span
                    className="gold-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-black shadow-[0_0_16px_rgba(201,168,76,0.2)]"
                  >
                    {item.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-black text-white">{item.name}</span>
                    <span className="block text-xs text-[#6a7a8a]">{item.role}</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
