import { Award, Building2, Users, GraduationCap, Linkedin } from 'lucide-react';
import SEO from '../components/SEO';

export default function About() {
  const timeline = [
    {
      year: '1971',
      title: 'Foundation',
      description: 'Founded by Dr. Ganesh Ganapati Shastri',
    },
    {
      year: '2009',
      title: 'Leadership Transition',
      description: 'Leadership under Advocate Sadanand Shastri',
    },
    {
      year: 'Present',
      title: 'Full-Service Practice',
      description:
        'Full-service litigation, corporate and regulatory law firm serving clients across India',
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="About Us - Shastri Associates | 50+ Years of Legal Excellence"
        description="Founded in 1971 by Dr. Ganesh Ganapati Shastri. Led by Advocate Sadanand Shastri since 2009. Full-service litigation, corporate and regulatory law firm in Bangalore."
        keywords="About Shastri Associates, Advocate Sadanand Shastri, Bangalore Law Firm History, Legal Services Bangalore, Law Firm Legacy"
      />
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.8), rgba(10, 17, 40, 0.8)), url('https://images.unsplash.com/photo-1687158266872-fd2773fa76c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCZW5nYWx1cnUlMjBCYW5nYWxvcmUlMjBJbmRpYSUyMGNpdHlzY2FwZSUyMHNreWxpbmUlMjBtb2Rlcm58ZW58MXx8fHwxNzgwMzE2NTA3fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl text-white mb-6">About Us</h1>
          <p className="text-xl text-white/80">
            Five decades of legal excellence in Bengaluru
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-6">Our Legacy</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Since 1971, Shastri Associates has provided comprehensive legal services to
              corporations, institutions, entrepreneurs, and individuals across India. Our practice
              combines deep litigation expertise with sophisticated corporate counsel, delivering
              strategic solutions that protect our clients' interests and advance their objectives.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-[var(--brass)]/30 hidden lg:block"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1 lg:text-right">
                    <div
                      className={index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12 lg:text-left'}
                    >
                      <div className="inline-block px-4 py-2 bg-[var(--brass)]/10 border border-[var(--brass)]/30 rounded-full mb-3">
                        <span className="text-[var(--brass)]">{item.year}</span>
                      </div>
                      <h3 className="text-xl text-[var(--navy)] mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="relative flex items-center justify-center w-16 h-16 bg-[var(--brass)] rounded-full flex-shrink-0 hidden lg:flex">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-4">Leadership</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="grid md:grid-cols-5 gap-0">
                <div className="md:col-span-2 bg-gray-100 flex items-center justify-center p-8">
                  <img
                    src={new URL('../imports/image-1.png', import.meta.url).href}
                    alt="Advocate Sadanand Shastri"
                    className="w-64 h-64 object-cover rounded-full"
                  />
                </div>
                <div className="md:col-span-3 p-8">
                  <h3 className="text-2xl text-[var(--navy)] mb-2">Adv. Sadanand Shastri</h3>
                  <p className="text-[var(--brass)] mb-4">Managing Partner</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-gray-100 text-sm text-gray-700 rounded-full">
                      B.A.(L)
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-sm text-gray-700 rounded-full">
                      LL.B (Hons)
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-sm text-gray-700 rounded-full">
                      LL.M
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-sm text-gray-700 rounded-full">
                      PGDIPRL
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Experienced litigation and corporate lawyer with expertise in commercial
                    litigation, insolvency, real estate, employment law, dispute resolution and
                    corporate advisory. Leading the firm since 2009, Adv. Shastri brings a unique
                    combination of courtroom advocacy and business counsel to every engagement.
                  </p>
                  <a
                    href="https://www.linkedin.com/in/sadanand-shastri-50975917/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--brass)] hover:text-[var(--brass-light)] transition-colors"
                  >
                    <Linkedin size={20} />
                    <span>View LinkedIn Profile</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-4">Our Approach</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[var(--navy)] text-[var(--brass)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-lg text-[var(--navy)] mb-2">Excellence</h3>
              <p className="text-sm text-gray-600">
                Unwavering commitment to the highest standards of legal practice
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[var(--navy)] text-[var(--brass)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 size={32} />
              </div>
              <h3 className="text-lg text-[var(--navy)] mb-2">Pragmatism</h3>
              <p className="text-sm text-gray-600">
                Business-oriented solutions grounded in commercial reality
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[var(--navy)] text-[var(--brass)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} />
              </div>
              <h3 className="text-lg text-[var(--navy)] mb-2">Partnership</h3>
              <p className="text-sm text-gray-600">
                Direct senior-level engagement on every matter
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[var(--navy)] text-[var(--brass)] rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-lg text-[var(--navy)] mb-2">Knowledge</h3>
              <p className="text-sm text-gray-600">
                Deep subject matter expertise across practice areas
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
