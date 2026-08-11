/**
 * Every piece of institutional content is tagged with where it came from.
 * "verified" — taken directly from PCC_PROFILE-FINAL.docx (or the letterhead
 *   image embedded in it). Never edit the meaning of verified content.
 * "supporting" — website copy written to accompany verified facts (e.g. a
 *   short intro paragraph). Framing only, no invented facts.
 * "placeholder" — content PCC still needs to supply (tuition, admissions
 *   deadlines, phone/email if the letterhead one changes, photography).
 *   Never render a placeholder as if it were confirmed institutional fact.
 *
 * See docs/CONTENT_SOURCE_AUDIT.md for the full audit.
 */
export type SourceStatus = "verified" | "supporting" | "placeholder";
