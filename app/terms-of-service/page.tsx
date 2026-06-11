import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-slate-50 py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center text-red-800 font-medium hover:text-red-900 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Terms of Service</h1>
          <p className="text-slate-500 font-light text-lg">Last updated: June 2026</p>
        </div>

        <div className="prose prose-slate prose-red max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-p:text-slate-600 prose-p:font-light prose-p:leading-relaxed prose-li:text-slate-600 prose-li:font-light bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing and using the website of Good Shepherd Sri Lanka ("we," "our," or "us"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services. Good Shepherd Sri Lanka is a Norwegian-registered foundation supporting underprivileged children in Eastern Sri Lanka.
          </p>

          <h2>2. Use of Our Website</h2>
          <p>
            You agree to use this website only for lawful purposes and in a manner that does not infringe upon the rights of, or restrict or inhibit the use and enjoyment of this website by any third party. Prohibited behavior includes harassing or causing distress or inconvenience to any person, transmitting obscene or offensive content, or disrupting the normal flow of dialogue within this website.
          </p>

          <h2>3. Donations</h2>
          <p>
            We are deeply grateful for your financial support. When making a donation via Vipps, direct bank transfer, or other provided methods:
          </p>
          <ul>
            <li>You confirm that you are legally authorized to use the payment method provided.</li>
            <li>All donations are voluntary and, generally, non-refundable. If you believe an error has been made during the donation process, please contact us immediately.</li>
            <li>We ensure that all funds received are managed with strict financial transparency and handled in accordance with Norwegian accounting laws.</li>
          </ul>

          <h2>4. Intellectual Property Rights</h2>
          <p>
            All content on this website, including but not limited to text, graphics, logos, images, audio clips, digital downloads, and software, is the property of Good Shepherd Sri Lanka or its content suppliers and is protected by international copyright laws. You may not reproduce, distribute, or create derivative works from this content without our express written permission.
          </p>

          <h2>5. External Links</h2>
          <p>
            Our website may contain links to external sites that are not operated by us. Please be aware that we have no control over the content and practices of these sites, and we cannot accept responsibility or liability for their respective privacy policies or terms of service.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            The information on this website is provided "as is" without any representations or warranties, express or implied. Good Shepherd Sri Lanka makes no representations or warranties in relation to this website or the information and materials provided on it. We will not be liable to you in relation to the contents of, or use of, or otherwise in connection with, this website for any direct, indirect, special, or consequential loss.
          </p>

          <h2>7. Changes to These Terms</h2>
          <p>
            We reserve the right to modify these Terms of Service at any time. Any changes will be posted on this page with an updated revision date. By continuing to use the website after such changes are published, you agree to be bound by the revised Terms.
          </p>

          <h2>8. Governing Law</h2>
          <p>
            These Terms of Service shall be governed by and construed in accordance with the laws of Norway. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the Norwegian courts, usually with the Oslo District Court as the court of first instance.
          </p>

          <h2>9. Contact Us</h2>
          <p>For any questions or concerns regarding these Terms of Service, please contact us:</p>
          <address className="not-italic bg-slate-50 p-6 rounded-2xl border border-slate-100 mt-6 text-slate-800">
            <strong>Good Shepherd Sri Lanka</strong><br />
            Stålfjæra 20<br />
            0975 Oslo, Norway<br /><br />
            <strong>Email:</strong> <a href="mailto:Collegegoodshepherd@gmail.com" className="text-red-800 hover:underline">Collegegoodshepherd@gmail.com</a><br />
            <strong>Phone:</strong> <a href="tel:+4795139300" className="text-red-800 hover:underline">+47 951 39 300</a> / <a href="tel:+4795881223" className="text-red-800 hover:underline">+47 958 81 223</a>
          </address>
        </div>
      </div>
    </main>
  );
}
