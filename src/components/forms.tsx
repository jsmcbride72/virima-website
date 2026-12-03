import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";

async function postNetlifyForm(form: HTMLFormElement): Promise<void> {
  const data = new FormData(form);
  const body = new URLSearchParams();
  data.forEach((value, key) => {
    body.append(key, String(value));
  });
  const response = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!response.ok) {
    throw new Error(`Form post failed: ${response.status}`);
  }
}

export function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
  options,
  multiline = false,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  options?: readonly { value: string; label: string }[];
  multiline?: boolean;
  defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-ink-950">
        {label}
        {required ? <span className="text-pine"> *</span> : null}
      </label>
      {multiline ? (
        <textarea id={name} name={name} required={required} rows={4} placeholder={placeholder} className="field mt-1.5" />
      ) : options ? (
        <select
          id={name}
          name={name}
          required={required}
          className="field mt-1.5"
          defaultValue={defaultValue ?? ""}
        >
          <option value="">{required ? "Select" : "Optional"}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="field mt-1.5"
        />
      )}
    </div>
  );
}

export function NetlifyForm({
  name,
  submitLabel,
  children,
  renderSuccess,
}: {
  name: string;
  submitLabel: string;
  children: ReactNode;
  renderSuccess: (data: FormData) => ReactNode;
}) {
  const [submitted, setSubmitted] = useState<FormData | null>(null);
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submitted) headingRef.current?.focus();
  }, [submitted]);

  if (submitted) {
    return (
      <div className="card p-6" role="status">
        <p className="kicker">Sent</p>
        <h2 ref={headingRef} tabIndex={-1} className="mt-2 text-2xl font-semibold tracking-tight outline-none">
          Request received
        </h2>
        <div className="mt-3 text-sm leading-relaxed text-ink-500">{renderSuccess(submitted)}</div>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button type="button" className="btn-line" onClick={() => setSubmitted(null)}>
            Submit another
          </button>
          <Link to="/" className="btn-primary">
            Back to the homepage
          </Link>
        </div>
      </div>
    );
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    if (String(data.get("bot-field") ?? "").trim()) {
      setSubmitted(data);
      return;
    }
    setPending(true);
    setError(false);
    try {
      await postNetlifyForm(form);
      setSubmitted(data);
    } catch {
      setError(true);
    } finally {
      setPending(false);
    }
  };

  return (
    <form
      name={name}
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      noValidate={false}
      className="card space-y-4 p-5 sm:p-6"
    >
      <input type="hidden" name="form-name" value={name} />
      <p className="hidden" aria-hidden="true">
        <label>
          Do not fill this out
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      {children}
      {error ? (
        <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-900">
          We couldn’t send that. Check the connection and try again.
        </p>
      ) : null}
      <button type="submit" className="btn-primary w-full" disabled={pending} aria-busy={pending}>
        {pending ? "Sending…" : submitLabel}
      </button>
      <p className="text-sm leading-relaxed text-ink-700">
        Required fields are marked with *. We’ll use this only to reply about Virima.
      </p>
    </form>
  );
}
