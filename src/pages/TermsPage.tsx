import React from 'react';

// DRAFT — pending Maalik's approval before push. Grievance contact TBD.
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-editorial text-lg font-bold text-[#1E2320]">{title}</h2>
      <div className="text-sm text-[#5F635D] leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="pb-4 border-b border-[#E5E1D8]">
        <h1 className="font-editorial text-3xl font-bold tracking-tight text-[#1E2320]">Terms of Service</h1>
        <p className="text-sm text-[#5F635D] mt-1">Last updated: 13 December 2026. By using Locora you agree to these terms.</p>
      </div>
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E1D8] shadow-xs space-y-8">
        <Section title="What Locora is">
          <p>Locora is a hyperlocal event discovery and community engagement platform. Organizers publish events; attendees discover and register for them. Locora is the platform, not the organizer of listed events.</p>
        </Section>
        <Section title="Accounts">
          <p>You are responsible for your account and for keeping your password safe. Provide accurate information. We may suspend accounts that abuse the platform, spam, or break the law.</p>
        </Section>
        <Section title="Events and registrations">
          <p>Event details are provided by organizers. Locora does not guarantee that an event will take place as described. For paid events, payments are processed by Razorpay; refunds, if any, follow the organizer's policy and applicable law.</p>
        </Section>
        <Section title="Acceptable use">
          <p>Do not post unlawful, misleading, or harmful content; do not attempt to break, overload, or gain unauthorized access to the platform or other users' accounts.</p>
        </Section>
        <Section title="Liability">
          <p>Locora is provided "as is" without warranties. To the extent permitted by law, Locora is not liable for losses arising from events, organizers, or third-party services.</p>
        </Section>
        <Section title="Privacy and grievances">
          <p>How we handle personal data is explained in our Privacy Policy, in line with India's DPDP Act. For grievances, contact the grievance officer at the email listed in the Privacy Policy.</p>
        </Section>
        <Section title="Changes">
          <p>We may update these terms; continued use after an update means you accept the new terms.</p>
        </Section>
      </div>
    </div>
  );
}
