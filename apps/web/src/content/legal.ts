export interface LegalPage {
  title: string;
  intro: string;
  updated: string;
  /** Set by the Owner after review. Drafts show a notice and stay out of search engines. */
  approved: boolean;
  sections: { title: string; body: string }[];
}

export const privacy: LegalPage = {
  title: 'Privacy',
  intro: 'What this website does with your information.',
  updated: '2026-12-31',
  approved: false,
  sections: [
    { title: 'The quote form', body: 'The form turns your answers into a message on your own device. This website does not store or receive them. They reach us only if you press send in WhatsApp or your email app.' },
    { title: 'After you message us', body: 'We use what you send to reply and to prepare a quote. WhatsApp or your email provider also handles the message under its own privacy policy.' },
    { title: 'Cookies and tracking', body: 'We use no advertising or analytics cookies. If you choose a light or dark theme, your browser remembers that choice on your device.' },
    { title: 'Server records', body: 'Our hosting provider may keep short technical records of visits, such as an IP address and the page requested, to keep the site secure.' },
    { title: 'Your choices', body: 'You can ask what we hold from our conversation, or ask us to delete it, by writing to us through the contact page.' },
  ],
};

export const terms: LegalPage = {
  title: 'Terms',
  intro: 'The rules for using this website.',
  updated: '2026-12-31',
  approved: false,
  sections: [
    { title: 'Information on this site', body: 'We try to keep this site accurate. It describes our services in general and is not a binding offer.' },
    { title: 'Quotes and projects', body: 'Asking for a quote is free and does not commit you to anything. Work starts only after we both agree a written scope and price, and that agreement governs the project.' },
    { title: 'Links to other sites', body: 'Our products and other linked sites have their own terms.' },
    { title: 'Ownership', body: 'The text, design and screenshots here belong to Part-time Coder unless we say otherwise.' },
  ],
};
