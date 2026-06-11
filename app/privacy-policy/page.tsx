import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-slate-50 py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center text-red-800 font-medium hover:text-red-900 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Privacy Policy</h1>
          <p className="text-slate-500 font-light text-lg">Last updated: June 2026</p>
        </div>

        <div className="prose prose-slate prose-red max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-p:text-slate-600 prose-p:font-light prose-p:leading-relaxed prose-li:text-slate-600 prose-li:font-light bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
          <h2>1. Introduction</h2>
          <p>
            Welcome to Good Shepherd Sri Lanka ("we," "our," or "us"). As a Norwegian-registered foundation, we are committed to protecting your privacy and complying with the Norwegian Personal Data Act (Personopplysningsloven) and the General Data Protection Regulation (GDPR). This Privacy Policy explains how we collect, use, and share information about you when you visit our website or interact with our foundation.
          </p>

          <h2>2. Information We Collect</h2>
          <p>We may collect and process the following categories of personal data:</p>
          <ul>
            <li><strong>Contact Information:</strong> Name, email address, phone number, and physical address when you reach out to us or subscribe to updates.</li>
            <li><strong>Donation Information:</strong> Transaction details when you make a donation (e.g., via Vipps or bank transfer). Please note that we do not store full credit card numbers; payment processing is handled securely by our payment partners.</li>
            <li><strong>Technical Data:</strong> IP address, browser type, device type, and usage data collected through cookies and similar technologies to improve our website.</li>
          </ul>

          <h2>3. How We Use Your Information</h2>
          <p>Your personal data is processed for the following purposes:</p>
          <ul>
            <li>To process and record your donations in compliance with Norwegian accounting standards.</li>
            <li>To communicate with you regarding our projects, events, and your support.</li>
            <li>To improve and maintain our website functionality and security.</li>
            <li>To comply with legal obligations, including tax and accounting regulations.</li>
          </ul>

          <h2>4. Legal Basis for Processing</h2>
          <p>Under the GDPR, we process your personal data based on the following legal grounds:</p>
          <ul>
            <li><strong>Consent:</strong> When you have explicitly agreed to receive newsletters or promotional materials.</li>
            <li><strong>Legal Obligation:</strong> To fulfill accounting and tax reporting requirements in Norway.</li>
            <li><strong>Legitimate Interests:</strong> To operate our foundation efficiently, maintain our website securely, and manage our donor relationships.</li>
          </ul>

          <h2>5. Sharing of Personal Data</h2>
          <p>
            We will never sell your personal data to third parties. We may share your data with trusted service providers who assist us in operating our website, processing donations (such as Vipps and our banking partners), or conducting our charitable activities. All third-party providers are bound by strict data processing agreements in compliance with GDPR.
          </p>

          <h2>6. Data Retention</h2>
          <p>
            We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected. Processing related to donations and financial transactions will be kept for five years in accordance with the Norwegian Accounting Act (Bokføringsloven).
          </p>

          <h2>7. Your Rights</h2>
          <p>As a data subject under GDPR, you have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you.</li>
            <li>Request rectification of inaccurate or incomplete data.</li>
            <li>Request the deletion of your personal data (the "right to be forgotten"), subject to our legal retention obligations.</li>
            <li>Restrict or object to our processing of your data.</li>
            <li>Data portability (receive your data in a structured, commonly used format).</li>
            <li>Withdraw your consent at any time, without affecting the lawfulness of processing based on consent before its withdrawal.</li>
          </ul>

          <h2>8. Contact Us</h2>
          <p>If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us at:</p>
          <address className="not-italic bg-slate-50 p-6 rounded-2xl border border-slate-100 mt-6 text-slate-800">
            <strong>Good Shepherd Sri Lanka</strong><br />
            Stålfjæra 20<br />
            0975 Oslo, Norway<br /><br />
            <strong>Email:</strong> <a href="mailto:Collegegoodshepherd@gmail.com" className="text-red-800 hover:underline">Collegegoodshepherd@gmail.com</a><br />
            <strong>Phone:</strong> <a href="tel:+4795139300" className="text-red-800 hover:underline">+47 951 39 300</a> / <a href="tel:+4795881223" className="text-red-800 hover:underline">+47 958 81 223</a>
          </address>

          <p className="mt-8 text-sm text-slate-400">
            You also have the right to lodge a complaint with the Norwegian Data Protection Authority (Datatilsynet) if you believe we are processing your personal data unlawfully.
          </p>
        </div>
      </div>
    </main>
  );
}
