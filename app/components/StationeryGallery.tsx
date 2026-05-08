const galleryItems = [
  {
    title: "دفاتر وأقلام مكتبية",
    desc: "اختيارات يومية منظمة للكتابة والتخطيط.",
    src: "https://images.pexels.com/photos/10607180/pexels-photo-10607180.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "مستلزمات دراسة وعمل",
    desc: "دفاتر، أقلام، وحاسبة لبيئة عمل مرتبة.",
    src: "https://images.pexels.com/photos/6192757/pexels-photo-6192757.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "أدوات كتابة وتجهيز",
    desc: "مواد عملية للمدارس والمكاتب والشركات.",
    src: "https://images.pexels.com/photos/7657383/pexels-photo-7657383.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "تنظيم مكتبي أنيق",
    desc: "قرطاسية بتفاصيل بسيطة ومظهر احترافي.",
    src: "https://images.pexels.com/photos/7657377/pexels-photo-7657377.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export default function StationeryGallery() {
  return (
    <section className="relative w-full py-24" style={{ background: "#0d1b2a" }}>
      <div className="site-container">
        <div className="mb-14 text-center">
          <p className="section-eyebrow">معرض القرطاسية</p>
          <h2 className="section-title">
            لمحة من <span className="gold-text">تجهيزاتنا</span>
          </h2>
          <p className="section-copy">
            صور تعكس طبيعة المواد القرطاسية والمستلزمات المكتبية التي نوفرها
            للطلاب والمكاتب والشركات.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {galleryItems.map((item) => (
            <article
              key={item.title}
              className="panel group rounded-2xl p-4 transition-colors hover:border-[rgba(201,168,76,0.32)]"
            >
              <div
                role="img"
                aria-label={item.title}
                className="aspect-[16/9] rounded-xl bg-[#08131f] bg-cover bg-center opacity-90 transition-opacity group-hover:opacity-100"
                style={{ backgroundImage: `url(${item.src})` }}
              />
              <div className="p-4">
                <h3 className="text-lg font-black text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#9ca8b4]">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
