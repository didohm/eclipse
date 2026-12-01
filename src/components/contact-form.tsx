"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch, type Control } from "react-hook-form";
import { z } from "zod";
import { Magnetic } from "@/components/motion/magnetic";
import { transitions } from "@/lib/motion";

const schema = z.object({
  firstName: z.string().trim().min(2, "Enter your first name."),
  lastName: z.string().trim().min(2, "Enter your last name."),
  email: z.string().trim().email("Enter a valid email."),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || v.length >= 6, "Enter a valid phone number."),
  message: z.string().trim().min(15, "Tell us a little more (15 characters minimum)."),
});
type Values = z.infer<typeof schema>;

function MessageCount({ control }: { control: Control<Values> }) {
  const message = useWatch({ control, name: "message" });
  return (
    <span className="count tabular-nums" aria-hidden="true">
      {message?.length ?? 0} / 2000
    </span>
  );
}

export function ContactForm() {
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");
  const reduced = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: Values) => {
    setServerError("");
    setSuccess(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        setServerError(result?.error ?? "Your message could not be sent. Please try again.");
        return;
      }
      reset();
      setSuccess(true);
    } catch {
      setServerError("Connection problem — please check your network and try again.");
    }
  };

  return (
    <AnimatePresence mode="wait">
      {success ? (
        <motion.div
          key="success"
          className="form-success-simple"
          role="status"
          aria-live="polite"
          initial={reduced ? false : { opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? undefined : { opacity: 0, y: -10 }}
          transition={transitions.base}
        >
          <CheckCircle2 size={24} aria-hidden="true" />
          <h3>Message sent</h3>
          <p>Thanks for writing — we&rsquo;ll get back to you within 48 hours.</p>
          <button type="button" className="text-link" onClick={() => setSuccess(false)}>
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          className="contact-form-simple"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={transitions.fast}
        >
          <div className="field-row">
            <div className="field">
              <label htmlFor="cf-first">First name *</label>
              <input
                id="cf-first"
                type="text"
                autoComplete="given-name"
                placeholder="Your first name"
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={errors.firstName ? "cf-first-err" : undefined}
                {...register("firstName")}
              />
              {errors.firstName && (
                <small id="cf-first-err" role="alert">
                  {errors.firstName.message}
                </small>
              )}
            </div>
            <div className="field">
              <label htmlFor="cf-last">Last name *</label>
              <input
                id="cf-last"
                type="text"
                autoComplete="family-name"
                placeholder="Your last name"
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={errors.lastName ? "cf-last-err" : undefined}
                {...register("lastName")}
              />
              {errors.lastName && (
                <small id="cf-last-err" role="alert">
                  {errors.lastName.message}
                </small>
              )}
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="cf-email">Email *</label>
              <input
                id="cf-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "cf-email-err" : undefined}
                {...register("email")}
              />
              {errors.email && (
                <small id="cf-email-err" role="alert">
                  {errors.email.message}
                </small>
              )}
            </div>
            <div className="field">
              <label htmlFor="cf-phone">
                Phone <span className="optional">(optional)</span>
              </label>
              <input
                id="cf-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+213 …"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "cf-phone-err" : undefined}
                {...register("phone")}
              />
              {errors.phone && (
                <small id="cf-phone-err" role="alert">
                  {errors.phone.message}
                </small>
              )}
            </div>
          </div>

          <div className="field">
            <div className="field-label-row">
              <label htmlFor="cf-message">Message *</label>
              <MessageCount control={control} />
            </div>
            <textarea
              id="cf-message"
              rows={7}
              maxLength={2000}
              placeholder="Write your message here…"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "cf-message-err" : undefined}
              {...register("message")}
            />
            {errors.message && (
              <small id="cf-message-err" role="alert">
                {errors.message.message}
              </small>
            )}
          </div>

          <div className="form-submit-wrap">
            <Magnetic strength={6}>
              <button
                type="submit"
                className="button button--navy form-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle size={16} className="spin" aria-hidden="true" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </>
                )}
              </button>
            </Magnetic>
          </div>

          {serverError && (
            <p className="form-error" role="alert">
              {serverError}
            </p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
