import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Shield } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="relative min-h-screen bg-charcoal">
      {/* Top gradient */}
      <div className="absolute left-0 right-0 top-0 h-96 bg-gradient-to-b from-espresso to-transparent" />
      <div className="absolute left-0 top-1/4 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-terracotta/5 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6 py-32 lg:px-8">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium uppercase tracking-widest text-gold/70 transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="mb-4 flex items-center gap-3">
            <Shield className="h-6 w-6 text-gold" />
            <span className="font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
              Legal
            </span>
          </div>
          <h1 className="mb-4 font-serif text-4xl font-bold text-ivory md:text-5xl">
            Privacy <span className="text-gradient-gold">Policy</span>
          </h1>
          <p className="font-serif text-ivory-muted">Last updated: May 2025</p>
          <div className="mt-6 h-px w-24 bg-gradient-to-r from-gold to-transparent" />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-12 font-serif text-ivory-muted"
        >
          <Section title="1. Introduction">
            <p>
              Welcome to the official website of Iyana ("we," "our," or "us"). We are committed to protecting
              your personal information and your right to privacy. This Privacy Policy explains how we collect, use,
              and safeguard your information when you visit our website at <span className="text-gold">iyanaworld.com</span>.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <p>We may collect the following types of information:</p>
            <ul className="mt-4 list-inside list-disc space-y-2 pl-4">
              <li><strong className="text-ivory">Email address</strong> — when you subscribe to our newsletter or mailing list.</li>
              <li><strong className="text-ivory">Usage data</strong> — pages visited, time spent, browser type, and device information collected automatically via analytics tools.</li>
              <li><strong className="text-ivory">Communication data</strong> — any messages or inquiries you send to us directly.</li>
            </ul>
          </Section>

          <Section title="3. How We Use Your Information">
            <p>We use the information we collect to:</p>
            <ul className="mt-4 list-inside list-disc space-y-2 pl-4">
              <li>Send you updates about new music releases, events, and spiritual content (with your consent).</li>
              <li>Improve and personalise your experience on our website.</li>
              <li>Respond to your enquiries and support requests.</li>
              <li>Monitor and analyse website traffic and usage trends.</li>
            </ul>
          </Section>

          <Section title="4. Sharing Your Information">
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share data
              with trusted service providers (e.g. email platforms, analytics tools) solely to operate this
              website and deliver our services. These providers are contractually obligated to keep your
              information confidential.
            </p>
          </Section>

          <Section title="5. Cookies">
            <p>
              Our website may use cookies and similar tracking technologies to enhance your browsing experience.
              You can control cookie preferences through your browser settings. Disabling cookies may affect some
              features of the site.
            </p>
          </Section>

          <Section title="6. Data Retention">
            <p>
              We retain your personal information only for as long as necessary to fulfil the purposes outlined
              in this policy, or as required by law. Newsletter subscribers may unsubscribe at any time using the
              link included in every email.
            </p>
          </Section>

          <Section title="7. Your Rights">
            <p>Depending on your location, you may have the right to:</p>
            <ul className="mt-4 list-inside list-disc space-y-2 pl-4">
              <li>Access the personal data we hold about you.</li>
              <li>Request correction or deletion of your data.</li>
              <li>Withdraw consent at any time where processing is consent-based.</li>
              <li>Lodge a complaint with a relevant data protection authority.</li>
            </ul>
          </Section>

          <Section title="8. Security">
            <p>
              We implement reasonable technical and organisational measures to protect your information against
              unauthorised access, alteration, disclosure, or destruction. However, no method of transmission
              over the Internet is 100% secure.
            </p>
          </Section>

          <Section title="9. Third-Party Links">
            <p>
              Our website may contain links to external platforms such as TikTok, Instagram, Facebook, YouTube,
              AudioMack, and Linktree. We are not responsible for the privacy practices of those sites and
              encourage you to review their respective privacy policies.
            </p>
          </Section>

          <Section title="10. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with
              a revised "Last updated" date. We encourage you to review this policy periodically.
            </p>
          </Section>

          <Section title="11. Contact Us">
            <p>
              If you have any questions or concerns about this Privacy Policy, please reach out to us through
              our social media channels or via the contact information listed on this website.
            </p>
          </Section>
        </motion.div>

        {/* Footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20 flex items-center gap-6"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent" />
          <span className="font-serif text-xl italic text-gold">Iyana</span>
        </motion.div>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-serif text-xl font-semibold text-ivory">{title}</h2>
      <div className="space-y-3 leading-relaxed">{children}</div>
    </div>
  )
}
