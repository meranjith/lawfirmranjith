import { Code, Building2, Factory, ShoppingBag, Hotel, Heart, GraduationCap, Film, Landmark, Rocket, Users, PiggyBank } from 'lucide-react';
import SEO from '../components/SEO';

export default function Industries() {
  const industries = [
    {
      name: 'Technology',
      description: 'Software, SaaS, IT services, digital platforms, and technology startups',
      icon: Code,
    },
    {
      name: 'Real Estate',
      description: 'Developers, builders, property transactions, and real estate investment',
      icon: Building2,
    },
    {
      name: 'Infrastructure',
      description: 'Construction, engineering, project development, and infrastructure finance',
      icon: Factory,
    },
    {
      name: 'Manufacturing',
      description: 'Industrial manufacturing, production facilities, and supply chain',
      icon: Factory,
    },
    {
      name: 'FMCG',
      description: 'Consumer goods, distribution, retail, and brand protection',
      icon: ShoppingBag,
    },
    {
      name: 'Hospitality',
      description: 'Hotels, resorts, restaurants, and hospitality management',
      icon: Hotel,
    },
    {
      name: 'Healthcare',
      description: 'Hospitals, clinics, pharmaceutical, medical devices, and healthcare services',
      icon: Heart,
    },
    {
      name: 'Education',
      description: 'Educational institutions, EdTech, training, and skill development',
      icon: GraduationCap,
    },
    {
      name: 'Entertainment',
      description: 'Media, film, television, OTT platforms, and entertainment production',
      icon: Film,
    },
    {
      name: 'Government & Public Sector',
      description: 'Public sector undertakings, government contractors, and regulatory compliance',
      icon: Landmark,
    },
    {
      name: 'Startups',
      description: 'Early-stage ventures, growth companies, and entrepreneurial businesses',
      icon: Rocket,
    },
    {
      name: 'Family Businesses',
      description: 'Succession planning, governance, family disputes, and business transitions',
      icon: Users,
    },
    {
      name: 'Financial Services',
      description: 'Banking, NBFCs, fintech, insurance, and financial institutions',
      icon: PiggyBank,
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Industries We Serve - Shastri Associates Bangalore"
        description="Sector-specific legal expertise for technology, real estate, manufacturing, healthcare, education, startups, family businesses, and more in Bangalore."
        keywords="Technology Lawyers Bangalore, Real Estate Lawyers, Startup Lawyers, Healthcare Law, Manufacturing Legal Services, Industry Legal Experts"
      />
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.8), rgba(10, 17, 40, 0.8)), url('https://images.unsplash.com/photo-1708067077797-74f83eaa8231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxCZW5nYWx1cnUlMjBCYW5nYWxvcmUlMjBJbmRpYSUyMGNpdHlzY2FwZSUyMHNreWxpbmUlMjBtb2Rlcm58ZW58MXx8fHwxNzgwMzE2NTA3fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl text-white mb-6">Industries We Serve</h1>
          <p className="text-xl text-white/80">
            Sector-specific legal expertise across diverse industries
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-6">Industry Expertise</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We serve clients across diverse industries, combining deep sector knowledge with our
              litigation and corporate expertise. Our industry-focused approach enables us to
              understand your business context and deliver solutions tailored to your sector's
              unique challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="p-6 border border-gray-200 rounded-lg hover:border-[var(--brass)] hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-[var(--navy)] text-[var(--brass)] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[var(--brass)] group-hover:text-white transition-colors">
                  <industry.icon size={24} />
                </div>
                <h3 className="text-lg text-[var(--navy)] mb-3">{industry.name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl text-[var(--navy)] mb-6">Sector-Specific Solutions</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our industry-focused practice combines technical legal expertise with an understanding
              of the commercial, regulatory, and operational realities of your sector. Whether
              you're navigating sector-specific regulations, managing industry disputes, or
              structuring transactions, we bring relevant experience and practical insights to every
              engagement.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-[var(--navy)] text-white rounded-md hover:bg-[var(--navy-light)] transition-colors"
            >
              Discuss Your Industry Needs
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
