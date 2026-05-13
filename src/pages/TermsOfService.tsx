import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, FileText } from 'lucide-react'

export default function TermsOfService() {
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
            <FileText className="h-6 w-6 text-gold" />
            <span className="font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
              Legal
            </span>
          </div>
          <h1 className="mb-4 font-serif text-4xl font-bold text-ivory md:text-5xl">
            Terms of <span className="text-gradient-gold">Service</span>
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
          <Section title="1. Agreement to Terms">
            <p>
              By accessing and using iyanaworld.com (the "Site"), you agree to be bound by these Terms
              of Service. If you do not agree with any part of these terms, you are prohibited from using or
              accessing this site.
            </p>
          </Section>

          <Section title="2. Intellectual Property Rights">
            <p>
              Unless otherwise indicated, the Site is our proprietary property and all source code, databases,
              functionality, software, website designs, audio, video, text, photographs, and graphics on the Site
              (collectively, the "Content") and the trademarks, service marks, and logos contained therein
              (the "Marks") are owned or controlled by us or licensed to us.
            </p>
            <p className="mt-4">
              The Content and the Marks are provided on the Site "AS IS" for your information and personal
              use only. No part of the Site and no Content or Marks may be copied, reproduced, aggregated,
              republished, uploaded, posted, publicly displayed, encoded, translated, transmitted, distributed,
              sold, licensed, or otherwise exploited for any commercial purpose whatsoever, without our express
              prior written permission.
            </p>
          </Section>

          <Section title="3. User Representations">
            <p>
              By using the Site, you represent and warrant that: (1) all registration information you submit will
              be true, accurate, current, and complete; (2) you will maintain the accuracy of such information;
              (3) you have the legal capacity and you agree to comply with these Terms of Service; (4) you are
              not a minor in the jurisdiction in which you reside; (5) you will not access the Site through automated
              or non-human means; and (6) your use of the Site will not violate any applicable law or regulation.
            </p>
          </Section>

          <Section title="4. Prohibited Activities">
            <p>
              You may not access or use the Site for any purpose other than that for which we make the Site
              available. The Site may not be used in connection with any commercial endeavors except those
              that are specifically endorsed or approved by us.
            </p>
          </Section>

          <Section title="5. Third-Party Websites and Content">
            <p>
              The Site may contain links to other websites ("Third-Party Websites") as well as articles,
              photographs, text, graphics, pictures, designs, music, sound, video, information, applications,
              software, and other content or items belonging to or originating from third parties ("Third-Party Content").
              We do not investigate, monitor, or check Third-Party Websites or Third-Party Content for accuracy,
              appropriateness, or completeness, and we are not responsible for any Third-Party Websites accessed
              through the Site or any Third-Party Content posted on, available through, or installed from the Site.
            </p>
          </Section>

          <Section title="6. Site Management">
            <p>
              We reserve the right, but not the obligation, to: (1) monitor the Site for violations of these Terms
              of Service; (2) take appropriate legal action against anyone who, in our sole discretion, violates
              the law or these Terms of Service; (3) in our sole discretion and without limitation, refuse, restrict
              access to, limit the availability of, or disable (to the extent technologically feasible) any of your
              Contributions or any portion thereof; and (4) otherwise manage the Site in a manner designed to protect
              our rights and property and to facilitate the proper functioning of the Site.
            </p>
          </Section>

          <Section title="7. Modifications and Interruptions">
            <p>
              We reserve the right to change, modify, or remove the contents of the Site at any time or for any
              reason at our sole discretion without notice. However, we have no obligation to update any
              information on our Site. We will not be liable to you or any third party for any modification,
              price change, suspension, or discontinuance of the Site.
            </p>
          </Section>

          <Section title="8. Governing Law">
            <p>
              These Terms shall be governed by and defined following the laws of our operating jurisdiction.
              Iyana and yourself irrevocably consent that the courts of the relevant jurisdiction shall
              have exclusive jurisdiction to resolve any dispute which may arise in connection with these terms.
            </p>
          </Section>

          <Section title="9. Contact Us">
            <p>
              In order to resolve a complaint regarding the Site or to receive further information regarding use
              of the Site, please contact us using the contact details provided on our platforms.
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
