import { useEffect } from 'react';
import { useLocation } from 'react-router';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
}

export default function SEO({ title, description, keywords }: SEOProps) {
  const location = useLocation();

  const defaultTitle = 'Shastri Associates - Advocates & Legal Consultants | Bangalore';
  const defaultDescription =
    'Shastri Associates: 50+ years of litigation excellence and corporate legal services in Bangalore. Expert advocates in civil, commercial, criminal litigation, corporate advisory, and regulatory practice.';
  const defaultKeywords =
    'Shastri Associates, Advocates Bangalore, Legal Consultants Bangalore, Litigation Lawyers, Corporate Law Firm, Commercial Litigation, Civil Litigation, Criminal Lawyers Bangalore, Corporate Advisory, Insolvency Lawyers, Employment Law, POSH Compliance, Real Estate Lawyers, Intellectual Property, Bangalore Law Firm';

  useEffect(() => {
    document.title = title || defaultTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description || defaultDescription);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = description || defaultDescription;
      document.head.appendChild(meta);
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords || defaultKeywords);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = keywords || defaultKeywords;
      document.head.appendChild(meta);
    }

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    const canonicalUrl = `https://shastriassociates.com${location.pathname}`;
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = canonicalUrl;
      document.head.appendChild(link);
    }
  }, [title, description, keywords, location.pathname]);

  return null;
}
