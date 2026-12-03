import { useMemo, useState } from "react";
import { MATURITY_LEVELS, MATURITY_QUESTIONS, ROLES, maturityBand, maturityScore } from "../content";
import { Field, NetlifyForm } from "../components/forms";
import { PageHero } from "../components/Section";
import { Seo } from "../components/Seo";
import { SelectMark } from "../components/affordance";
import { cx } from "../lib/cx";

export function Maturity() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const score = useMemo(() => maturityScore(answers), [answers]);
  const answered = MATURITY_QUESTIONS.filter((question) => answers[question.id]).length;
  const band = maturityBand(score);

  return (
    <>
      <Seo
        title="CMDB maturity quick-check | Virima"
        description="A six-question teaser for Virima’s CMDB maturity assessment: 27 questions, 6 pillars, 72 points. Discovery, data quality, service mapping, governance, ITSM integration, and AI-readiness."
      />
      <PageHero
        kicker="CMDB quick-check"
        title="Six pillars. A five-minute read on whether the CMDB is ready."
        lede="Virima’s full CMDB Maturity Assessment is 27 questions across 6 pillars — discovery, data quality, service mapping, governance, ITSM integration, and AI-readiness — scored out of 72 points in about five or six minutes. This page is the unscored-style teaser: one question per pillar, so you can see the shape of the gap before a longer pass."
      />
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:py-14">
          <div className="order-2 lg:order-1">
          <NetlifyForm
            name="cmdb-maturity"
            submitLabel="Send my quick-check"
            renderSuccess={(data) => {
              const posted = maturityScore({
                q1: String(data.get("q1") ?? ""),
                q2: String(data.get("q2") ?? ""),
                q3: String(data.get("q3") ?? ""),
                q4: String(data.get("q4") ?? ""),
                q5: String(data.get("q5") ?? ""),
                q6: String(data.get("q6") ?? ""),
              });
              const result = maturityBand(posted);
              return (
                <div>
                  <p>
                    Score {posted} of 12. {result.title}.
                  </p>
                  <p className="mt-2">{result.body}</p>
                  <p className="mt-2">
                    A copy is on its way to the conversation we’ll have at{" "}
                    <span className="font-semibold text-ink-950">{String(data.get("email") ?? "your email")}</span>.
                  </p>
                </div>
              );
            }}
          >
            <p className="text-sm text-ink-500">
              Answered {answered} of {MATURITY_QUESTIONS.length}. Current score {score} of 12.
            </p>
            <input type="hidden" name="score" value={String(score)} />
            <ol className="space-y-5">
              {MATURITY_QUESTIONS.map((question, index) => (
                <li key={question.id}>
                  <fieldset>
                    <legend className="text-base font-semibold leading-snug text-ink-950">
                      <span className="mr-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-pine">{question.pillar}</span>
                      {index + 1}. {question.prompt}
                    </legend>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {MATURITY_LEVELS.map((level) => (
                        <label key={level.value} className="cursor-pointer">
                          <input
                            className="peer sr-only"
                            type="radio"
                            name={question.id}
                            value={level.value}
                            required
                            checked={answers[question.id] === level.value}
                            onChange={() => setAnswers((current) => ({ ...current, [question.id]: level.value }))}
                          />
                          <span
                            className={cx(
                              "group tap-tile flex min-h-11 items-center justify-between gap-1 rounded-xl px-2.5 text-sm font-semibold text-ink-950 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[-2px] peer-focus-visible:outline-ink-950",
                              answers[question.id] === level.value && "tap-tile-on",
                            )}
                          >
                            {level.label}
                            <SelectMark active={answers[question.id] === level.value} />
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </li>
              ))}
            </ol>
            <Field label="Name" name="name" autoComplete="name" required />
            <Field label="Work email" name="email" type="email" autoComplete="email" required />
            <Field label="Company" name="company" autoComplete="organization" required />
            <Field label="Role" name="role" options={ROLES} />
          </NetlifyForm>
          </div>
          <aside className="card order-1 h-fit p-5 lg:sticky lg:top-24 lg:order-2">
            <p className="kicker">Score</p>
            <p className="mt-2 text-4xl font-semibold tracking-tight">
              {score}
              <span className="text-lg font-medium text-ink-500"> / 12</span>
            </p>
            <p className="mt-3 text-sm font-semibold">{answered === 6 ? band.title : "Finish the six to read the band."}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              {answered === 6 ? band.body : "Gap is 0, partial is 1, solid is 2. Nothing here asks how large the company is."}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
