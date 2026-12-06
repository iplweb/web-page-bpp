// Questionnaire structure. Labels live in content.ts.

// `when`: the field is asked only if another field's answer is one of `is`.
export type When = { field: string; is: string[] }

export type Field =
  | { id: string; kind: "text" | "email" | "tel" | "textarea"; required?: boolean; when?: When }
  | { id: string; kind: "radio" | "checkbox"; options: string[]; required?: never; when?: When }

export type Section = { id: string; fields: Field[] }

const YES_NO = ["yes", "no", "unknown"]

export const SECTIONS: Section[] = [
  {
    id: "institution",
    fields: [
      { id: "name", kind: "text", required: true },
      { id: "person", kind: "text", required: true },
      { id: "email", kind: "email", required: true },
      { id: "phone", kind: "tel" },
      { id: "role", kind: "radio", options: ["library", "it", "science", "management", "other"] },
      { id: "type", kind: "radio", options: ["university", "institute", "academy", "otherInstitution"] },
      { id: "institutions", kind: "radio", options: ["one", "several"] },
    ],
  },
  {
    id: "current",
    fields: [
      { id: "currentKind", kind: "radio", options: ["pbnOnly", "otherSystem", "spreadsheets", "nothing"] },
      { id: "currentSystem", kind: "text", when: { field: "currentKind", is: ["otherSystem"] } },
      { id: "records", kind: "radio", options: ["lt10k", "k10to50", "k50to200", "gt200k", "unknown"], when: { field: "currentKind", is: ["pbnOnly", "otherSystem", "spreadsheets"] } },
      { id: "staff", kind: "radio", options: ["lt200", "s200to1000", "gt1000", "unknown"] },
    ],
  },
  {
    id: "scope",
    fields: [
      {
        id: "scope",
        kind: "checkbox",
        options: ["install", "migration", "pbn", "evaluation", "reports", "polon", "orcid", "sso", "repository", "branding", "ai", "training", "care"],
      },
    ],
  },
  {
    id: "pbn",
    fields: [
      { id: "pbnApi", kind: "radio", options: YES_NO },
      { id: "pbnSend", kind: "radio", options: ["bppSends", "manual", "unknown"] },
    ],
  },
  {
    id: "server",
    fields: [
      { id: "hosting", kind: "radio", options: ["own", "cloud", "unknown"] },
      { id: "os", kind: "radio", options: ["linux", "windows", "macos", "unknown"] },
      { id: "itTeam", kind: "radio", options: YES_NO },
      { id: "domain", kind: "text" },
    ],
  },
  {
    id: "timing",
    fields: [
      { id: "launch", kind: "text" },
      { id: "funding", kind: "radio", options: ["ownBudget", "grant", "unknown"] },
      { id: "procurement", kind: "radio", options: ["direct", "rfq", "tender", "unknown"] },
      { id: "budget", kind: "text" },
    ],
  },
  { id: "notes", fields: [{ id: "notes", kind: "textarea" }] },
]

export type Answers = Record<string, string | string[]>

export const isAsked = (field: Field, answers: Answers) =>
  !field.when || field.when.is.includes(String(answers[field.when.field] ?? ""))
