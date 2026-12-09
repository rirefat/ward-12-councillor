'use client';

import { useId, useRef, useState, useTransition, type FormEvent } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { submitContactNote } from '@/app/actions/contact';
import { buttonClasses } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Locale } from '@/i18n/config';
import type { ContactTopicValue, Dictionary } from '@/i18n/types';
import { cn } from '@/lib/cn';
import {
  CONTACT_TOPIC_VALUES,
  createContactSchema,
} from '@/lib/validation/contactSchema';

interface ParticipationAndContactProps {
  locale: Locale;
  participation: Dictionary['participation'];
  contact: Dictionary['contact'];
  a11y: Dictionary['a11y'];
}

type FieldName = 'name' | 'contact' | 'message';
type FieldErrors = Partial<Record<FieldName, string>>;
type TouchedFields = Partial<Record<FieldName, boolean>>;

const INPUT_BASE_CLASS =
  'editorial-input w-full rounded-sm border border-light-outline-variant bg-light-surface px-gutter-md py-2.5 font-body text-base sm:text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change';

export function ParticipationAndContact({
  locale,
  participation,
  contact,
  a11y,
}: ParticipationAndContactProps) {
  const [name, setName] = useState('');
  const [lane, setLane] = useState('');
  const [contactValue, setContactValue] = useState('');
  const [topic, setTopic] = useState<ContactTopicValue>('Community Suggestion');
  const [message, setMessage] = useState('');

  const [touched, setTouched] = useState<TouchedFields>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const contactSectionRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const contactInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const idPrefix = useId();
  const nameId = `${idPrefix}-name`;
  const laneId = `${idPrefix}-lane`;
  const contactId = `${idPrefix}-contact`;
  const topicId = `${idPrefix}-topic`;
  const messageId = `${idPrefix}-message`;
  const nameErrorId = `${idPrefix}-name-error`;
  const contactErrorId = `${idPrefix}-contact-error`;
  const messageErrorId = `${idPrefix}-message-error`;

  const schema = createContactSchema(contact.form.errors);

  function validateSingleField(field: FieldName, nextValues?: {
    name?: string;
    contact?: string;
    message?: string;
  }) {
    const candidate = {
      name: nextValues?.name ?? name,
      lane,
      contact: nextValues?.contact ?? contactValue,
      topic,
      message: nextValues?.message ?? message,
    };

    const result = schema.safeParse(candidate);
    const fieldError = result.success
      ? undefined
      : result.error.flatten().fieldErrors[field]?.[0];

    setErrors((prev) => ({ ...prev, [field]: fieldError }));
    return fieldError;
  }

  function handleFieldBlur(field: FieldName) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateSingleField(field);
    if (fieldError) {
      setLiveAnnouncement(`${a11y.errorPrefix}: ${fieldError}`);
    } else {
      setLiveAnnouncement('');
    }
  }

  function handlePrefillTopic(selectedTopic: ContactTopicValue) {
    setTopic(selectedTopic);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    contactSectionRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
    });

    window.setTimeout(
      () => {
        nameInputRef.current?.focus();
      },
      prefersReduced ? 0 : 350,
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage(null);

    const payload = {
      name,
      lane,
      contact: contactValue,
      topic,
      message,
    };

    const parsed = schema.safeParse(payload);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      const nextErrors: FieldErrors = {
        name: flattened.name?.[0],
        contact: flattened.contact?.[0],
        message: flattened.message?.[0],
      };

      setTouched({ name: true, contact: true, message: true });
      setErrors(nextErrors);

      // Focus the first invalid field so screen readers announce it natively
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.contact) {
        contactInputRef.current?.focus();
      } else if (nextErrors.message) {
        messageInputRef.current?.focus();
      }
      return;
    }

    startTransition(async () => {
      const result = await submitContactNote(locale, payload);
      if (!result.ok) {
        setTouched({ name: true, contact: true, message: true });
        setErrors(result.fieldErrors ?? {});
        return;
      }

      setName('');
      setLane('');
      setContactValue('');
      setMessage('');
      setTouched({});
      setErrors({});
      setLiveAnnouncement('');
      setSuccessMessage(result.message ?? contact.form.successMessage);
    });
  }

  const nameInvalid = Boolean(touched.name && errors.name);
  const contactInvalid = Boolean(touched.contact && errors.contact);
  const messageInvalid = Boolean(touched.message && errors.message);

  const contactItems = [
    {
      icon: MapPin,
      label: contact.details.addressLabel,
      value: contact.details.addressValue,
      tabular: false,
    },
    {
      icon: Clock,
      label: contact.details.hoursLabel,
      value: contact.details.hoursValue,
      tabular: false,
    },
    {
      icon: Mail,
      label: contact.details.emailLabel,
      value: contact.details.emailValue,
      tabular: false,
    },
    {
      icon: Phone,
      label: contact.details.phoneLabel,
      value: contact.details.phoneValue,
      tabular: true,
    },
  ] as const;

  return (
    <>
      {/* 7. Community Participation */}
      <section
        id="participate"
        aria-labelledby="participate-heading"
        className="pt-section-md md:pt-section-lg pb-section-sm"
      >
        <Container>
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container p-gutter-lg sm:p-gutter-xl md:p-section-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div id="participate-heading" className="lg:col-span-7">
                <SectionHeader
                  eyebrow={participation.eyebrow}
                  title={participation.title}
                  subtitle={participation.description}
                  titleSize="headline-lg"
                />
              </div>
              <div className="lg:col-span-5 flex flex-wrap gap-gutter-sm lg:justify-end">
                <button
                  type="button"
                  onClick={() => handlePrefillTopic('Local Issue Report')}
                  className={buttonClasses('secondary', 'w-full sm:w-auto')}
                >
                  {participation.issueButton}
                </button>
                <button
                  type="button"
                  onClick={() => handlePrefillTopic('Community Suggestion')}
                  className={buttonClasses('primary', 'w-full sm:w-auto')}
                >
                  {participation.suggestButton}
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. Contact & Listening Desk */}
      <section
        id="contact"
        ref={contactSectionRef}
        aria-labelledby="contact-heading"
        className="py-section-md md:py-section-lg"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-start">
            {/* Left: Public Contact Info */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div id="contact-heading">
                <SectionHeader
                  eyebrow={contact.eyebrow}
                  title={contact.title}
                />
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {contact.intro}
              </p>

              <dl className="flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-sm">
                {contactItems.map(({ icon: Icon, label, value, tabular }) => (
                  <div key={label} className="flex items-start gap-gutter-md">
                    <Icon
                      className="mt-0.5 h-5 w-5 shrink-0 text-light-primary"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-gutter-xs">
                      <dt className="font-label text-label-md text-light-on-surface">
                        {label}
                      </dt>
                      <dd
                        className={cn(
                          'font-body text-body-sm text-light-on-surface-variant break-words',
                          tabular && 'tabular-nums',
                        )}
                      >
                        {value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right: Validated Listening Desk Form */}
            <div className="lg:col-span-7 rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg md:p-gutter-xl">
              {/* Single polite live region for post-interaction validation announcements */}
              <div aria-live="polite" className="visually-hidden">
                {liveAnnouncement}
              </div>

              <form
                noValidate
                onSubmit={handleSubmit}
                className="flex flex-col gap-gutter-lg"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                  {/* Name Field */}
                  <div className="flex w-full flex-col gap-gutter-xs">
                    <label
                      htmlFor={nameId}
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {contact.form.nameLabel}
                    </label>
                    <input
                      ref={nameInputRef}
                      id={nameId}
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        const next = e.target.value;
                        setName(next);
                        if (touched.name) validateSingleField('name', { name: next });
                      }}
                      onBlur={() => handleFieldBlur('name')}
                      aria-invalid={nameInvalid ? 'true' : 'false'}
                      aria-describedby={nameInvalid ? nameErrorId : undefined}
                      placeholder={contact.form.namePlaceholder}
                      className={cn(
                        INPUT_BASE_CLASS,
                        nameInvalid &&
                          'border-light-error bg-light-error-container/25',
                      )}
                    />
                    {nameInvalid ? (
                      <p
                        id={nameErrorId}
                        className="font-body text-body-sm text-light-error"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  {/* Lane / Block Field */}
                  <div className="flex w-full flex-col gap-gutter-xs">
                    <label
                      htmlFor={laneId}
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {contact.form.laneLabel}
                    </label>
                    <input
                      id={laneId}
                      name="lane"
                      type="text"
                      autoComplete="street-address"
                      value={lane}
                      onChange={(e) => setLane(e.target.value)}
                      placeholder={contact.form.lanePlaceholder}
                      className={INPUT_BASE_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                  {/* Email or Phone Field */}
                  <div className="flex w-full flex-col gap-gutter-xs">
                    <label
                      htmlFor={contactId}
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {contact.form.contactLabel}
                    </label>
                    <div className="relative flex items-center">
                      <Mail
                        className="pointer-events-none absolute left-3 h-4 w-4 text-light-on-surface-variant"
                        aria-hidden="true"
                      />
                      <input
                        ref={contactInputRef}
                        id={contactId}
                        name="contact"
                        type="text"
                        required
                        autoComplete="email"
                        value={contactValue}
                        onChange={(e) => {
                          const next = e.target.value;
                          setContactValue(next);
                          if (touched.contact)
                            validateSingleField('contact', { contact: next });
                        }}
                        onBlur={() => handleFieldBlur('contact')}
                        aria-invalid={contactInvalid ? 'true' : 'false'}
                        aria-describedby={
                          contactInvalid ? contactErrorId : undefined
                        }
                        placeholder={contact.form.contactPlaceholder}
                        className={cn(
                          INPUT_BASE_CLASS,
                          'pl-10',
                          contactInvalid &&
                            'border-light-error bg-light-error-container/25',
                        )}
                      />
                    </div>
                    {contactInvalid ? (
                      <p
                        id={contactErrorId}
                        className="font-body text-body-sm text-light-error"
                      >
                        {errors.contact}
                      </p>
                    ) : null}
                  </div>

                  {/* Topic Select */}
                  <div className="flex w-full flex-col gap-gutter-xs">
                    <label
                      htmlFor={topicId}
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {contact.form.topicLabel}
                    </label>
                    <select
                      id={topicId}
                      name="topic"
                      value={topic}
                      onChange={(e) =>
                        setTopic(e.target.value as ContactTopicValue)
                      }
                      className={INPUT_BASE_CLASS}
                    >
                      {CONTACT_TOPIC_VALUES.map((optionValue) => (
                        <option key={optionValue} value={optionValue}>
                          {contact.form.topics[optionValue]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message Field */}
                <div className="flex w-full flex-col gap-gutter-xs">
                  <label
                    htmlFor={messageId}
                    className="font-label text-label-md text-light-on-surface"
                  >
                    {contact.form.messageLabel}
                  </label>
                  <textarea
                    ref={messageInputRef}
                    id={messageId}
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => {
                      const next = e.target.value;
                      setMessage(next);
                      if (touched.message)
                        validateSingleField('message', { message: next });
                    }}
                    onBlur={() => handleFieldBlur('message')}
                    aria-invalid={messageInvalid ? 'true' : 'false'}
                    aria-describedby={
                      messageInvalid ? messageErrorId : undefined
                    }
                    placeholder={contact.form.messagePlaceholder}
                    className={cn(
                      INPUT_BASE_CLASS,
                      'resize-y',
                      messageInvalid &&
                        'border-light-error bg-light-error-container/25',
                    )}
                  />
                  {messageInvalid ? (
                    <p
                      id={messageErrorId}
                      className="font-body text-body-sm text-light-error"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                  <button
                    type="submit"
                    disabled={isPending}
                    className={buttonClasses('primary', 'w-full sm:w-auto')}
                  >
                    {isPending
                      ? contact.form.submittingButton
                      : contact.form.submitButton}
                  </button>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {contact.form.demoNote}
                  </span>
                </div>

                {/* Accessible Confirmation Banner */}
                {successMessage ? (
                  <div
                    role="status"
                    className="rounded-sm border border-light-primary bg-light-primary-container p-gutter-md text-light-on-primary-container"
                  >
                    <p className="font-body text-body-md">{successMessage}</p>
                  </div>
                ) : null}
              </form>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
