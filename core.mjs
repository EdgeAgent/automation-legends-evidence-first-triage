export function buildTriageBrief(input) {
  const notes = Array.isArray(input.issue_notes) ? input.issue_notes : [];
  const evidence = notes
    .filter((note) => note && typeof note.source === "string" && typeof note.fact === "string")
    .map((note) => ({ source: note.source, fact: note.fact, confidence: note.confidence || "unrated" }));
  const missingFacts = notes.length - evidence.length;

  return {
    goal: input.goal || "Clarify the requested triage outcome.",
    evidence,
    proposed_triage: input.proposed_triage || "Needs human review before prioritization.",
    open_questions: [
      ...(Array.isArray(input.open_questions) ? input.open_questions : []),
      ...(missingFacts > 0 ? [`${missingFacts} note(s) are missing a named source or stated fact.`] : []),
    ],
    human_approval_required: true,
    recovery_path: "Keep the input JSON with this brief. Add missing evidence, then run the triage again; no ticket, message, or external system is changed by this starter.",
  };
}
