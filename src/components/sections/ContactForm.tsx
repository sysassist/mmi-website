"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ContactFormProps {
  whatsappHref: string;
}

interface FormValues {
  name: string;
  company: string;
  phone: string;
  requirement: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  requirement?: string;
}

// Allow Latin & Arabic letters (including combining diacritics), spaces, dots, apostrophes, and hyphens.
const NAME_PATTERN = /^[\p{L}\p{M}\s.'-]+$/u;
// Strip any digits (ASCII 0-9 and Arabic-Indic ٠-٩ / ۰-۹) on input.
const DIGITS_PATTERN = /[0-9\u0660-\u0669\u06F0-\u06F9]/g;
// Allow only digits, leading +, spaces, hyphens, and parentheses in phone input.
const PHONE_ALLOWED_CHARS = /[^+\d\s()-]/g;
const PHONE_FORMAT_PATTERN = /^\+?[\d\s()-]+$/;

function normalizeArabicDigits(value: string): string {
  return value
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

/** Client-validated enquiry form that opens a pre-filled localized WhatsApp message. */
export function ContactForm({ whatsappHref }: ContactFormProps) {
  const t = useTranslations("contact");
  const [values, setValues] = useState<FormValues>({
    name: "",
    company: "",
    phone: "",
    requirement: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(current: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    const trimmedName = current.name.trim();
    const trimmedPhone = normalizeArabicDigits(current.phone).trim();
    const trimmedRequirement = current.requirement.trim();

    if (!trimmedName) {
      nextErrors.name = t("errors.nameRequired");
    } else if (!NAME_PATTERN.test(trimmedName)) {
      nextErrors.name = t("errors.nameInvalid");
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, "");
    if (!trimmedPhone) {
      nextErrors.phone = t("errors.phoneRequired");
    } else if (
      !PHONE_FORMAT_PATTERN.test(trimmedPhone) ||
      digitsOnly.length < 8 ||
      digitsOnly.length > 15
    ) {
      nextErrors.phone = t("errors.phoneInvalid");
    }

    if (!trimmedRequirement) {
      nextErrors.requirement = t("errors.requirementRequired");
    } else if (trimmedRequirement.length < 10) {
      nextErrors.requirement = t("errors.requirementTooShort");
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const message = t("whatsappFormMessage", {
      name: values.name.trim(),
      company: values.company.trim() || t("whatsappNoCompany"),
      phone: values.phone.trim(),
      requirement: values.requirement.trim(),
    });

    const url = `${whatsappHref}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputBase =
    "mt-2 block w-full rounded-[8px] border border-navy/20 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/45 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 text-start">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-navy">
          {t("nameLabel")} <span className="text-gold-dark">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={80}
          value={values.name}
          onChange={(e) => {
            const sanitized = e.target.value.replace(DIGITS_PATTERN, "");
            setValues((prev) => ({ ...prev, name: sanitized }));
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder={t("namePlaceholder")}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={cn(inputBase, errors.name && "border-red-600")}
        />
        {errors.name ? (
          <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-700 rtl:text-sm">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-company" className="block text-sm font-medium text-navy">
          {t("companyLabel")}
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          maxLength={100}
          value={values.company}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, company: e.target.value }))
          }
          placeholder={t("companyPlaceholder")}
          className={inputBase}
        />
      </div>

      <div>
        <label htmlFor="contact-phone" className="block text-sm font-medium text-navy">
          {t("phoneLabel")} <span className="text-gold-dark">*</span>
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          dir="ltr"
          autoComplete="tel"
          maxLength={20}
          value={values.phone}
          onChange={(e) => {
            const normalized = normalizeArabicDigits(e.target.value);
            const sanitized = normalized.replace(PHONE_ALLOWED_CHARS, "");
            setValues((prev) => ({ ...prev, phone: sanitized }));
            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
          }}
          placeholder={t("phonePlaceholder")}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          className={cn(inputBase, "text-start", errors.phone && "border-red-600")}
        />
        {errors.phone ? (
          <p id="contact-phone-error" role="alert" className="mt-1.5 text-xs text-red-700 rtl:text-sm">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-requirement"
          className="block text-sm font-medium text-navy"
        >
          {t("requirementLabel")} <span className="text-gold-dark">*</span>
        </label>
        <textarea
          id="contact-requirement"
          name="requirement"
          rows={4}
          maxLength={1000}
          value={values.requirement}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, requirement: e.target.value }));
            if (errors.requirement) {
              setErrors((prev) => ({ ...prev, requirement: undefined }));
            }
          }}
          placeholder={t("requirementPlaceholder")}
          aria-invalid={Boolean(errors.requirement)}
          aria-describedby={
            errors.requirement ? "contact-requirement-error" : undefined
          }
          className={cn(inputBase, errors.requirement && "border-red-600")}
        />
        {errors.requirement ? (
          <p
            id="contact-requirement-error"
            role="alert"
            className="mt-1.5 text-xs text-red-700 rtl:text-sm"
          >
            {errors.requirement}
          </p>
        ) : null}
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t("submitButton")}</span>
      </Button>
    </form>
  );
}
