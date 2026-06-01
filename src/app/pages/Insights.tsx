import { BookOpen, Calendar, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

export default function Insights() {
  const categories = [
    'Corporate Law',
    'Commercial Litigation',
    'Employment Law',
    'POSH',
    'Insolvency',
    'Data Protection',
    'Real Estate',
    'Intellectual Property',
    'High Court Updates',
  ];

  const featuredArticles = [
    {
      title: 'Recent Amendments to the Insolvency and Bankruptcy Code',
      category: 'Insolvency',
      date: 'May 15, 2026',
      excerpt:
        'An analysis of the latest amendments to the IBC and their implications for creditors and resolution professionals.',
    },
    {
      title: 'POSH Compliance: Key Obligations for Employers',
      category: 'POSH',
      date: 'May 10, 2026',
      excerpt:
        'Understanding employer obligations under the Prevention of Sexual Harassment Act and best practices for compliance.',
    },
    {
      title: 'Commercial Court Developments in Karnataka',
      category: 'Commercial Litigation',
      date: 'May 5, 2026',
      excerpt:
        'Recent judgments from Commercial Courts in Bengaluru and their impact on commercial dispute resolution.',
    },
    {
      title: 'Digital Personal Data Protection Act: Implementation Roadmap',
      category: 'Data Protection',
      date: 'April 28, 2026',
      excerpt:
        'Practical guidance for businesses preparing for compliance with India\'s new data protection framework.',
    },
    {
      title: 'Real Estate Transactions: Essential Due Diligence Checklist',
      category: 'Real Estate',
      date: 'April 20, 2026',
      excerpt:
        'Key legal and commercial considerations for property acquisitions and development projects.',
    },
    {
      title: 'Shareholder Disputes: Prevention and Resolution Strategies',
      category: 'Corporate Law',
      date: 'April 15, 2026',
      excerpt:
        'Proactive measures and dispute resolution mechanisms for managing shareholder conflicts.',
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Legal Insights & Updates - Shastri Associates Bangalore"
        description="Expert legal analysis on corporate law, litigation, employment law, POSH, insolvency, data protection, and High Court updates from Bangalore's leading advocates."
        keywords="Legal Insights Bangalore, Law Blog, Corporate Law Updates, Litigation Analysis, POSH Compliance, IBC Updates, Legal News Bangalore"
      />
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.8), rgba(10, 17, 40, 0.8)), url('https://images.unsplash.com/photo-1625019401404-421b2de1b0a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxCZW5nYWx1cnUlMjBCYW5nYWxvcmUlMjBJbmRpYSUyMGNpdHlzY2FwZSUyMHNreWxpbmUlMjBtb2Rlcm58ZW58MXx8fHwxNzgwMzE2NTA3fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl text-white mb-6">Legal Insights</h1>
          <p className="text-xl text-white/80">
            Analysis and perspectives on legal developments
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl text-[var(--navy)] mb-6">Browse by Category</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((category, index) => (
              <button
                key={index}
                className="px-5 py-2 bg-white border border-gray-300 text-gray-700 rounded-full hover:border-[var(--brass)] hover:text-[var(--brass)] transition-colors"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArticles.map((article, index) => (
              <article
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group"
              >
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-[var(--brass)]/10 text-[var(--brass)] text-sm rounded-full">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="text-xl text-[var(--navy)] mb-3 group-hover:text-[var(--brass)] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-500">
                      <Calendar size={16} />
                      <span>{article.date}</span>
                    </div>
                    <button className="flex items-center gap-1 text-[var(--brass)] group-hover:gap-2 transition-all">
                      Read More
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-[var(--navy)] text-[var(--brass)] rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen size={32} />
          </div>
          <h2 className="text-3xl text-[var(--navy)] mb-6">Stay Informed</h2>
          <p className="text-lg text-gray-600 mb-8">
            Subscribe to receive our latest legal insights and updates on important developments in
            Indian law.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
            />
            <button className="px-6 py-3 bg-[var(--navy)] text-white rounded-md hover:bg-[var(--navy-light)] transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
