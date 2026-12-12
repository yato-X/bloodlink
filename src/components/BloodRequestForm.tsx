"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { AREAS, BLOOD_TYPES } from "@/lib/blood-compatibility";
import { URGENCIES, validateRequestInput, type RequestField, type RequestValidationErrors } from "@/lib/request-validation";

interface MatchingDonor {
  id: string;
  firstName: string;
  bloodType: string;
  area: string;
}

interface RequestSummary {
  id: string;
  bloodType: string;
  hospital: string;
  area: string;
  urgency: string;
}

export function BloodRequestForm() {
  const t = useTranslations("request");
  const tAreas = useTranslations("areas");
  const tUrgencies = useTranslations("urgencies");

  const [bloodType, setBloodType] = useState("");
  const [hospital, setHospital] = useState("");
  const [area, setArea] = useState("");
  const [urgency, setUrgency] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const [errors, setErrors] = useState<RequestValidationErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState<{ request: RequestSummary; donors: MatchingDonor[] } | null>(null);

  function clearFieldError(field: RequestField) {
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

    const validation = validateRequestInput({
      bloodType,
      hospital,
      area,
      urgency,
      contactPhone,
    });

    if (!validation.ok) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bloodType, hospital, area, urgency, contactPhone }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        if (result.errors && Object.keys(result.errors).length > 0) {
          setErrors(result.errors as RequestValidationErrors);
        } else {
          setServerError(result.message || t("errors.serverError"));
        }
        return;
      }

      setResults({ request: result.request, donors: result.donors });
    } catch {
      setServerError(t("errors.serverError"));
    } finally {
      setIsSubmitting(false);
    }
  }

  if (results) {
    const { donors, request } = results;
    const hasDonors = donors.length > 0;

    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="rounded-3xl border border-cream-border bg-cream-soft p-6 sm:p-10 text-center">
          {hasDonors ? (
            <>
              <div className="inline-flex items-center gap-2 rounded-full border border-cream-border bg-cream px-3.5 py-1.5 text-xs font-semibold text-brand sm:text-sm">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-urgent animate-pulse" />
                {t("results.matchingCount", { count: donors.length, area: tAreas(request.area as any) })}
              </div>
              <h2 className="mt-4 text-2xl font-bold text-brand sm:text-3xl">
                {t("results.matchingCount", { count: donors.length, area: tAreas(request.area as any) })}
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {donors.map((donor) => (
                  <div key={donor.id} className="rounded-2xl border border-cream-border bg-cream p-5 text-left transition-all hover:shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-brand">{donor.firstName}</span>
                      <span className="rounded-lg bg-brand px-2.5 py-1 text-sm font-bold text-cream">
                        {donor.bloodType}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-brand/70 font-medium">
                      {tAreas(donor.area as any)}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cream border border-cream-border text-brand/40">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="mt-4 text-2xl font-bold text-brand sm:text-3xl">
                {t("results.noDonorsTitle")}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-brand/85 sm:text-lg max-w-xl mx-auto">
                {t("results.noDonorsDescription", { bloodType: request.bloodType, area: tAreas(request.area as any) })}
              </p>
            </>
          )}

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-2xl bg-brand px-6 py-3.5 text-base font-semibold text-cream transition-colors hover:bg-brand-hover"
            >
              {t("backHome")}
            </Link>
            <button
              type="button"
              onClick={() => setResults(null)}
              className="inline-flex cursor-pointer items-center justify-center rounded-2xl border border-cream-border bg-cream px-6 py-3.5 text-base font-semibold text-brand transition-colors hover:bg-cream-border/40"
            >
              {t("results.requestAnother")}
            </button>
          </div>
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
        {/* Hospital Name */}
        <div>
          <label
            htmlFor="request-hospital"
            className="block text-sm font-semibold text-brand sm:text-base"
          >
            {t("fields.hospitalLabel")}
          </label>
          <input
            id="request-hospital"
            name="hospital"
            type="text"
            value={hospital}
            onChange={(e) => {
              setHospital(e.target.value);
              clearFieldError("hospital");
            }}
            placeholder={t("fields.hospitalPlaceholder")}
            aria-invalid={Boolean(errors.hospital)}
            aria-describedby={errors.hospital ? "request-hospital-error" : undefined}
            className={`mt-2 block w-full rounded-2xl border bg-cream px-4 py-3.5 text-base text-brand placeholder:text-brand/45 focus:outline-none focus:ring-2 focus:ring-brand/30 ${
              errors.hospital ? "border-urgent" : "border-cream-border"
            }`}
          />
          {errors.hospital && (
            <p
              id="request-hospital-error"
              className="mt-1.5 text-sm font-medium text-urgent"
            >
              {t(`errors.${errors.hospital}`)}
            </p>
          )}
        </div>

        {/* Blood Type & Area */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="request-blood-type"
              className="block text-sm font-semibold text-brand sm:text-base"
            >
              {t("fields.bloodTypeLabel")}
            </label>
            <select
              id="request-blood-type"
              name="bloodType"
              value={bloodType}
              onChange={(e) => {
                setBloodType(e.target.value);
                clearFieldError("bloodType");
              }}
              aria-invalid={Boolean(errors.bloodType)}
              aria-describedby={
                errors.bloodType ? "request-blood-type-error" : undefined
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
                id="request-blood-type-error"
                className="mt-1.5 text-sm font-medium text-urgent"
              >
                {t(`errors.${errors.bloodType}`)}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="request-area"
              className="block text-sm font-semibold text-brand sm:text-base"
            >
              {t("fields.areaLabel")}
            </label>
            <select
              id="request-area"
              name="area"
              value={area}
              onChange={(e) => {
                setArea(e.target.value);
                clearFieldError("area");
              }}
              aria-invalid={Boolean(errors.area)}
              aria-describedby={errors.area ? "request-area-error" : undefined}
              className={`mt-2 block w-full rounded-2xl border bg-cream px-4 py-3.5 text-base text-brand focus:outline-none focus:ring-2 focus:ring-brand/30 ${
                errors.area ? "border-urgent" : "border-cream-border"
              }`}
            >
              <option value="">{t("fields.areaPlaceholder")}</option>
              {AREAS.map((areaOption) => (
                <option key={areaOption} value={areaOption}>
                  {tAreas(areaOption as any)}
                </option>
              ))}
            </select>
            {errors.area && (
              <p
                id="request-area-error"
                className="mt-1.5 text-sm font-medium text-urgent"
              >
                {t(`errors.${errors.area}`)}
              </p>
            )}
          </div>
        </div>

        {/* Urgency & Phone */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="request-urgency"
              className="block text-sm font-semibold text-brand sm:text-base"
            >
              {t("fields.urgencyLabel")}
            </label>
            <select
              id="request-urgency"
              name="urgency"
              value={urgency}
              onChange={(e) => {
                setUrgency(e.target.value);
                clearFieldError("urgency");
              }}
              aria-invalid={Boolean(errors.urgency)}
              aria-describedby={
                errors.urgency ? "request-urgency-error" : undefined
              }
              className={`mt-2 block w-full rounded-2xl border bg-cream px-4 py-3.5 text-base text-brand focus:outline-none focus:ring-2 focus:ring-brand/30 ${
                errors.urgency ? "border-urgent" : "border-cream-border"
              }`}
            >
              <option value="">{t("fields.urgencyPlaceholder")}</option>
              {URGENCIES.map((u) => (
                <option key={u} value={u}>
                  {tUrgencies(u as any)}
                </option>
              ))}
            </select>
            {errors.urgency && (
              <p
                id="request-urgency-error"
                className="mt-1.5 text-sm font-medium text-urgent"
              >
                {t(`errors.${errors.urgency}`)}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="request-phone"
              className="block text-sm font-semibold text-brand sm:text-base"
            >
              {t("fields.phoneLabel")}
            </label>
            <input
              id="request-phone"
              name="contactPhone"
              type="tel"
              inputMode="tel"
              value={contactPhone}
              onChange={(e) => {
                setContactPhone(e.target.value);
                clearFieldError("contactPhone");
              }}
              placeholder={t("fields.phonePlaceholder")}
              aria-invalid={Boolean(errors.contactPhone)}
              aria-describedby={
                errors.contactPhone ? "request-phone-error" : "request-phone-hint"
              }
              className={`mt-2 block w-full rounded-2xl border bg-cream px-4 py-3.5 text-base text-brand placeholder:text-brand/45 focus:outline-none focus:ring-2 focus:ring-brand/30 ${
                errors.contactPhone ? "border-urgent" : "border-cream-border"
              }`}
            />
            <p id="request-phone-hint" className="mt-1.5 text-xs text-brand/70 sm:text-sm">
              {t("fields.phoneHint")}
            </p>
            {errors.contactPhone && (
              <p
                id="request-phone-error"
                className="mt-1.5 text-sm font-medium text-urgent"
              >
                {t(`errors.${errors.contactPhone}`)}
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-8 inline-flex w-full cursor-pointer items-center justify-center rounded-2xl bg-urgent px-6 py-4 text-base font-semibold text-cream transition-colors hover:bg-urgent-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:text-lg"
      >
        {isSubmitting ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
