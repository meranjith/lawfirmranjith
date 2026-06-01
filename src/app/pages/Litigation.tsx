import { Scale, FileText, Gavel, Users, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';

export default function Litigation() {
  const practiceAreas = [
    {
      title: 'Civil Litigation',
      description:
        'Commercial disputes, contract enforcement, recovery proceedings, shareholder disputes, partnership disputes, property litigation, title disputes, partition suits, construction disputes, injunctions, consumer disputes, execution proceedings and appeals.',
      icon: FileText,
    },
    {
      title: 'Criminal Litigation',
      description:
        'Anticipatory bail, regular bail, criminal trials, appeals, revisions, FIR challenges, quashing petitions, cybercrime, white-collar crime, fraud investigations, economic offences, cheque dishonour matters and corporate criminal liability.',
      icon: Gavel,
    },
    {
      title: 'Commercial Litigation',
      description:
        'Business disputes, corporate disputes, shareholder conflicts, JV disputes, infrastructure disputes, debt recovery and employment disputes.',
      icon: Scale,
    },
    {
      title: 'Arbitration & ADR',
      description:
        'Arbitration, mediation, conciliation, settlement negotiations, award enforcement, Section 9 and Section 34 proceedings.',
      icon: Users,
    },
  ];

  const courtsAndForums = [
    'High Court of Karnataka',
    'City Civil Court Bengaluru',
    'Commercial Courts Bengaluru',
    'Mayo Hall Courts',
    'Sessions Courts',
    'Magistrate Courts',
    'District Courts across Karnataka',
    'Consumer Commissions',
    'Labour Courts',
    'Industrial Tribunals',
    'Arbitral Tribunals',
    'Statutory Authorities',
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Litigation & Dispute Resolution - Shastri Associates Bangalore"
        description="Expert litigation lawyers in Bangalore. Civil, commercial, criminal litigation, arbitration & ADR. Representing clients in High Court of Karnataka, Commercial Courts, and all tribunals."
        keywords="Litigation Lawyers Bangalore, Civil Litigation, Commercial Litigation, Criminal Lawyers, Arbitration Bangalore, High Court Lawyers, Dispute Resolution Bangalore"
      />
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.8), rgba(10, 17, 40, 0.8)), url('https://images.unsplash.com/photo-1623051786552-e46ef84e6c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxtb2Rlcm4lMjBnbGFzcyUyMG9mZmljZSUyMGJ1aWxkaW5nJTIwYXJjaGl0ZWN0dXJlJTIwYnVzaW5lc3MlMjBjb3Jwb3JhdGV8ZW58MXx8fHwxNzgwMzE2NTA2fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl text-white mb-6">
            Litigation & Dispute Resolution
          </h1>
          <p className="text-xl text-white/80">
            Trusted advocates across civil, commercial, and criminal litigation
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-6">Our Litigation Practice</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              With five decades of courtroom experience, we represent clients across all levels of
              the judiciary and specialized tribunals. Our litigation practice is built on rigorous
              legal analysis, strategic advocacy, and a deep understanding of Indian jurisprudence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {practiceAreas.map((area, index) => (
              <div
                key={index}
                className="p-8 border border-gray-200 rounded-lg hover:border-[var(--brass)] transition-colors"
              >
                <div className="w-14 h-14 bg-[var(--navy)] text-[var(--brass)] rounded-lg flex items-center justify-center mb-6">
                  <area.icon size={28} />
                </div>
                <h3 className="text-xl text-[var(--navy)] mb-4">{area.title}</h3>
                <p className="text-gray-600 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-4">Courts & Forums</h2>
            <p className="text-lg text-gray-600">
              We appear regularly before all courts and tribunals across Karnataka
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courtsAndForums.map((court, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-lg"
              >
                <CheckCircle2 size={20} className="text-[var(--brass)] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{court}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--navy)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl mb-6">Strategic Litigation Counsel</h2>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Our litigation experience informs every aspect of our practice, enabling us to provide
              clients with risk assessments, strategic advice, and preventive counsel grounded in
              real-world courtroom outcomes.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-[var(--brass)] text-white rounded-md hover:bg-[var(--brass-light)] transition-colors"
            >
              Discuss Your Matter
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
