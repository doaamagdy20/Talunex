"use client";

import { useLanguage } from "@/context/LanguageContext";

// بيانات بصرية ثابتة (الأيقونة والتدرج) - النصوص بتيجي من الترجمة بالترتيب نفسه
const visuals = [
  { icon: "</>", color: "from-blue-500 to-indigo-600" },
  { icon: "👥", color: "from-purple-500 to-blue-600" },
  { icon: "✦", color: "from-indigo-500 to-purple-600" },
  { icon: "🌐", color: "from-blue-400 to-cyan-600" },
];

const Services = () => {
  const { t } = useLanguage();

  const services = t.services.items.map((item, i) => ({
    ...item,
    ...visuals[i],
  }));

  return (
    <section id="services" className="py-24 bg-slate-50 px-6 mt-20 mb-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">
            {t.services.heading}
          </h2>
          <p className="text-gray-500 text-lg">{t.services.subheading}</p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ service }) => (
  <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
    {/* Icon */}
    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white text-xl mb-5 group-hover:scale-105 transition-transform`}>
      {service.icon}
    </div>

    {/* Title */}
    <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>

    {/* Description */}
    <p className="text-gray-500 mb-5 leading-relaxed">{service.desc}</p>

    {/* Points */}
    <ul className="space-y-2">
      {service.points.map((point) => (
        <li key={point} className="flex items-center gap-2 text-gray-600 text-sm">
          <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0"></span>
          {point}
        </li>
      ))}
    </ul>
  </div>
);

export default Services;
