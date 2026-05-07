import { Archive, FileText, FolderOpen, PenTool, Printer, Ruler } from "lucide-react";

const categories = [
  {
    icon: PenTool,
    title: "أدوات الكتابة",
    desc: "أقلام حبر، رصاص، ماركرات وأقلام تحديد لكل احتياجات الكتابة.",
    items: ["أقلام حبر جاف", "أقلام رصاص", "ماركرات ملونة", "أقلام تحديد", "أقلام فلوماستر"],
  },
  {
    icon: FileText,
    title: "الأوراق والدفاتر",
    desc: "دفاتر، كراسات، أوراق طباعة، بلوكات وأجندات منظمة وجاهزة.",
    items: ["دفاتر A4 و A5", "كراسات مدرسية", "أوراق طباعة", "بلوكات ملاحظات", "أجندات سنوية"],
  },
  {
    icon: FolderOpen,
    title: "أدوات التنظيم",
    desc: "ملفات، مجلدات، فواصل، أغلفة ومشابك لترتيب المكتب باحتراف.",
    items: ["ملفات بلاستيكية", "مجلدات كرتون", "فواصل ملفات", "أغلفة حماية", "كليبس ومشابك"],
  },
  {
    icon: Ruler,
    title: "الرسم والهندسة",
    desc: "مساطر، مثلثات، منقلة، برجل وألواح لكل مهندس وطالب.",
    items: ["مساطر متنوعة", "مثلثات هندسية", "منقلة زوايا", "برجل رسم", "لوح رسم"],
  },
  {
    icon: Printer,
    title: "مستلزمات الطباعة",
    desc: "أحبار طابعات، ورق صور وورق فاخر لأعمال طباعة احترافية.",
    items: ["خراطيش حبر", "ورق فوتو", "ورق A3/A4", "شرائط طابعات", "ورق نسخ"],
  },
  {
    icon: Archive,
    title: "مستلزمات مكتبية",
    desc: "دباسة، أقلام لاصقة، شرائط لاصقة وسكاكين قرطاسية.",
    items: ["دباسة وشرائط", "أقلام لاصقة", "شرائط لاصقة", "سكاكين قرطاسية", "ممحاة وبراية"],
  },
];

export default function Products() {
  return (
    <section
      id="products"
      className="relative w-full overflow-hidden py-28"
      style={{ background: "linear-gradient(180deg, #06101a 0%, #0c1e30 100%)" }}
    >
      {/* Decorative blob */}
      <span
        className="blob-gold"
        style={{ width: 500, height: 500, bottom: "-5%", right: "-8%", opacity: 0.4 }}
      />

      <div className="site-container relative">
        <div className="mb-16 text-center">
          <p className="section-eyebrow">تشكيلتنا</p>
          <h2 className="section-title">
            <span className="gold-text">منتجاتنا</span>
          </h2>
          <div className="gold-divider mx-auto mt-6 w-20" />
          <p className="section-copy">
            تشكيلة واسعة من المواد القرطاسية عالية الجودة لتلبية احتياجات الطلاب
            والموظفين والشركات.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <article
                key={cat.title}
                className="panel panel-hover flex flex-col rounded-2xl p-8"
              >
                <span className="icon-box mb-6">
                  <Icon size={20} />
                </span>
                <h3 className="text-lg font-black text-white">{cat.title}</h3>
                <p className="mt-3 text-sm leading-[1.9] text-[#8a9aaa]">{cat.desc}</p>
                <ul className="mt-5 grid gap-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#b8c4ce]">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: "var(--gold-500)" }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <div className="gold-divider" />
                  <p className="mt-4 text-xs font-bold tracking-wide text-[#c9a84c]">
                    ✓ متوفر في المخزون
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
