// Talent Section
const roles = [
  "Frontend Developer", "Backend Engineer", "Full-Stack Developer",
  "DevOps Engineer", "Data Scientist", "AI/ML Engineer",
  "Mobile Developer", "Cloud Architect",
];

const Talent = () => {
  return (
    <section id="talent" className="py-24 bg-gradient-to-b from-white to-slate-50 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">
          Talent Ecosystem
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-navy mb-5">
          Access World-Class Talent
        </h2>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-14">
          Our pre-vetted pool of technology professionals is ready to join your team —
          whether you need one specialist or an entire engineering department.
        </p>

        {/* Role Tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {roles.map((role) => (
            <span
              key={role}
              className="bg-white border border-gray-200 text-navy text-sm font-medium px-5 py-2.5 rounded-full shadow-sm hover:border-gold hover:text-gold transition-colors cursor-default"
            >
              {role}
            </span>
          ))}
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: "01", title: "Define Requirements", desc: "Share your team needs, culture, and technical stack." },
            { step: "02", title: "We Match & Screen", desc: "Our AI-assisted vetting process finds the best candidates." },
            { step: "03", title: "Hire with Confidence", desc: "Onboard top talent with our full support and guarantee." },
          ].map((item) => (
            <div key={item.step} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-left">
              <span className="text-5xl font-display font-bold text-gray-100">{item.step}</span>
              <h3 className="text-lg font-bold text-navy mt-3 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Talent;
