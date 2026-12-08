"use client";

import { CheckCircle2, X } from "lucide-react";
import { useId, useRef, useState, type FormEvent, type Ref } from "react";
import { demoForm } from "@/content/home";
import { btn } from "@/components/ui/styles";

type Field = "name" | "store" | "locations" | "wholesaler" | "phone" | "email" | "interest";
type Values = Record<Field, string>;

const empty: Values = { name: "", store: "", locations: "", wholesaler: "", phone: "", email: "", interest: "" };

function validate(v: Values): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.store.trim()) e.store = "Please enter your store name.";
  if (!v.locations) e.locations = "Please choose how many locations you have.";
  if (v.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a phone number with area code.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.interest) e.interest = "Please choose what you want first.";
  return e;
}

export function DemoModal({ ref, formKey }: { ref: Ref<HTMLDialogElement>; formKey: number }) {
  const titleId = useId();
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-ink/10 bg-white p-0 text-ink shadow-lift"
      onClick={(e) => {
        // Click on the backdrop (the dialog element itself) closes it.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <DemoForm key={formKey} titleId={titleId} />
    </dialog>
  );
}

function DemoForm({ titleId }: { titleId: string }) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const fid = (f: Field) => `${uid}-${f}`;

  const set = (f: Field) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [f]: e.target.value }));
    if (errors[f]) setErrors((er) => ({ ...er, [f]: undefined }));
  };

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const first = Object.keys(errs)[0] as Field | undefined;
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    // TODO: POST to the real endpoint (e.g. a Vercel serverless function or CRM webhook).
    console.log("Demo request", values);
    setDone(true);
  }

  const inputCls = (f: Field) =>
    `mt-1 block w-full rounded-xl border bg-white px-3 py-2.5 text-[15px] text-ink placeholder:text-ink/45 ${
      errors[f] ? "border-red-700" : "border-ink/20"
    }`;

  const fieldProps = (f: Field) => ({
    id: fid(f),
    "data-field": f,
    value: values[f],
    onChange: set(f),
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `${fid(f)}-err` : undefined,
  });

  const err = (f: Field) =>
    errors[f] ? (
      <p id={`${fid(f)}-err`} className="mt-1 text-sm text-red-700">
        {errors[f]}
      </p>
    ) : null;

  return (
    <div className="relative max-h-[90vh] overflow-y-auto p-6 md:p-8">
      <form method="dialog" className="absolute right-3 top-3">
        <button className="rounded-full p-2 text-ink/70 hover:bg-ink/5 hover:text-ink" aria-label="Close">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </form>

      {done ? (
        <div className="py-8 text-center" role="status">
          <CheckCircle2 className="mx-auto h-12 w-12 text-brand" aria-hidden="true" />
          <h2 id={titleId} className="mt-4 font-display text-2xl font-semibold">
            {demoForm.success}
          </h2>
          <form method="dialog" className="mt-6">
            <button className={btn.outline}>Close</button>
          </form>
        </div>
      ) : (
        <>
          <h2 id={titleId} className="pr-8 font-display text-3xl font-semibold tracking-tight">
            {demoForm.title}
          </h2>
          <p className="mt-2 text-ink/75">{demoForm.sub}</p>

          <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={fid("name")} className="text-sm font-medium">Your name</label>
              <input {...fieldProps("name")} autoComplete="name" className={inputCls("name")} />
              {err("name")}
            </div>
            <div>
              <label htmlFor={fid("store")} className="text-sm font-medium">Store name</label>
              <input {...fieldProps("store")} autoComplete="organization" className={inputCls("store")} />
              {err("store")}
            </div>
            <div>
              <label htmlFor={fid("locations")} className="text-sm font-medium">Number of locations</label>
              <select {...fieldProps("locations")} className={inputCls("locations")}>
                <option value="">Select…</option>
                {demoForm.locations.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
              {err("locations")}
            </div>
            <div>
              <label htmlFor={fid("wholesaler")} className="text-sm font-medium">
                Primary wholesaler <span className="font-normal text-ink/70">(optional)</span>
              </label>
              <input {...fieldProps("wholesaler")} className={inputCls("wholesaler")} />
            </div>
            <div>
              <label htmlFor={fid("phone")} className="text-sm font-medium">Phone</label>
              <input {...fieldProps("phone")} type="tel" autoComplete="tel" className={inputCls("phone")} />
              {err("phone")}
            </div>
            <div>
              <label htmlFor={fid("email")} className="text-sm font-medium">Email</label>
              <input {...fieldProps("email")} type="email" autoComplete="email" className={inputCls("email")} />
              {err("email")}
            </div>

            <fieldset
              className="sm:col-span-2"
              aria-describedby={errors.interest ? `${fid("interest")}-err` : undefined}
            >
              <legend className="text-sm font-medium">What do you want first?</legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {demoForm.interests.map((opt, i) => (
                  <label
                    key={opt}
                    className="flex cursor-pointer items-center justify-center rounded-xl border border-ink/20 bg-white px-3 py-2.5 text-[15px] font-medium has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-citrus"
                  >
                    <input
                      type="radio"
                      name="interest"
                      value={opt}
                      checked={values.interest === opt}
                      onChange={set("interest")}
                      data-field={i === 0 ? "interest" : undefined}
                      className="sr-only"
                    />
                    {opt}
                  </label>
                ))}
              </div>
              {err("interest")}
            </fieldset>

            <button type="submit" className={`${btn.primary} ${btn.large} sm:col-span-2`}>
              Request my demo
            </button>
            <p className="text-center text-xs text-ink/65 sm:col-span-2">
              No commitment. We&apos;ll only use your details to set up your demo.
            </p>
          </form>
        </>
      )}
    </div>
  );
}
