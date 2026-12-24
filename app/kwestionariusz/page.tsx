"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { COMPANY } from "@/lib/company"
import { trackEvent } from "@/components/site-events"
import { T } from "./content"
import { SECTIONS, isAsked, type Answers, type Field } from "./schema"

type QuestionnaireContent = typeof T
const EMAIL = COMPANY.email
const STORAGE_KEY = "bpp-questionnaire"

function answerText(field: Field, value: Answers[string] | undefined, t: QuestionnaireContent) {
  if (!value || (Array.isArray(value) && value.length === 0)) return ""
  if (field.kind === "radio") return t.options[value as string] ?? String(value)
  if (field.kind === "checkbox") return (value as string[]).map((id) => t.options[id] ?? id).join(", ")
  return String(value).trim()
}

function summary(answers: Answers, t: QuestionnaireContent) {
  const lines = [t.heading, new Date().toISOString().slice(0, 10), ""]
  for (const section of SECTIONS) {
    const answered = section.fields
      .filter((field) => isAsked(field, answers))
      .map((field) => [t.fields[field.id], answerText(field, answers[field.id], t)] as const)
      .filter(([, text]) => text)
    if (answered.length === 0) continue
    lines.push(`## ${t.sections[section.id]}`)
    for (const [label, text] of answered) lines.push(text.includes("\n") ? `${label}:\n${text}` : `${label}: ${text}`)
    lines.push("")
  }
  lines.push("https://bpp.iplweb.pl/kwestionariusz")
  return lines.join("\n")
}

// A draft holds personal data and may sit on a shared library computer: keep it
// for a limited time only.
const DRAFT_DAYS = 30

function readStored(): Answers {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const stored = JSON.parse(raw) as { savedAt?: number; answers?: Answers }
    if (!stored.savedAt || !stored.answers || Date.now() - stored.savedAt > DRAFT_DAYS * 86_400_000) {
      localStorage.removeItem(STORAGE_KEY)
      return {}
    }
    return stored.answers
  } catch (error) {
    // A broken or foreign value in storage: start with an empty form.
    console.error("Could not read saved questionnaire answers:", error)
    return {}
  }
}

const inputClass =
  "mt-2 w-full rounded-md border border-neutral-400 bg-white px-3 py-2.5 text-foreground transition-colors focus:border-amber-600"

export default function KwestionariuszPage() {
  const t = T

  const [answers, setAnswers] = useState<Answers>({})
  const [loaded, setLoaded] = useState(false)
  const [status, setStatus] = useState<"" | "copied" | "copyFailed">("")
  const [confirmClear, setConfirmClear] = useState(false)

  useEffect(() => {
    setAnswers(readStored())
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      if (Object.keys(answers).length === 0) localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, JSON.stringify({ savedAt: Date.now(), answers }))
    } catch (error) {
      // Storage full or blocked: the form still works, the draft is just not kept.
      console.error("Could not save questionnaire answers:", error)
    }
  }, [answers, loaded])

  const set = (id: string, value: Answers[string]) => {
    setAnswers((current) => ({ ...current, [id]: value }))
    setStatus("")
    setConfirmClear(false)
  }

  const toggle = (id: string, option: string) => {
    const current = (answers[id] as string[] | undefined) ?? []
    set(id, current.includes(option) ? current.filter((o) => o !== option) : [...current, option])
  }

  const text = summary(answers, t)
  const subject = `${t.subject}${answers.name ? `: ${answers.name}` : ""}`

  const send = (event: React.FormEvent) => {
    event.preventDefault()
    trackEvent("Kwestionariusz: e-mail")
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus("copied")
    } catch (error) {
      console.error("Clipboard write failed:", error)
      setStatus("copyFailed")
    }
  }

  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }))
    const link = document.createElement("a")
    link.href = url
    link.download = "kwestionariusz-bpp.txt"
    link.click()
    URL.revokeObjectURL(url)
  }

  const clear = () => {
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    setAnswers({})
    setConfirmClear(false)
    setStatus("")
  }

  const renderField = (field: Field) => {
    if (!isAsked(field, answers)) return null
    const label = t.fields[field.id]
    if (field.kind === "radio" || field.kind === "checkbox") {
      const selected = answers[field.id]
      return (
        <fieldset key={field.id} className="py-4">
          <legend className="font-medium text-foreground">{label}</legend>
          <div className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {field.options.map((option) => (
              <label key={option} className="flex min-h-11 cursor-pointer items-center gap-3 text-muted-foreground">
                <input
                  type={field.kind}
                  name={field.id}
                  checked={field.kind === "radio" ? selected === option : ((selected as string[] | undefined) ?? []).includes(option)}
                  onChange={() => (field.kind === "radio" ? set(field.id, option) : toggle(field.id, option))}
                  className="h-4 w-4 shrink-0 accent-amber-600"
                />
                {t.options[option]}
              </label>
            ))}
          </div>
        </fieldset>
      )
    }
    const common = {
      id: `q-${field.id}`,
      name: field.id,
      value: (answers[field.id] as string | undefined) ?? "",
      required: field.required,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(field.id, event.target.value),
      className: inputClass,
    }
    return (
      <div key={field.id} className="py-4">
        <label htmlFor={common.id} className="font-medium text-foreground">
          {label}
          {field.required && (
            <span className="ml-1 text-amber-700" aria-hidden>
              *
            </span>
          )}
          {field.required && <span className="sr-only"> ({t.required})</span>}
        </label>
        {field.kind === "textarea" ? (
          <textarea {...common} rows={5} />
        ) : (
          <input {...common} type={field.kind} autoComplete={field.id === "email" ? "email" : field.id === "person" ? "name" : field.id === "phone" ? "tel" : "off"} />
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pb-20 pt-12">
        <div className="container mx-auto max-w-3xl px-4">
          <header>
            <h1 className="text-4xl font-bold text-foreground text-balance">
              {t.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.lead}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.privacy}</p>
          </header>

          <form data-event-used="Kwestionariusz: użyty" onSubmit={send} className="mt-10">
            {SECTIONS.map((section) => (
              <section key={section.id} className="border-t border-border pt-8 pb-4">
                <h2 className="flex items-baseline gap-3 text-xl font-semibold text-foreground">
                  {t.sections[section.id]}
                </h2>
                <div className="divide-y divide-border">{section.fields.map(renderField)}</div>
              </section>
            ))}

            <div className="sticky bottom-0 -mx-4 mt-6 border-t border-border bg-background px-4 py-4">
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="inline-flex items-center rounded-md bg-primary font-medium text-primary-foreground hover:bg-primary/90 px-4 py-3 text-sm">
                  {t.send}
                </button>
                <button type="button" data-event="Kwestionariusz: kopia" onClick={copy} className="inline-flex items-center rounded-md border font-medium hover:bg-muted px-4 py-3 text-sm">
                  {t.copy}
                </button>
                <button type="button" data-event="Kwestionariusz: pobranie" onClick={download} className="inline-flex items-center rounded-md border font-medium hover:bg-muted px-4 py-3 text-sm">
                  {t.download}
                </button>
                <button type="button" onClick={clear} className="px-2 py-3 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                  {confirmClear ? t.clearAgain : t.clear}
                </button>
              </div>
              <p role="status" className="mt-2 text-sm text-muted-foreground">
                {status ? t[status] : loaded && Object.keys(answers).length > 0 ? t.saved : ""}
              </p>
            </div>
            <section aria-labelledby="rodo" className="mt-8 rounded-lg border border-border bg-muted/40 p-5 text-sm leading-relaxed text-muted-foreground">
              <h2 id="rodo" className="font-medium text-foreground">
                {t.rodoTitle}
              </h2>
              {t.rodo.map((paragraph) => (
                <p key={paragraph} className="mt-2">
                  {paragraph}
                </p>
              ))}
              <p className="mt-2">
                <Link href="/prywatnosc" className="text-amber-700 underline underline-offset-4 hover:text-amber-800">
                  Polityka prywatności
                </Link>
              </p>
            </section>
            <p className="mt-4 text-sm text-muted-foreground">
              {t.mailNote}{" "}
              <a href={`mailto:${EMAIL}`} className="text-amber-700 underline underline-offset-4 hover:text-amber-800">
                {EMAIL}
              </a>
              .
            </p>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}
