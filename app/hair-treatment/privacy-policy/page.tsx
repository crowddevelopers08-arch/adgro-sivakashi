import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Advanced GroHair Sivakasi",
  description:
    "How Advanced GroHair & GloSkin - Sivakasi collects, uses and protects the personal information you share with us.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: [
      "When you fill in our consultation form or contact us, we may collect your name, phone number, email address (optional), your hair concerns, your hair loss stage and whether you are willing to visit our clinic.",
      "We also collect basic technical information automatically, such as the page you came from, your browser and device type, and how you use our website, through cookies and analytics tools.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    list: [
      "To call or message you about your consultation request.",
      "To book, confirm and manage your appointment.",
      "To answer your questions about hair treatments, pricing and EMI options.",
      "To improve our website, services and advertising.",
      "To meet legal and regulatory obligations.",
    ],
  },
  {
    title: "3. Calls, Messages and WhatsApp",
    body: [
      "By submitting the form you agree that Advanced GroHair Sivakasi may contact you by phone, SMS, WhatsApp or email about your enquiry, even if your number is registered on a Do Not Disturb list. You can ask us to stop contacting you at any time.",
    ],
  },
  {
    title: "4. Sharing of Information",
    body: [
      "We do not sell your personal information. We share it only with trusted service providers who help us run our business, and only as needed:",
    ],
    list: [
      "Our customer relationship management (CRM) and lead-handling tools.",
      "Google services, such as Google Sheets, Google Analytics and Google Tag Manager.",
      "Advertising and analytics platforms that help us measure how our campaigns perform.",
      "Authorities, where we are required to do so by law.",
    ],
  },
  {
    title: "5. Cookies and Tracking",
    body: [
      "Our website uses cookies and similar technologies to remember your preferences, understand how visitors use the site and measure advertising results. You can disable cookies in your browser settings, but some parts of the site may not work as intended.",
    ],
  },
  {
    title: "6. Data Security and Retention",
    body: [
      "We use reasonable technical and organisational measures to protect your information from unauthorised access, loss or misuse. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.",
      "We keep your information only for as long as needed to respond to your enquiry, provide our services and meet legal requirements.",
    ],
  },
  {
    title: "7. Your Rights",
    body: [
      "You may ask us to access, correct or delete the personal information we hold about you, or to withdraw your consent to be contacted. To do so, contact us using the details below.",
    ],
  },
  {
    title: "8. Medical Information",
    body: [
      "Information you share about your hair or scalp condition is used only to prepare for your consultation. Content on this website is for general information and is not a substitute for a medical diagnosis. Results vary from person to person.",
    ],
  },
  {
    title: "9. Third-Party Links and Embeds",
    body: [
      "Our website may include content from third parties, such as Instagram videos, Wistia videos and Google Maps. These services have their own privacy policies, and we are not responsible for how they handle your information.",
    ],
  },
  {
    title: "10. Changes to This Policy",
    body: [
      "We may update this policy from time to time. The latest version will always be available on this page, with the date it was last updated.",
    ],
  },
];

const LAST_UPDATED = "26 October 2026"; // change this date whenever the policy is edited


export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-[#fff5f5]">
      {/* Top bar */}
      <header className="border-b border-[#fdd] bg-white">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/hair-treatment" aria-label="Advanced GroHair Sivakasi - Home" className="relative block h-[48px] w-[160px] sm:h-[55px] sm:w-[200px]">
            <Image src="/ambatur-logo.jpg" alt="Advanced GroHair Sivakasi" fill className="object-contain object-left" sizes="200px" priority />
          </Link>
          <Link
            href="/hair-treatment"
            className="rounded-md bg-[#e82625] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#c41e1d]"
          >
            Back to Home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 md:py-14">
        <h1 className="text-3xl font-extrabold leading-tight text-[#202020] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: {LAST_UPDATED}</p>

        <p className="mt-6 text-[15px] leading-[1.85] text-gray-600">
          Advanced GroHair &amp; GloSkin - Sivakasi (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy.
          This policy explains what personal information we collect through this website, how we use it and the
          choices you have. By using this website or submitting our form, you agree to this policy.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-[#fdd] bg-white p-5 shadow-sm sm:p-6"
            >
              <h2 className="mb-3 text-lg font-bold text-[#e82625] sm:text-xl">{section.title}</h2>
              {section.body?.map((paragraph) => (
                <p key={paragraph} className="mb-3 text-[15px] leading-[1.85] text-[#202020] last:mb-0">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="mt-1 list-disc space-y-2 pl-5 text-[15px] leading-[1.75] text-[#202020] marker:text-[#e82625]">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="rounded-2xl border border-[#fdd] bg-white p-5 shadow-sm sm:p-6 md:col-span-2">
            <h2 className="mb-3 text-lg font-bold text-[#e82625] sm:text-xl">11. Contact Us</h2>
            <p className="mb-3 text-[15px] leading-[1.85] text-[#202020]">
              For any questions about this policy or your information, please contact:
            </p>
            <ul className="space-y-2 text-[15px] text-[#202020]">
              <li>
                <span className="font-semibold">Clinic:</span> Advanced GroHair &amp; GloSkin - Sivakasi
              </li>
              <li>
                <span className="font-semibold">Phone:</span>{" "}
                <a href="tel:+919610356789" className="text-[#e82625] hover:underline">
                  +91 96103 56789
                </a>
              </li>
              <li>
                <span className="font-semibold">Email:</span>{" "}
                <a href="mailto:sivakasi@adgrohair.com" className="text-[#e82625] hover:underline">
                  sivakasi@adgrohair.com
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
