'use client';

import { useState } from 'react';

import { useLanguage } from '@/lib/LanguageContext';
import { whatsappUrl } from '@/lib/pricing';
import { SOCIAL, CV_PDF } from '@/lib/v2';
import { useCopy, Em, Rise, Arrow } from './util';

export default function Contact() {
  const { lang, t } = useLanguage();
  const c = useCopy().contact;
  const [sent, setSent] = useState(false);

  /* No backend: the form writes the email for the visitor's own mail app. */
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(f.get('subject') || ''));
    const body = encodeURIComponent(`${f.get('message') || ''}\n\n— ${f.get('name') || ''} (${f.get('email') || ''})`);
    window.location.href = `mailto:${SOCIAL.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="v2-sec v2-contact" aria-labelledby="v2-contact-title">
      <div className="v2-wrap">
        <p className="v2-sh__rule mono">
          <span className="v2-sh__n" aria-hidden="true">
            07
          </span>
          <span>{c.index}</span>
          <span className="v2-sh__line" aria-hidden="true" />
        </p>
        <h2 className="v2-contact__title" id="v2-contact-title">
          <Em text={c.title} />
        </h2>

        <div className="v2-contact__grid">
          <Rise className="v2-contact__info">
            <p className="v2-contact__intro">{c.intro}</p>
            <p className="v2-contact__avail mono">
              <span className="v2-live" aria-hidden="true" /> {c.availability}
            </p>

            <dl className="v2-contact__dl">
              <div>
                <dt className="mono">{c.email}</dt>
                <dd>
                  <a href={`mailto:${SOCIAL.email}`}>{SOCIAL.email}</a>
                </dd>
              </div>
              <div>
                <dt className="mono">{c.whatsapp}</dt>
                <dd>
                  <a href={whatsappUrl(t('quote.msgHello'))} target="_blank" rel="noopener noreferrer">
                    {SOCIAL.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="mono">{c.phone}</dt>
                <dd>
                  <a href={`tel:${SOCIAL.tel}`}>{SOCIAL.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="mono">{c.elsewhere}</dt>
                <dd className="v2-contact__row">
                  <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn <Arrow dir="up" size={13} />
                  </a>
                  <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer">
                    GitHub <Arrow dir="up" size={13} />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="mono">{c.cv}</dt>
                <dd className="v2-contact__row">
                  <a href={CV_PDF.en} download hrefLang="en">
                    {c.cvEn} <Arrow dir="down" size={13} />
                  </a>
                  <a href={CV_PDF.fr} download hrefLang="fr">
                    {c.cvFr} <Arrow dir="down" size={13} />
                  </a>
                </dd>
              </div>
            </dl>
          </Rise>

          <Rise as="form" className="v2-form" onSubmit={submit} delay={100}>
            <div className="v2-form__row">
              <label className="v2-field">
                <span className="mono">{c.form.name}</span>
                <input type="text" name="name" autoComplete="name" required placeholder={c.form.namePh} />
              </label>
              <label className="v2-field">
                <span className="mono">{c.form.email}</span>
                <input type="email" name="email" autoComplete="email" required placeholder={c.form.emailPh} />
              </label>
            </div>
            <label className="v2-field">
              <span className="mono">{c.form.subject}</span>
              <input type="text" name="subject" required placeholder={c.form.subjectPh} />
            </label>
            <label className="v2-field">
              <span className="mono">{c.form.message}</span>
              <textarea name="message" rows={5} required placeholder={c.form.messagePh} />
            </label>
            <button type="submit" className="v2-btn v2-btn--red">
              {c.form.send} <Arrow />
            </button>
            {sent && (
              <p className="v2-form__ok" role="status">
                {c.form.sent}
              </p>
            )}
          </Rise>
        </div>
      </div>
    </section>
  );
}
