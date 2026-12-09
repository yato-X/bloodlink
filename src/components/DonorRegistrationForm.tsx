"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { AREAS, BLOOD_TYPES } from "@/lib/blood-compatibility";
import {
  validateDonorInput,
  type DonorField,
  type DonorValidationErrors,
} from "@/lib/donor-validation";

interface RegisteredDonorSummary {
  id: string;
  name: string;
  bloodType: string;
  area: string;
  status: string;
}

export function DonorRegistrationForm() {
  const t = useTranslations("donate");
  const tAreas = useTranslations("areas");

  const [name, setName] = useState("");
  const [bloodType, setBloodType] = useState("");
  const [area, setArea] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<DonorValidationErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedDonor, setSubmittedDonor] =
    useState<RegisteredDonorSummary | null>(null);

  function clearFieldError(field: DonorField) {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const validation = validateDonorInput({
      name,
      bloodType,
      area,
      phone,
      consent,
    });

    if (!validation.ok) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/donors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, bloodType, area, phone, consent }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        if (result.errors && Object.keys(result.errors).length > 0) {
          setErrors(result.errors as DonorValidationErrors);
        } else {
          setServerError(result.message || t("errors.serverError"));
        }
        return;
      }

      setSubmittedDonor(result.donor as RegisteredDonorSummary);
      setName("");
      setBloodType("");
      setArea("");
      setPhone("");
      setConsent(false);
    } catch {
      setServerError(t("errors.serverError"));
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submittedDonor) {
    const areaDisplay = AREAS.includes(
      submittedDonor.area as (typeof AREAS)[number]
    )
      ? tAreas(submittedDonor.area as (typeof AREAS)[number])
      : submittedDonor.area;

    return (
      <div
        role="status"
        className="rounded-3xl border border-cream-border bg-cream-soft p-6 sm:p-10"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-cream-border bg-cream px-3.5 py-1.5 text-xs font-semibold text-brand sm:text-sm">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />
          {t("success.badge")}
        </span>

        <h2 className="mt-4 text-2xl font-bold text-brand sm:text-3xl">
          {t("success.title", { name: submittedDonor.name })}
        </h2>

        <p className="mt-3 text-base leading-relaxed text-brand/85 sm:text-lg">
          {t("success.description")}
        </p>

        <dl className="mt-6 grid gap-3 rounded-2xl border border-cream-border bg-cream p-4 sm:grid-cols-3 sm:gap-4 sm:p-5">
          <div>
            <dt className="text-xs font-semibold tracking-wide text-brand/70">
              {t("success.summaryBloodType")}
            </dt>
            <dd className="mt-1 text-lg font-bold text-brand">
              {submittedDonor.bloodType}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-brand/70">
              {t("success.summaryArea")}
            </dt>
            <dd className="mt-1 text-lg font-bold text-brand">{areaDisplay}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-brand/70">
              {t("success.summaryStatus")}
            </dt>
            <dd className="mt-1 text-base font-semibold text-brand">
              {t("success.statusPending")}
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-sm text-brand/75">
          {t("success.privacyReminder")}
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-2xl bg-brand px-6 py-3.5 text-base font-semibold text-cream transition-colors hover:bg-brand-hover"
          >
            {t("success.backHome")}
          </Link>
          <button
            type="button"
            onClick={() => setSubmittedDonor(null)}
            className="inline-flex cursor-pointer items-center justify-center rounded-2xl border border-cream-border bg-cream px-6 py-3.5 text-base font-semibold text-brand transition-colors hover:bg-cream-border/40"
          >
            {t("success.registerAnother")}
          </button>
        </div>
      </div>
    );
  }

  const hasFieldErrors = Object.values(errors).some(Boolean);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-cream-border bg-cream-soft p-6 sm:p-10"
    >
      <h2 className="text-xl font-bold text-brand sm:text-2xl">
        {t("formTitle")}
      </h2>

      <p className="mt-2 rounded-2xl border border-cream-border bg-cream px-4 py-3 text-sm text-brand/85">
        {t("privacyNote")}
      </p>

      {(hasFieldErrors || serverError) && (
        <div
          role="alert"
          className="mt-5 rounded-2xl border border-urgent/30 bg-cream px-4 py-3 text-sm font-medium text-urgent"
        >
          {serverError ?? t("errors.summary")}
        </div>
      )}

      <div className="mt-6 space-y-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="donor-name"
            className="block text-sm font-semibold text-brand sm:text-base"
          >
            {t("fields.nameLabel")}
          </label>
          <input
            id="donor-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            placeholder={t("fields.namePlaceholder")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "donor-name-error" : undefined}
            className={`mt-2 block w-full rounded-2xl border bg-cream px-4 py-3.5 text-base text-brand placeholder:text-brand/45 focus:outline-none focus:ring-2 focus:ring-brand/30 ${
              errors.name ? "border-urgent" : "border-cream-border"
            }`}
          />
          {errors.name && (
            <p
              id="donor-name-error"
              className="mt-1.5 text-sm font-medium text-urgent"
            >
              {t(`errors.${errors.name}`)}
            </p>
          )}
        </div>

        {/* Blood Type & Area */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="donor-blood-type"
              className="block text-sm font-semibold text-brand sm:text-base"
            >
              {t("fields.bloodTypeLabel")}
            </label>
            <select
              id="donor-blood-type"
              name="bloodType"
              value={bloodType}
              onChange={(e) => {
                setBloodType(e.target.value);
                clearFieldError("bloodType");
              }}
              aria-invalid={Boolean(errors.bloodType)}
              aria-describedby={
                errors.bloodType ? "donor-blood-type-error" : undefined
              }
              className={`mt-2 block w-full rounded-2xl border bg-cream px-4 py-3.5 text-base text-brand focus:outline-none focus:ring-2 focus:ring-brand/30 ${
                errors.bloodType ? "border-urgent" : "border-cream-border"
              }`}
            >
              <option value="">{t("fields.bloodTypePlaceholder")}</option>
              {BLOOD_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.bloodType && (
              <p
                id="donor-blood-type-error"
                className="mt-1.5 text-sm font-medium text-urgent"
              >
                {t(`errors.${errors.bloodType}`)}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="donor-area"
              className="block text-sm font-semibold text-brand sm:text-base"
            >
              {t("fields.areaLabel")}
            </label>
            <select
              id="donor-area"
              name="area"
              value={area}
              onChange={(e) => {
                setArea(e.target.value);
                clearFieldError("area");
              }}
              aria-invalid={Boolean(errors.area)}
              aria-describedby={errors.area ? "donor-area-error" : undefined}
              className={`mt-2 block w-full rounded-2xl border bg-cream px-4 py-3.5 text-base text-brand focus:outline-none focus:ring-2 focus:ring-brand/30 ${
                errors.area ? "border-urgent" : "border-cream-border"
              }`}
            >
              <option value="">{t("fields.areaPlaceholder")}</option>
              {AREAS.map((areaOption) => (
                <option key={areaOption} value={areaOption}>
                  {tAreas(areaOption)}
                </option>
              ))}
            </select>
            {errors.area && (
              <p
                id="donor-area-error"
                className="mt-1.5 text-sm font-medium text-urgent"
              >
                {t(`errors.${errors.area}`)}
              </p>
            )}
          </div>
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="donor-phone"
            className="block text-sm font-semibold text-brand sm:text-base"
          >
            {t("fields.phoneLabel")}
          </label>
          <input
            id="donor-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError("phone");
            }}
            placeholder={t("fields.phonePlaceholder")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={
              errors.phone ? "donor-phone-error" : "donor-phone-hint"
            }
            className={`mt-2 block w-full rounded-2xl border bg-cream px-4 py-3.5 text-base text-brand placeholder:text-brand/45 focus:outline-none focus:ring-2 focus:ring-brand/30 ${
              errors.phone ? "border-urgent" : "border-cream-border"
            }`}
          />
          <p id="donor-phone-hint" className="mt-1.5 text-xs text-brand/70 sm:text-sm">
            {t("fields.phoneHint")}
          </p>
          {errors.phone && (
            <p
              id="donor-phone-error"
              className="mt-1.5 text-sm font-medium text-urgent"
            >
              {t(`errors.${errors.phone}`)}
            </p>
          )}
        </div>

        {/* Consent Checkbox */}
        <div>
          <label
            htmlFor="donor-consent"
            className={`flex cursor-pointer items-start gap-3 rounded-2xl border bg-cream p-4 ${
              errors.consent ? "border-urgent" : "border-cream-border"
            }`}
          >
            <input
              id="donor-consent"
              name="consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                clearFieldError("consent");
              }}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={
                errors.consent ? "donor-consent-error" : undefined
              }
              className="mt-1 h-5 w-5 shrink-0 accent-brand"
            />
            <span className="text-sm leading-relaxed text-brand/90 sm:text-base">
              {t("fields.consentLabel")}
            </span>
          </label>
          {errors.consent && (
            <p
              id="donor-consent-error"
              className="mt-1.5 text-sm font-medium text-urgent"
            >
              {t(`errors.${errors.consent}`)}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-7 inline-flex w-full cursor-pointer items-center justify-center rounded-2xl bg-brand px-6 py-4 text-base font-semibold text-cream transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:text-lg"
      >
        {isSubmitting ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
