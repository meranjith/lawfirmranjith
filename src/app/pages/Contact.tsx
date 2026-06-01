import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import SEO from '../components/SEO';

export default function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Office Address',
      details: ['#12/5-1, \'Sai Samarth\', 8th Main,', 'Chennakrishnappa Street,', 'Palace Guttahalli, Bangalore-560003'],
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['080-23367923', '+91 98864 97257'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['sadanand@shastriassociates.com'],
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Monday - Friday: 9:30 AM - 6:30 PM', 'Saturday: 10:00 AM - 2:00 PM'],
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Contact Us - Shastri Associates | Advocates in Bangalore"
        description="Contact Shastri Associates at Palace Guttahalli, Bangalore. Call 080-23367923 or +91 98864 97257. Email: sadanand@shastriassociates.com. Schedule a consultation today."
        keywords="Contact Shastri Associates, Lawyers Bangalore Contact, Legal Consultation Bangalore, Advocate Contact Bangalore, Palace Guttahalli"
      />
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.8), rgba(10, 17, 40, 0.8)), url('https://images.unsplash.com/photo-1573164574511-73c773193279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMG1lZXRpbmclMjBjb3Jwb3JhdGUlMjBleGVjdXRpdmVzfGVufDF8fHx8MTc4MDMxNjUwOHww&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl text-white mb-6">Contact Us</h1>
          <p className="text-xl text-white/80">
            Get in touch with our team for a consultation
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto mb-16">
            <img
              src={new URL('../imports/WhatsApp_Image_2026-05-29_at_9.42.47_AM.jpeg', import.meta.url).href}
              alt="Shastri Associates Contact Card"
              className="w-full rounded-lg shadow-lg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-14 h-14 bg-[var(--navy)] text-[var(--brass)] rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon size={24} />
                </div>
                <h3 className="text-lg text-[var(--navy)] mb-3">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-600">
                    {detail}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl text-[var(--navy)] mb-4">Send Us a Message</h2>
            <p className="text-lg text-gray-600">
              Fill out the form below and we'll get back to you within 24 hours
            </p>
          </div>

          <form className="bg-white p-8 md:p-12 border border-gray-200 rounded-lg shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">First Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Last Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                  placeholder="john.doe@example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-700 mb-2">Organization</label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                placeholder="Company name (optional)"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-700 mb-2">Subject</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]">
                <option>Select a subject</option>
                <option>Litigation & Dispute Resolution</option>
                <option>Corporate & Business Advisory</option>
                <option>Regulatory & Tribunal Practice</option>
                <option>General Inquiry</option>
                <option>Career Opportunities</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-700 mb-2">Message</label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--brass)]"
                rows={6}
                placeholder="Please describe your legal matter or inquiry..."
              ></textarea>
            </div>

            <div className="mb-6">
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 w-4 h-4 text-[var(--brass)] border-gray-300 rounded focus:ring-[var(--brass)]"
                />
                <span className="text-sm text-gray-600">
                  I agree to the processing of my personal data for the purpose of responding to my
                  inquiry in accordance with the firm's privacy policy.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-8 py-4 bg-[var(--navy)] text-white rounded-md hover:bg-[var(--navy-light)] transition-colors flex items-center justify-center gap-2"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      <section className="py-20 bg-[var(--navy)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-6">Schedule a Consultation</h2>
          <p className="text-lg text-white/80 mb-8">
            For urgent matters or to schedule a consultation with our partners, please call
            us directly or email sadanand@shastriassociates.com
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919886497257"
              className="inline-block px-8 py-4 bg-[var(--brass)] text-white rounded-md hover:bg-[var(--brass-light)] transition-colors"
            >
              Call Now
            </a>
            <a
              href="mailto:sadanand@shastriassociates.com"
              className="inline-block px-8 py-4 bg-white/10 border border-white/20 text-white rounded-md hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
