import { Building2, FileCheck, Users, Shield, TrendingUp, Briefcase } from 'lucide-react';
import SEO from '../components/SEO';

export default function Corporate() {
  const services = [
    {
      title: 'Business Formation',
      description:
        'Companies, LLPs, partnerships, trusts, Section 8 companies and foreign subsidiaries.',
      icon: Building2,
    },
    {
      title: 'Corporate Advisory',
      description:
        'Governance, compliance, legal audits, secretarial support, restructuring and risk management.',
      icon: FileCheck,
    },
    {
      title: 'M&A and Investments',
      description:
        'Due diligence, acquisitions, joint ventures, investments, founder exits and restructuring.',
      icon: TrendingUp,
    },
    {
      title: 'Commercial Contracts',
      description:
        'Shareholders agreements, JV agreements, employment agreements, technology agreements, vendor contracts, franchise agreements, licensing and distribution agreements.',
      icon: Briefcase,
    },
    {
      title: 'Insolvency & Restructuring',
      description:
        'CIRP, creditor representation, resolution plans, liquidation and distressed asset transactions.',
      icon: Shield,
    },
    {
      title: 'Employment & POSH',
      description:
        'Employment contracts, HR policies, investigations, workplace compliance, POSH implementation, Internal Committees, training and appeals.',
      icon: Users,
    },
  ];

  const additionalPractices = [
    {
      title: 'Intellectual Property',
      description: 'Trademarks, copyrights, licensing and enforcement.',
    },
    {
      title: 'Data Privacy & Cyber Law',
      description: 'Compliance, privacy policies, cybercrime advisory and breach response.',
    },
    {
      title: 'Real Estate',
      description:
        'Title due diligence, JDA, acquisitions, leases, RERA advisory and project structuring.',
    },
    {
      title: 'Taxation',
      description: 'GST, direct tax, indirect tax and tax litigation.',
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Corporate & Business Advisory - Shastri Associates Bangalore"
        description="Corporate law firm in Bangalore. M&A, business formation, corporate advisory, insolvency, employment law, POSH compliance, IP, real estate, and tax services."
        keywords="Corporate Lawyers Bangalore, Business Advisory, M&A Lawyers, Insolvency Lawyers, Employment Law, POSH Compliance, Corporate Law Firm Bangalore"
      />
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.8), rgba(10, 17, 40, 0.8)), url('https://images.unsplash.com/photo-1637393933151-d37306ed606d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBnbGFzcyUyMG9mZmljZSUyMGJ1aWxkaW5nJTIwYXJjaGl0ZWN0dXJlJTIwYnVzaW5lc3MlMjBjb3Jwb3JhdGV8ZW58MXx8fHwxNzgwMzE2NTA2fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl text-white mb-6">
            Corporate & Business Advisory
          </h1>
          <p className="text-xl text-white/80">
            Strategic legal counsel for businesses at every stage
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-6">Corporate Practice</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our corporate practice delivers practical, business-oriented legal solutions informed
              by our litigation experience. We counsel corporations, startups, family businesses,
              and entrepreneurs on transactions, compliance, governance, and strategic matters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 border border-gray-200 rounded-lg hover:border-[var(--brass)] transition-colors"
              >
                <div className="w-14 h-14 bg-[var(--navy)] text-[var(--brass)] rounded-lg flex items-center justify-center mb-6">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl text-[var(--navy)] mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-4">Additional Practice Areas</h2>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {additionalPractices.map((practice, index) => (
              <div
                key={index}
                className="p-6 bg-white border border-gray-200 rounded-lg hover:border-[var(--brass)] transition-colors"
              >
                <h3 className="text-lg text-[var(--navy)] mb-3">{practice.title}</h3>
                <p className="text-gray-600">{practice.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[var(--navy)] text-white p-12 rounded-lg">
              <h2 className="text-3xl mb-6">Litigation-Informed Business Counsel</h2>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                Our corporate advisory practice is strengthened by five decades of litigation
                experience. We understand how agreements perform under stress, how disputes arise,
                and how to structure transactions that withstand challenge. This unique perspective
                enables us to provide preventive counsel that protects your business interests from
                the outset.
              </p>
              <a
                href="/contact"
                className="inline-block px-8 py-4 bg-[var(--brass)] text-white rounded-md hover:bg-[var(--brass-light)] transition-colors"
              >
                Schedule a Consultation
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
