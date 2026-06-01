import { Users, GraduationCap, TrendingUp, Award, Upload } from 'lucide-react';
import SEO from '../components/SEO';

export default function Careers() {
  const opportunities = [
    {
      title: 'Internships',
      description:
        'Gain hands-on experience in litigation and corporate practice. Law students seeking practical exposure to courtroom advocacy and transactional work.',
      icon: GraduationCap,
    },
    {
      title: 'Associates',
      description:
        'Qualified advocates looking to develop their litigation and corporate law practice. Opportunities for court appearances and transaction support.',
      icon: Users,
    },
    {
      title: 'Research Roles',
      description:
        'Legal research professionals supporting litigation strategy, drafting, and corporate advisory work.',
      icon: Award,
    },
  ];

  const culture = [
    {
      title: 'Mentorship',
      description: 'Direct training and guidance from senior partners',
    },
    {
      title: 'Courtroom Exposure',
      description: 'Hands-on litigation experience across courts and tribunals',
    },
    {
      title: 'Professional Development',
      description: 'Continuous learning and skill development opportunities',
    },
    {
      title: 'Diverse Practice',
      description: 'Exposure to both litigation and corporate matters',
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Careers - Join Shastri Associates Law Firm Bangalore"
        description="Join Shastri Associates. Opportunities for law interns, associates, and research professionals. Build your legal career with mentorship and diverse practice exposure in Bangalore."
        keywords="Law Firm Jobs Bangalore, Legal Internships Bangalore, Law Associate Jobs, Legal Careers Bangalore, Law Firm Recruitment"
      />
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.8), rgba(10, 17, 40, 0.8)), url('https://images.unsplash.com/photo-1624555130581-1d9cca783bc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMG1lZXRpbmclMjBjb3Jwb3JhdGUlMjBleGVjdXRpdmVzfGVufDF8fHx8MTc4MDMxNjUwOHww&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl text-white mb-6">Careers</h1>
          <p className="text-xl text-white/80">
            Join a team committed to legal excellence
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-6">Why Shastri Associates</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We offer a unique opportunity to develop your legal career in an environment that
              values both litigation excellence and corporate sophistication. Our team benefits from
              senior partner mentorship, diverse practice exposure, and a commitment to professional
              growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {culture.map((item, index) => (
              <div
                key={index}
                className="p-6 border border-gray-200 rounded-lg hover:border-[var(--brass)] transition-colors"
              >
                <h3 className="text-lg text-[var(--navy)] mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl text-[var(--navy)] mb-4">Opportunities</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {opportunities.map((opportunity, index) => (
              <div
                key={index}
                className="p-8 bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-[var(--navy)] text-[var(--brass)] rounded-lg flex items-center justify-center mb-6">
                  <opportunity.icon size={28} />
                </div>
                <h3 className="text-xl text-[var(--navy)] mb-4">{opportunity.title}</h3>
                <p className="text-gray-600 leading-relaxed">{opportunity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl text-[var(--navy)] mb-6">Apply Now</h2>
            <p className="text-lg text-gray-600 mb-10">
              We're always looking for talented legal professionals to join our team
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Position</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]">
                  <option>Select Position</option>
                  <option>Internship</option>
                  <option>Associate</option>
                  <option>Research Role</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Education & Qualifications</label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                rows={4}
                placeholder="Briefly describe your educational background and qualifications"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Cover Letter</label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                rows={6}
                placeholder="Tell us why you want to join Shastri Associates"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Upload Resume</label>
              <div className="border-2 border-dashed border-gray-300 rounded-md p-8 text-center hover:border-[var(--brass)] transition-colors cursor-pointer">
                <Upload className="mx-auto mb-3 text-gray-400" size={32} />
                <p className="text-gray-600">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX (max 5MB)</p>
              </div>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="px-10 py-4 bg-[var(--navy)] text-white rounded-md hover:bg-[var(--navy-light)] transition-colors"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
