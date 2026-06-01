import { Building, Scale, FileText, Users } from 'lucide-react';
import SEO from '../components/SEO';

export default function Regulatory() {
  const authorities = [
    {
      name: 'NCLT / NCLAT',
      description: 'Company law proceedings, insolvency matters, and corporate disputes',
      icon: Building,
    },
    {
      name: 'Registrar of Companies',
      description: 'Corporate compliance, filings, and regulatory matters',
      icon: FileText,
    },
    {
      name: 'Labour Authorities',
      description: 'Employment law compliance, disputes, and tribunal proceedings',
      icon: Users,
    },
    {
      name: 'Tax Authorities',
      description: 'GST, income tax, and indirect tax matters',
      icon: Scale,
    },
  ];

  const additionalForums = [
    'Consumer Forums',
    'Municipal Authorities',
    'Revenue Authorities',
    'Regulatory Proceedings',
    'Statutory Authorities',
    'Professional Bodies',
    'Environmental Authorities',
    'Real Estate Regulatory Authority (RERA)',
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Regulatory & Tribunal Practice - Shastri Associates Bangalore"
        description="Expert representation before NCLT, NCLAT, ROC, labour authorities, tax authorities, and regulatory bodies. Specialized tribunal practice in Bangalore."
        keywords="NCLT Lawyers Bangalore, Tribunal Lawyers, Regulatory Practice, Labour Law Bangalore, Tax Lawyers, RERA Lawyers Bangalore"
      />
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.8), rgba(10, 17, 40, 0.8)), url('https://images.unsplash.com/photo-1686676104932-3d7b6bbaef52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtb2Rlcm4lMjBnbGFzcyUyMG9mZmljZSUyMGJ1aWxkaW5nJTIwYXJjaGl0ZWN0dXJlJTIwYnVzaW5lc3MlMjBjb3Jwb3JhdGV8ZW58MXx8fHwxNzgwMzE2NTA2fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl text-white mb-6">
            Regulatory & Tribunal Practice
          </h1>
          <p className="text-xl text-white/80">
            Navigating specialized forums and regulatory authorities
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-6">Regulatory Expertise</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our regulatory practice encompasses proceedings before specialized tribunals,
              statutory authorities, and regulatory bodies. We combine technical expertise with
              strategic advocacy to represent clients across a wide range of regulatory matters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {authorities.map((authority, index) => (
              <div
                key={index}
                className="p-8 border border-gray-200 rounded-lg hover:border-[var(--brass)] transition-colors"
              >
                <div className="w-14 h-14 bg-[var(--navy)] text-[var(--brass)] rounded-lg flex items-center justify-center mb-6">
                  <authority.icon size={28} />
                </div>
                <h3 className="text-xl text-[var(--navy)] mb-4">{authority.name}</h3>
                <p className="text-gray-600 leading-relaxed">{authority.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-4">Additional Forums</h2>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {additionalForums.map((forum, index) => (
              <div
                key={index}
                className="p-4 bg-white border border-gray-200 rounded-lg text-center hover:border-[var(--brass)] transition-colors"
              >
                <span className="text-gray-700">{forum}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl text-[var(--navy)] mb-6">Comprehensive Representation</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our regulatory practice includes advisory, compliance, and advocacy services. We help
              clients understand their regulatory obligations, maintain compliance, and effectively
              represent their interests before specialized tribunals and authorities.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-[var(--navy)] text-white rounded-md hover:bg-[var(--navy-light)] transition-colors"
            >
              Discuss Your Regulatory Matter
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
