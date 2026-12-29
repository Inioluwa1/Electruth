"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { FileDropzone } from "@/components/FileDropzone";
import { FormField } from "@/components/FormField";
import { Notice } from "@/components/Notice";
import { fetchCandidates } from "@/lib/candidates";
import {
  getCorrectionTargets,
  hasCorrectionErrors,
  parseInitialCorrectionTarget,
  submitCorrection,
  validateCorrection,
} from "@/lib/corrections";
import { useRouter, useSearchParams } from "@/lib/navigation";
import { CORRECTION_STRINGS } from "@/lib/strings";
import type { Candidate, CorrectionErrors, CorrectionValues } from "@/lib/types";
import styles from "./page.module.css";

export const metadata = {
  title: "Submit a correction",
  description:
    "Help keep ElectTruth NG accurate by submitting a correction with evidence. No account required.",
};

export default function CorrectionsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [values, setValues] = useState<CorrectionValues>({
    email: "",
    target: "",
    details: "",
    evidenceUrl: "",
    evidenceFile: null,
    humanCheck: false,
  });
  const [errors, setErrors] = useState<CorrectionErrors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetchCandidates().then((list) => {
      if (!active) return;
      setCandidates(list);
      const initialTarget = parseInitialCorrectionTarget(searchParams, list);
      if (initialTarget) {
        setValues((prev) =>
          prev.target ? prev : { ...prev, target: initialTarget }
        );
      }
    });
    return () => {
      active = false;
    };
  }, [searchParams]);

  const targetOptions = useMemo(
    () => getCorrectionTargets(candidates),
    [candidates]
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateCorrection(values);
    setErrors(validationErrors);
    if (hasCorrectionErrors(validationErrors)) {
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitCorrection(values);
      router.push(`/corrections/${encodeURIComponent(result.ticketId)}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1 className={styles.title}>{CORRECTION_STRINGS.title}</h1>
        <p className={styles.subtitle}>{CORRECTION_STRINGS.subtitle}</p>
      </header>

      <div className={styles.layout}>
        <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
          <FormField
            id="correction-email"
            label={CORRECTION_STRINGS.emailLabel}
            hint={CORRECTION_STRINGS.emailHelp}
            error={errors.email}
          >
            <input
              id="correction-email"
              type="email"
              autoComplete="email"
              value={values.email}
              placeholder={CORRECTION_STRINGS.emailPlaceholder}
              className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, email: event.target.value }))
              }
            />
          </FormField>

          <FormField
            id="correction-target"
            label={CORRECTION_STRINGS.targetLabel}
            required
            error={errors.target}
          >
            <select
              id="correction-target"
              value={values.target}
              className={`${styles.select} ${errors.target ? styles.inputError : ""}`}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, target: event.target.value }))
              }
            >
              <option value="">{CORRECTION_STRINGS.targetPlaceholder}</option>
              {targetOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="correction-details"
            label={CORRECTION_STRINGS.detailsLabel}
            required
            error={errors.details}
          >
            <textarea
              id="correction-details"
              value={values.details}
              placeholder={CORRECTION_STRINGS.detailsPlaceholder}
              className={`${styles.textarea} ${errors.details ? styles.inputError : ""}`}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, details: event.target.value }))
              }
            />
          </FormField>

          <div className={styles.evidenceBlock}>
            <p className={styles.evidenceHeading}>
              {CORRECTION_STRINGS.evidenceHeading}
            </p>

            <FormField
              id="correction-evidence-url"
              label={CORRECTION_STRINGS.evidenceUrlLabel}
              error={errors.evidenceUrl}
            >
              <input
                id="correction-evidence-url"
                type="url"
                value={values.evidenceUrl}
                placeholder={CORRECTION_STRINGS.evidenceUrlPlaceholder}
                className={`${styles.input} ${errors.evidenceUrl ? styles.inputError : ""}`}
                onChange={(event) =>
                  setValues((prev) => ({
                    ...prev,
                    evidenceUrl: event.target.value,
                  }))
                }
              />
            </FormField>

            <div>
              <FileDropzone
                file={values.evidenceFile}
                hasError={Boolean(errors.evidenceFile || errors.evidence)}
                onFileChange={(file) =>
                  setValues((prev) => ({ ...prev, evidenceFile: file }))
                }
              />
              {errors.evidenceFile ? (
                <p className={styles.errorText} role="alert">
                  {errors.evidenceFile}
                </p>
              ) : null}
            </div>

            {errors.evidence ? (
              <p className={styles.errorText} role="alert">
                {errors.evidence}
              </p>
            ) : null}
          </div>

          <div>
            <div className={styles.checkboxRow}>
              <input
                id="correction-human-check"
                type="checkbox"
                checked={values.humanCheck}
                className={styles.checkbox}
                onChange={(event) =>
                  setValues((prev) => ({
                    ...prev,
                    humanCheck: event.target.checked,
                  }))
                }
              />
              <label
                htmlFor="correction-human-check"
                className={styles.checkboxLabel}
              >
                {CORRECTION_STRINGS.humanCheckLabel}
              </label>
            </div>
            {errors.humanCheck ? (
              <p className={styles.errorText} role="alert">
                {errors.humanCheck}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            disabled={submitting}
          >
            {submitting
              ? CORRECTION_STRINGS.submittingButton
              : CORRECTION_STRINGS.submitButton}
          </Button>
        </form>

        <aside className={styles.sidebar}>
          <Notice tone="info" title="Privacy note">
            {CORRECTION_STRINGS.privacyNote}
          </Notice>

          <section className={styles.sideCard}>
            <h2 className={styles.sideTitle}>
              {CORRECTION_STRINGS.sidebarHeading}
            </h2>
            <ul className={styles.sideList}>
              {CORRECTION_STRINGS.sidebarItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
