import { Link } from 'react-router';
import { Building2, Users, Scale, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';

export default function Home() {
  const trustIndicators = [
    { label: 'Established', value: '1971' },
    { label: 'Years of Practice', value: '50+' },
    { label: 'Senior Partner-Led Engagement', value: true },
    { label: 'Pan-India Representation', value: true },
  ];

  const whyChooseUs = [
    {
      icon: Scale,
      title: 'Litigation-Driven Prevention',
      description: 'Strategic counsel informed by decades of courtroom experience',
    },
    {
      icon: Building2,
      title: 'Business-Oriented Legal Solutions',
      description: 'Pragmatic advice aligned with your commercial objectives',
    },
    {
      icon: Users,
      title: 'Senior-Level Attention',
      description: 'Direct partner involvement in every engagement',
    },
    {
      icon: Globe,
      title: 'National Reach, Local Insight',
      description: 'Pan-India representation with deep regional knowledge',
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Shastri Associates - Advocates & Legal Consultants | Bangalore"
        description="50+ years of litigation excellence and corporate legal services in Bangalore. Expert advocates in civil, commercial, criminal litigation, corporate advisory, and regulatory practice since 1971."
        keywords="Shastri Associates, Advocates Bangalore, Litigation Lawyers Bangalore, Corporate Law Firm, Legal Consultants Bangalore, Commercial Litigation, Criminal Lawyers, Insolvency, Employment Law, POSH"
      />
      <section
        className="relative h-[85vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.75), rgba(10, 17, 40, 0.75)), url('https://images.unsplash.com/photo-1674981208693-de5a9c4c4f44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBnbGFzcyUyMG9mZmljZSUyMGJ1aWxkaW5nJTIwYXJjaGl0ZWN0dXJlJTIwYnVzaW5lc3MlMjBjb3Jwb3JhdGV8ZW58MXx8fHwxNzgwMzE2NTA2fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-2 mb-6 bg-[var(--brass)]/20 border border-[var(--brass)]/40 rounded-full">
            <span className="text-[var(--brass)] text-sm tracking-wide">
              Litigation Excellence. Corporate Vision.
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight">
            Legal Solutions Built on<br />50+ Years of Litigation Excellence
          </h1>
          <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-3xl mx-auto leading-relaxed">
            Since 1971, Shastri Associates has represented corporations, institutions,
            promoters, entrepreneurs, family businesses and individuals across courts, tribunals,
            regulatory authorities and commercial transactions throughout India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[var(--brass)] text-white rounded-md hover:bg-[var(--brass-light)] transition-colors"
            >
              Schedule Consultation
              <ArrowRight size={20} className="ml-2" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white border border-white/20 rounded-md hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              Speak with a Partner
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--navy)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustIndicators.map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl text-[var(--brass)] mb-2">
                  {typeof item.value === 'boolean' ? (
                    <CheckCircle2 size={40} className="mx-auto" />
                  ) : (
                    item.value
                  )}
                </div>
                <p className="text-sm text-white/70">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-[var(--navy)] mb-4">
              Why Shastri Associates
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Combining litigation expertise with sophisticated business counsel
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="p-6 border border-gray-200 rounded-lg hover:border-[var(--brass)] transition-colors group"
              >
                <div className="w-12 h-12 bg-[var(--navy)] text-[var(--brass)] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[var(--brass)] group-hover:text-white transition-colors">
                  <item.icon size={24} />
                </div>
                <h3 className="text-lg text-[var(--navy)] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl text-[var(--navy)] mb-4">
              Practice Areas
            </h2>
            <p className="text-lg text-gray-600">
              Two equal pillars of comprehensive legal service
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Link
              to="/litigation"
              className="group relative overflow-hidden rounded-lg"
              style={{
                backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.85), rgba(10, 17, 40, 0.85)), url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMG1lZXRpbmclMjBjb3Jwb3JhdGUlMjBleGVjdXRpdmVzfGVufDF8fHx8MTc4MDMxNjUwOHww&ixlib=rb-4.1.0&q=80&w=1080')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="p-10 min-h-[400px] flex flex-col justify-end">
                <h3 className="text-2xl text-white mb-3">
                  Litigation & Dispute Resolution
                </h3>
                <p className="text-white/80 mb-4">
                  Civil, commercial, and criminal litigation across all courts and tribunals
                </p>
                <div className="flex items-center text-[var(--brass)] group-hover:gap-2 transition-all">
                  <span>Explore Practice</span>
                  <ArrowRight size={20} className="ml-2" />
                </div>
              </div>
            </Link>

            <Link
              to="/corporate"
              className="group relative overflow-hidden rounded-lg"
              style={{
                backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.85), rgba(10, 17, 40, 0.85)), url('https://images.unsplash.com/photo-1690944851207-3f288c8fcd0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBnbGFzcyUyMG9mZmljZSUyMGJ1aWxkaW5nJTIwYXJjaGl0ZWN0dXJlJTIwYnVzaW5lc3MlMjBjb3Jwb3JhdGV8ZW58MXx8fHwxNzgwMzE2NTA2fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="p-10 min-h-[400px] flex flex-col justify-end">
                <h3 className="text-2xl text-white mb-3">
                  Corporate & Business Advisory
                </h3>
                <p className="text-white/80 mb-4">
                  Strategic counsel on transactions, compliance, and governance
                </p>
                <div className="flex items-center text-[var(--brass)] group-hover:gap-2 transition-all">
                  <span>Explore Practice</span>
                  <ArrowRight size={20} className="ml-2" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--navy)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">
            Ready to discuss your legal needs?
          </h2>
          <p className="text-lg text-white/70 mb-10">
            Schedule a consultation with our senior partners
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-[var(--brass)] text-white rounded-md hover:bg-[var(--brass-light)] transition-colors"
          >
            Get in Touch
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
