import { Clock, MapPin, Phone } from "lucide-react";

const contactItems = [
  {
    icon: Phone,
    label: "رقم الهاتف",
    value: "07702501154",
    detail: "متاح من 9 صباحاً حتى 6 مساءً",
    dir: "ltr" as const,
    href: "tel:07702501154",
  },
  {
    icon: MapPin,
    label: "العنوان",
    value: "بغداد، الكرادة",
    detail: "محلة 904 - زقاق 7 - طابق 4 - مكتب رقم 6",
  },
  {
    icon: Clock,
    label: "ساعات العمل",
    value: "السبت - الخميس: 9 صباحاً - 6 مساءً",
    detail: "الجمعة عطلة رسمية",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden py-28"
      style={{ background: "linear-gradient(180deg, #0a1929 0%, #06101a 100%)" }}
    >
      <span
        className="blob-gold"
        style={{ width: 460, height: 460, bottom: "-10%", left: "50%", opacity: 0.35 }}
      />

      <div className="site-container relative">
        <div className="mb-16 text-center">
          <p className="section-eyebrow">نحن هنا لك</p>
          <h2 className="section-title">
            <span className="gold-text">تواصل معنا</span>
          </h2>
          <div className="gold-divider mx-auto mt-6 w-20" />
          <p className="section-copy">
            فريقنا جاهز للإجابة على استفساراتك وتلبية احتياجاتك من المواد القرطاسية.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <div className="grid gap-4">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex gap-5">
                  <span className="icon-box">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.65rem] font-black uppercase tracking-widest text-[#5a6a7a]">
                      {item.label}
                    </p>
                    <p
                      className="mt-1.5 text-base font-black text-white"
                      dir={item.dir}
                    >
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm leading-7 text-[#8a9aaa]">{item.detail}</p>
                  </div>
                </div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="panel panel-hover block rounded-2xl p-6"
                >
                  {content}
                </a>
              ) : (
                <article key={item.label} className="panel panel-hover rounded-2xl p-6">
                  {content}
                </article>
              );
            })}
          </div>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/9647702501154"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex w-full items-center justify-center gap-3 rounded-2xl px-6 py-5 text-sm font-black text-white transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #1fad4e 0%, #25d366 60%, #2de87a 100%)",
              boxShadow: "0 8px 28px rgba(37, 211, 102, 0.28)",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
            </svg>
            تواصل عبر واتساب
          </a>
        </div>
      </div>
    </section>
  );
}
