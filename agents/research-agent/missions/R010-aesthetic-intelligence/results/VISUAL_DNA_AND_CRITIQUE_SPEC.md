# R010 — Visual DNA e contratos candidatos

**Status:** proposta de pesquisa; não é schema oficial, engine, ADR nem runtime.

## 1. VisualDNASpec candidate

~~~text
VisualDNASpec {
  version, id, scope(video | sequence | scene | shot),
  purpose, audienceContext, medium,
  semanticInvariants: [{propositionId, entityIds, meaning, modality, constraints}],
  core: {
    compositionGrammar, shapeGrammar, paletteRoles, typographyRoles,
    strokeAndMaterial, cameraSpace, motionLanguage, timingRhythm,
    densityAndLayerRoles, motifs, energy
  },
  allowedAxes: [{attribute, permittedValuesOrRange, reason, evidence}],
  transitions: [{from, to, trigger, preservedRelations, changedRelations}],
  exceptions: [{attribute, value, reason, scope, owner}],
  provenance: [{source, version, locator, licenseOrTerms}],
  unknowns
}
~~~

### Rules of interpretation

- A DNA describes relationships and their role, not just labels or hex values.
- core is stable only for the declared scope. Sequence/shot changes may override it with a named reason.
- allowedAxes are not calibrated probabilities. Omit a numerical interval if no evidence supports one.
- semanticInvariants come from the brief and content review, not the taste library.
- audienceContext states known audience/context. Missing information remains unknown.
- Every imported reference records provenance; a description of a principle is not a license to copy an artwork.
- A seed reproduces procedural choices; it does not provide originality or intention.

## 2. TasteLibraryEntry candidate

~~~text
TasteLibraryEntry {
  entryId, principle, narrativeIntent, conditions, contraindication,
  visualDNAAttributes, evidenceIds, proposedTest,
  alternatives, provenance, status(candidate | accepted | retired),
  feedbackContext?
}
~~~

An entry is a reusable question/heuristic, not an executable recipe or user preference. feedbackContext can be populated only from explicit, attributable feedback with date and scope; it is absent here. Compatibility is expressed as relationships and conflicts. Conflicting entries require an explicit decision or exception, not silent averaging.

## 3. VisualCritiqueSpec candidate

~~~text
VisualCritiqueSpec {
  briefId, planId, assessmentMode(documentary | analytic | rendered | human),
  invariants, observations: [{
    issueId, category(technical | semantic | artistic | human),
    status(blocking | needs-decision | notice | accepted-limitation),
    confidence(high | medium | low | unknown),
    observedOrPredicted, mediaViewed, frameSpan, beatId, layerIds,
    propositionIds, evidence, diagnosis, alternative, tradeoff,
    patch, retest, residualUnknowns
  }],
  stopDecision, reviewer, date
}
~~~

A critique issue without an actual image/video carries mediaViewed: false and cannot claim observed legibility, gaze, comfort, aesthetic preference, quality, or effect. observedOrPredicted must separate observation from hypothesis. frameSpan is half-open and tied to the relevant local/global coordinate. An unknown is represented explicitly, not scored zero.

## 4. Candidate diagnosis and selection pseudocode

~~~text
selectDirections(brief, library, context):
    valid = []
    for entry in library:
        if entry contradicts a hard semantic or technical constraint:
            record exclusion and evidence
        else:
            record why it may fit and when it may fail
    generate structurally distinct alternatives from valid principles
    compare alternatives by brief coverage, trade-offs, and unknowns
    return options for contextual human decision; do not emit taste rank

diagnose(brief, plan, media, tests):
    verify frame/time/ID contract
    verify text, data, identity, propositions, and allowed mappings
    if no rendered media:
        mark all visual perception claims unknown
    else:
        collect frame/beat observations for hierarchy, legibility,
        competition, continuity, motion, camera, and pacing
    classify each issue independently by category and severity
    propose smallest patch preserving duration and semantic invariants
    retest technical and semantic conditions
    if media changed, require a new in-motion review
~~~

No weighted score combines technical correctness, meaning, taste, comfort, novelty, or overall quality. A preference is not an error; a semantic contradiction is not compensated by beautiful styling.

## 5. Compatibility with project contracts

The proposal keeps the approved v0.2 structure: video/sequence/scene/shot/beat/layer hierarchy, integer frames, global and local time, exact total duration, auto shot count by default, optional exact count, code-only visuals, and deterministic frame/seed functions. Beats are not cuts; layers can cross beat boundaries. It references R004 temporal DAG/world coordinates/paint order; R008 intended focus versus proxies and human outcome; R009 semantic mappings, object/entity/motif identity and counterexamples. It does not promote the research candidates called v0.3 in those reports to official schema.

### Required migration work before any implementation

Specify versioning and runtime types; validate IDs and interval boundaries; select text shaping and color/display handling; test camera/world/screen coordinate transforms; define evidence attachment to rendered frames; add negative fixtures for semantic mapping, conflicts, exceptions and unknowns. These are future engineering/research questions, not completed implementation.

### Limits

The example demonstrates format and invariants only. No type checker or schema validator was run against this candidate because it is not a project schema. Library entries do not copy or reproduce cited works, and no owner preference is included.