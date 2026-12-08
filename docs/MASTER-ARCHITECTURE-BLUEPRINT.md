# AI CREATIVE OS — Master Architecture Blueprint

Status: official long-term product vision and architecture proposal.
The current affiliate video editor MVP remains the priority and must not be broken or replaced.
No paid services, subscriptions, billing, or major MVP changes without report and approval.

## 1. Product Vision

AI CREATIVE OS is an AI-Powered Creative Operating System: a modular SaaS platform combining
AI Video Production, AI Creative Studio, AI Marketing Intelligence, and a Creator Business Ecosystem.

Supported domains:
1. Affiliate video production
2. Universal video editing
3. Drama, short films, and storytelling
4. Zombie, horror, action, and fantasy production
5. 3D cartoon and animation
6. Educational content
7. Social media content production
8. AI marketing and product research
9. Character and world consistency
10. Creator template marketplace
11. Multi-user SaaS and agency workflows
12. AI Creative Team and workflow automation

Principles: mobile-first Android, low cost, free/local routes first, product integrity in affiliate
mode, private user assets, provider adapters instead of hardcoded dependencies, verified outputs only.

## 2. System Architecture

```text
Mobile-first Web App (Next.js/React)
  -> API Gateway / Backend-for-Frontend
    -> Auth, permissions, tenant isolation
    -> Creative Engines
       Scene Library | Scene Builder | Camera Director | Character Engine
       World Engine | Voice & Sound Studio | Style/Grade | Product Integrity
    -> Business Modules
       Marketing Intelligence | Campaign/Calendar | A/B Lab | Marketplace
       Agency Workflows | Billing-ready (disabled until approval)
    -> AI Creative Team / Workflow Automation
       Planner | Writer | Director | Editor | QA | Compliance | Cost Manager
    -> Workflow Manager (durable job queue, retry, pause/resume, recovery)
      -> Provider Adapters (image/video/audio/voice/lip-sync/transcription)
      -> Render Infrastructure (FFmpeg / Remotion workers)
    -> Data Layer
       Relational DB metadata | Private object storage | Cache | Audit log
```

Separation rules:
- Frontend never holds API keys and never calls AI providers directly.
- Creative engines produce versioned project snapshots and job requests.
- Workers consume immutable snapshots; retries are idempotent.
- Storage is user/org scoped with signed access.
- Affiliate MVP stays isolated behind its existing upload/render flow until migrated safely.

## 3. Module Map

Core platform:
- Identity & Tenancy: users, organizations, memberships, roles, invitations.
- Project Core: projects, episodes, scenes, shots, versions, autosave, undo/redo, duplicate, recovery.
- Asset Core: uploads, generated media, references, licences, checksums, private storage.
- Workflow Core: jobs, queue, checkpoints, retry, pause/resume, cancellation, recovery.
- Prompt Intelligence: versioned prompts, variables, provider variants, success/failure notes.
- Director Memory: approved decisions, lessons, continuity rules, successful prompts.
- Cost & Usage: limits, estimates, alerts, hard caps, free-route preference.
- Compliance: copyright, music licensing, platform policy, AI disclosure, product claims.

Creative engines:
- Affiliate Studio: product lock, original footage compositing, hook/subtitle/CTA, 9:16 export.
- Universal Editor: timeline, clips, text, subtitles, audio tracks, preview, export history.
- Scene Library: drama, zombie, horror, thriller, action, survival, comedy, parody, fantasy,
  sci-fi, documentary, 3D cartoon, animation, educational, cooking, fashion, UGC, POV,
  cinematic commercial, product showcase.
- Scene Builder: storyboard, multi-shot scenes, timing, sequencing, prompt export.
- Camera Director: framing, angles, movement, blocking, cinematic shot planning.
- Character Engine: Character Bible, face/costume/body consistency, voice profile, references.
- World Engine: location/environment/props/lighting/style locks and continuity.
- Voice & Sound Studio: dialogue, emotion, VO, lip-sync adapters, Foley, ambient, BGM.
- Style & Grade: realistic cinematic, iPhone POV, 3D cartoon, stylized animation,
  anime-inspired original, documentary, commercial, fantasy, horror, colour grading presets.

Business modules:
- Marketing Intelligence: product research, competitor/ad observation, hook/CTA insights.
  No invented sales, affiliate counts, or performance metrics.
- Campaign Manager & Content Calendar: planning, captions, approvals, publish readiness.
- A/B Testing Lab: hook, CTA, thumbnail/cover, duration, caption variants and measured results.
- Creator Template Marketplace: templates, licences, creator profiles, reviews, payouts-ready design.
- Agency Workflows: client workspaces, approvals, roles, shared templates, audit trail.
- AI Creative Team: role agents for planning, writing, directing, editing, QA, compliance, cost.

## 4. Database Architecture

Phase 1 local: SQLite for single-user Codespaces/personal tool.
SaaS phase: Postgres with tenant-aware schema and row-level authorization in API layer.

Core tables:
users, organizations, memberships, projects, episodes, scenes, shots, scene_recipes,
characters, character_references, worlds, world_references, scene_characters, dialogue_lines,
audio_cues, assets, products, product_references, style_presets, project_templates,
project_versions, edit_commands, jobs, generation_jobs, render_jobs, prompt_library,
prompt_versions, director_memory, campaigns, calendar_items, ab_tests, ab_variants,
licences, compliance_checks, usage_limits, usage_events, marketplace_listings,
marketplace_orders, audit_log.

Tenant rule: every user-owned row carries owner_id and/or org_id. Every query is scoped.
Asset storage keys begin with owner/org scope. Media binaries stay outside Git and outside DB.

## 5. AI Provider Integration Strategy

Adapter interfaces for video, image, audio, voice, lip-sync, transcription, and storage.
Built-in free adapters first:
- manual-prompt-export
- local-ffmpeg
- local-remotion
- local transcription where available

External/paid adapters are disabled by default. Before any paid generation:
capability check, cost estimate, budget cap check, user approval, licence/terms snapshot,
job record, and output QA. Secrets stay server-side in secret storage.
No provider is hardcoded into creative engines.

## 6. Rendering Infrastructure

Render profiles: 9:16 1080x1920, 1:1 1080x1080, 16:9 1920x1080, MP4 H.264/AAC.
FFmpeg is the proven export path. Remotion is preview/composition and future scene renderer.
Render jobs store input snapshot, profile, renderer, status, output asset, ffprobe proof, error.
A render is complete only after ffprobe verifies codec, dimensions, duration, and audio.
Cache by input checksum. Long renders move to workers with heartbeat and recovery.

## 7. Security and Multi-Tenancy

Authentication, role permissions (owner/editor/viewer/admin), user isolation, private asset
storage, signed URLs, audit log, rate limits, upload validation, malware/file-type checks,
secret management, backup/restore plan, and data export/delete controls.
Public repository contains code and docs only: no personal media, no API keys, no credentials.

## 8. Monetization Architecture

Design-ready, disabled until approval:
- Free personal tier: local/free routes, limited projects/storage.
- Creator tier: more projects, templates, export profiles, campaign tools.
- Pro/Agency tier: team workspaces, client approvals, advanced workflow automation.
- Marketplace: template sales with creator revenue share and licence records.
- Usage credits: only for paid provider generation, with transparent estimates and caps.
No billing, subscription, paid API, or payout activation without explicit owner approval.

## 9. Development Roadmap

Phase 0 — MVP proof: affiliate editor, upload, arrange clips, template/text/music, FFmpeg MP4.
Status: locally built, smoke-tested, and pushed to GitHub main at commit
3c4a560b8ecf6e4b71b9d79e070a846508b1ea8f; Codespaces/Android verification pending.
Phase 1 — Project foundation: SQLite persistence, projects/episodes/scenes/shots, export profiles.
Phase 2 — Scene system: Scene Library, Scene Builder, storyboard, camera director, prompt export.
Phase 3 — Consistency: Character Bible, World Bible, style/grade presets, director memory.
Phase 4 — Sound & QA: Voice/Sound Studio, product-integrity QA, compliance/licence checks.
Phase 5 — Workflow scale: durable job queue, workers, provider adapters, cost manager.
Phase 6 — Business layer: marketing intelligence, calendar/campaigns, A/B lab.
Phase 7 — SaaS/agency: auth, tenancy, roles, private storage, marketplace-ready modules.
Phase 8 — Commercial launch only after approval: billing, payouts, support, legal/privacy review.

Each phase gate: architecture note, implementation, tests, real MP4 proof when rendering changes,
unfinished list, cost check, and owner approval before major changes.

## 10. Future Module: AI Affiliate Link-to-Content & Humanizer Caption Studio

Status: architecture/documentation only. Do not implement, activate paid APIs, or disturb the
current MVP until the owner approves a later phase.

Purpose: accept a Shopee or TikTok Shop product URL, identify only lawfully accessible and
verifiable product information, analyse it for affiliate content, then produce platform-specific
captions after video production. The module must work with AI Affiliate Studio first and later
Universal Creative Studio through modular, provider-independent interfaces.

### 10.1 Product Link Input

Inputs:
- Shopee product URL.
- TikTok Shop product URL.
- Manual product information when the link cannot be accessed.
- User-uploaded product images.

Product fields to identify when available and verifiable:
- product name, category, features, benefits, description;
- lawfully accessible product images;
- price and promotion only when available and confirmed, with source and checked-at time.

Rules:
- Never invent product information, ratings, sales, testimonials, price, or promotion.
- If a link cannot be accessed, show a clear fallback to manual entry and image upload.
- Do not use scraping that violates platform terms, private APIs, or user login/password requests.
- Store source URL, retrieval method, verification status, and last-checked time for every field.
- Product images remain reference assets; generative tools must not change logo, packaging,
  colour, shape, label, or other product identity details.

### 10.2 AI Product Analyzer

Inputs are the verified product record, manual user facts, and uploaded reference images.
Outputs:
- product summary;
- target audience;
- selling points;
- customer pain points;
- marketing angles;
- video hook suggestions;
- CTA suggestions.

Every claim must trace to a product field or user-supplied fact. Unknowns stay labelled unknown.
The analyzer must not invent product claims, ratings, sales, testimonials, scarcity, discounts,
medical/health effects, or performance guarantees.

### 10.3 AI Humanizer Caption Studio

After video completion, generate separate captions for:
1. TikTok.
2. Facebook.
3. Facebook Reels.
4. Threads.
5. WhatsApp.

Each caption uses platform-specific style, natural Malaysian Malay, human conversational tone,
an opening hook, verified product benefits, an appropriate CTA, and relevant hashtags only where
suitable. Avoid overly formal, robotic, repetitive, or obviously AI-generated wording. Captions
must not add unverified price, promotion, rating, sales, testimonial, or product claims.

User controls:
- tone: Santai, Storytelling, Soft selling, Hard selling, Review style,
  Personal recommendation, Funny and engaging;
- actions: regenerate, edit, copy, save;
- saved captions remain editable and versioned with the project.

### 10.4 Future Workflow

Product URL
-> Product Analyzer
-> Marketing Angle
-> Video Script
-> Storyboard
-> Video Production
-> Humanizer Caption Studio
-> Platform-specific content package.

The content package links the final MP4, product record, selected marketing angle, script,
storyboard, captions by platform/tone, source/verification notes, and export history.

### 10.5 Module Architecture

Boundaries:
- `product-link-intake`: URL validation, permitted retrieval adapters, manual fallback,
  image upload intake, field-level provenance.
- `product-analyzer`: provider-independent analysis service using structured product facts.
- `caption-studio`: platform/tone caption generation, editing, regeneration, copy/save.
- `content-package`: joins video, script, storyboard, captions, and verification notes.

Adapters:
- `ProductSourceAdapter` for permitted Shopee/TikTok Shop access methods and manual entry.
- `TextGenerationAdapter` for local/free or future approved providers; no provider hardcoded.
- `ComplianceAdapter` for platform terms, claim checks, price/promotion freshness, and
  caption policy checks before save/export.

The module communicates with AI Affiliate Studio and Universal Creative Studio through project,
product, asset, job, and content-package IDs, not direct UI coupling.

### 10.6 API Requirements

Future API surface, not implemented in MVP:
- `POST /api/products/from-url` — validate URL, attempt permitted retrieval, return fields
  with provenance or manual-entry fallback.
- `POST /api/products/manual` — save user-entered product facts and uploaded image references.
- `POST /api/products/:id/analyze` — create analyzer job and structured marketing output.
- `POST /api/projects/:id/captions` — generate captions by platform and tone.
- `PATCH /api/captions/:id` — edit/save caption text.
- `POST /api/captions/:id/regenerate` — create a new caption version.
- `GET /api/projects/:id/content-package` — return linked video, product, script,
  storyboard, captions, and verification notes.

All endpoints require owner/org scoping in SaaS phases, input validation, rate limits,
job records for generation, and audit events for source retrieval and caption generation.

### 10.7 Data Model Additions

Future tables:
- `product_sources`: owner_id/org_id, platform, source_url, retrieval_method, status,
  checked_at, error_code.
- `product_facts`: product_id, field_name, field_value, source_type, source_url,
  verification_status, checked_at.
- `product_analyses`: product_id, summary, target_audience, selling_points, pain_points,
  marketing_angles, hooks, ctas, provider_adapter, created_at.
- `caption_sets`: project_id, product_id, video_asset_id, created_by, created_at.
- `captions`: caption_set_id, platform, tone, text, hashtags, version, status,
  provider_adapter, created_at, updated_at.
- `content_packages`: project_id, product_id, video_asset_id, caption_set_id,
  verification_notes, export_status, created_at.

Media binaries stay in private asset storage, outside Git and outside the database.
Every user-owned row carries owner_id and/or org_id.

### 10.8 Cost Considerations

- Default route must work without paid APIs: manual product entry, uploaded images,
  templates/rules, and local/free text generation where available.
- Paid text/image/video providers are disabled by default and require capability check,
  cost estimate, budget cap, owner approval, and usage recording before activation.
- Cache product analysis and captions by product/project version to avoid repeat generation.
- Regeneration is user-triggered, capped, and recorded as a job with provider/cost metadata.
- No subscription, billing, payment method, or paid API activation is authorised by this section.

### 10.9 Platform Restrictions

- Use only access methods permitted by Shopee/TikTok Shop terms and applicable law.
- No private APIs, credential collection, login automation for product scraping, or bypassing
  access controls, rate limits, robots/terms restrictions, or anti-abuse systems.
- Respect image copyright and product-owner rights; prefer user-uploaded images or images the
  user has rights to use for affiliate content.
- Price/promotion data is time-sensitive and must be rechecked before publishing.
- Platform caption rules, affiliate disclosure requirements, and claim restrictions must be
  checked at implementation time and before any publishing automation.
- Publishing remains manual unless a later approved phase adds compliant platform integrations.

## 11. Future Core Module: MY MODELS — Character & Model Profile Manager

Status: architecture/documentation only. Do not implement, activate paid services, or modify the
working Affiliate Video Factory MVP until the owner approves a later phase.

Purpose: users can upload, create, save, version, and reuse permanent AI models/characters across
scenes and projects while preserving identity references, privacy, and provider honesty.

### 11.1 Model Library

- Create and name a model/character profile.
- Upload face reference images and full-body reference images.
- Support multiple reference angles and reference types: face, full body, side/profile,
  expression, hair, outfit, accessories, voice sample/profile, and style reference.
- Store model description and visual attributes: age presentation, face features, body type,
  hair, skin tone presentation, outfit defaults, accessories, voice profile, visual style,
  negative instructions, and user notes.
- Allow edit, duplicate, archive, restore, export, and delete.
- Reference images are private user assets. They must never be stored in the public GitHub
  repository or exposed through public URLs.

### 11.2 Identity Consistency Locks

Each model profile supports lock settings:
- Face Lock
- Body Lock
- Hair Lock
- Outfit Lock
- Accessories Lock
- Voice Profile Lock
- Visual Style Lock

Locks are instructions and reference-selection rules, not guarantees. The UI and API must state
provider capability limits honestly and never claim guaranteed identical faces when a provider
cannot guarantee identity consistency.

### 11.3 Model Usage in Scene Builder

- Select one or multiple saved models inside Scene Builder.
- Reuse the same model across multiple scenes, episodes, and projects.
- Automatically attach approved reference images and model instructions to scene generation
  requests through provider adapters.
- Support multiple models in one scene with per-model role, position, action, dialogue, outfit,
  and lock overrides.
- Allow outfit or temporary appearance overrides for a scene/project without changing the
  permanent base profile.
- Existing projects store the exact model profile version and reference asset IDs used.

### 11.4 SaaS Privacy and Tenant Isolation

- Every model belongs to a user and/or organization.
- Strict tenant isolation: every query, asset key, signed URL, job, export, and provider request
  is scoped by owner_id/org_id and checked in the API layer.
- Private object storage for reference images and voice samples, with signed expiring URLs,
  malware/file-type validation, audit log, backup/restore, and deletion propagation.
- User-controlled delete and data export: export profile JSON, reference assets, version history,
  and usage links; delete removes assets and marks dependent jobs/projects according to policy.
- Consent/rights metadata: user confirms they have rights to uploaded likeness/reference images;
  do not use model images to train shared models or share across tenants without explicit consent.

### 11.5 Provider Compatibility

Provider-independent character reference system:
- `CharacterReferenceAdapter` declares supported reference types, max reference images, face/body
  consistency capability, outfit/accessory control, voice profile support, style lock support,
  seed/character ID support, and known limitations.
- Generation requests include model version, selected reference asset IDs, lock settings,
  temporary overrides, negative instructions, and provider capability snapshot.
- If a provider cannot support a lock, the system warns before generation and records the
  downgrade in the job; it must not silently claim the lock was applied.
- Preserve original model profile and reference assets unchanged; generated outputs are separate
  assets linked back to model version and job.

### 11.6 Versioning

- Model profiles are versioned. Editing identity references, locks, description, or voice profile
  creates a new version.
- Projects/scenes preserve the model version they were created with.
- Changes to a saved model do not silently alter previous projects, prompts, jobs, or exports.
- Users may explicitly upgrade a project/scene to a newer model version, creating an audit event.
- Duplicate creates a new model identity; archive hides from default selection without deleting
  history; delete follows privacy/export policy and dependency warnings.

### 11.7 Data Model Additions

Future tables:
- `models`: owner_id/org_id, name, description, status, current_version_id, created_at, updated_at.
- `model_versions`: model_id, version_number, visual_attributes, lock_settings, voice_profile,
  style_profile, negative_instructions, created_by, created_at.
- `model_references`: model_version_id, asset_id, reference_type, angle, approved, sort_order,
  rights_confirmed_at.
- `scene_models`: scene_id, model_id, model_version_id, role, position, action, dialogue,
  temporary_overrides, lock_overrides.
- `model_provider_capabilities`: provider_adapter, reference_types, max_references,
  face_lock_level, body_lock_level, outfit_lock_level, voice_lock_level, limitations.
- `model_exports`: owner_id/org_id, model_id, export_asset_id, status, created_at, expires_at.
- `model_audit_events`: owner_id/org_id, model_id, actor_id, action, metadata, created_at.

### 11.8 Recommended Implementation Phase

Phase 3 — Consistency, after project persistence and Scene Builder foundations. Minimum viable
MY MODELS slice: private model library, reference uploads, locks as structured instructions,
model version pinning in scenes/projects, provider capability declarations, export/delete.
Do not implement before MVP browser/Android verification and owner approval.

## 12. Next-Version Module: Professional Typography & Motion Graphics + AI Auto Content

Status: architecture and implementation proposal only. The Affiliate Video Factory MVP is frozen
after browser and owner-reported Android rendering/download tests passed. Do not modify, rebuild,
refactor, or interrupt the frozen MVP. Do not implement this module or activate paid APIs/services
without owner approval.

### 12.1 Typography presets

Each project selects one editable preset. Presets are versioned structured data, not static images:
1. Dynamic Affiliate: bold modern type, colourful highlighted keywords, thick outlines/shadows,
   fast pop-in animation, attention-grabbing hooks.
2. Premium Luxury: elegant premium fonts, clean layout, sophisticated spacing, subtle transitions,
   minimalist typography.
3. Cinematic: dramatic layered headlines, cinematic titles, smooth transitions, depth/shadow,
   controlled text movement.
4. Tech Commercial: technical labels, feature callouts, specification typography, pointer lines
   and markers, modern technical animations.
5. Lifestyle: playful typography, soft palettes, decorative elements, friendly transitions,
   lifestyle-oriented layouts.
6. Sport & Fashion: bold italic type, high contrast, dynamic movement, strong headlines,
   energetic animations.
7. Bubble & Pop: rounded bubble typography, editable bubble containers, sticker-style text,
   speech bubbles, thick contrasting outlines, white/coloured borders, layered shadows,
   pop-in/bounce/scale/wobble animations, multiple bubble shapes and colour combinations.
   Bubble & Pop is a proper editable motion preset, not a static text box.

### 12.2 Professional text elements

Every preset supports:
- Hook/Headline: large headline, animated entrance/exit, highlighted words, multiple text layers.
- Dynamic Subtitles: timed subtitles, kinetic typography, selected-word highlighting, multiple
  subtitle styles, readable mobile-safe positioning.
- Product Feature Callouts: labels, pointers, feature highlights, animated specifications,
  positionable callouts, and product-detail avoidance zones.
- CTA/End Card: animated CTA, customizable shape/colours, product-focused end card, smooth
  entrance/exit.

### 12.3 Custom typography controls and safe zones

Users can customize font family, weight, size, text colour, outline, shadow, gradient, bubble
shape, bubble colour, position, animation type, animation speed, entrance/exit duration, timing,
and visibility. Provide real-time preview where technically feasible.

Canonical coordinates are normalized to the output canvas. Initial output is 9:16; schema must
allow 1:1 and 16:9 later. Platform safe-zone profiles for TikTok, Reels, and Shorts are versioned
configuration, shown as preview guides, and rechecked before release because platform interfaces
change. Text must remain readable on small Android screens and support Bahasa Malaysia/Unicode.

### 12.4 MY STYLES

Users can save, name, organize, reuse, duplicate, edit, and delete typography combinations, and set
a default style. My Styles belong to the user's private account/organization, respect tenant
isolation, and are versioned so existing projects do not change silently when a style is edited.

### 12.5 AI AUTO CONTENT ENGINE

Default mode: AUTO GENERATE. From uploaded product footage/images or accessible product
information, AI prepares three hook suggestions, a suggested script, subtitle text, product benefit
highlights, CTA suggestions, and suggested scene text/timing. All generated content is editable
before rendering.

The engine must never invent product specifications, prices/discounts, sales figures,
ratings/reviews, testimonials, or unsupported claims. Every factual claim carries provenance to a
verified product field or user-supplied fact. If information is unavailable, ask the user or mark
assumptions clearly for review. Provider access is through adapters; paid providers are disabled
by default and require owner approval, cost estimate, and budget cap.

### 12.6 User control modes

- AUTO GENERATE: AI generates hook, subtitles, and CTA.
- CUSTOM CONTENT: user writes hook, subtitles, and CTA; AI must not silently replace user content.
- HYBRID: each element independently chooses AUTO or CUSTOM, e.g. own hook + AI subtitles + AI CTA.
Users can regenerate one element without changing the others. Regeneration creates a new version
and preserves the previous editable version.

### 12.7 Target workflow

1. Upload product video/images or enter product URL.
2. Analyse available product information with provenance.
3. Select AUTO, CUSTOM, or HYBRID content mode.
4. Generate or enter content; review assumptions and claims.
5. Select one of seven typography presets.
6. Customize fonts, colours, positions, and animations.
7. Preview the complete video with safe zones.
8. Render and export MP4; verify with ffprobe and visual frame checks.

### 12.8 Rendering architecture and feasibility

Canonical `TypographyDocument` JSON is the source of truth for preset, elements, layers, timing,
animation, safe zones, and content provenance. Renderer adapters declare supported effects and
fallbacks; unsupported effects must warn and degrade gracefully, never silently change meaning.

Current pipeline findings:
- Frozen MVP export uses FFmpeg `drawtext` with fixed hook/subtitle/CTA styling. It is proven and
  fast, but not sufficient alone for layered bubble shapes, gradients, pointer callouts, rich
  kinetic typography, or exact preview/export matching.
- FFmpeg ASS/libass can support styled timed subtitles, outlines, shadows, positioning, karaoke/
  word highlighting, and some transforms/clipping. It is a useful fallback for subtitle-heavy or
  low-cost renders, but complex bubble/sticker/callout layouts are cumbersome and preview matching
  requires a separate ASS preview path.
- Current Remotion composition is only a static hook/CTA proof with fixed clip timing; it is not
  yet the dashboard export path. React motion components are the best fit for shared preview/export
  visual parity across all seven presets, especially Bubble & Pop and Tech Commercial.
- Recommended next-version route: Remotion Player/components for preview and Remotion rendering for
  typography/motion, with FFmpeg retained for media normalization, concat, audio mix, final encode,
  and ffprobe verification. Keep an ASS/drawtext fallback for simple presets or renderer failure.
- Remotion licensing must be rechecked before commercial SaaS scale. At research time, individuals
  and companies up to three people may use the Free License commercially; larger organizations may
  need a Company License, including per-render automator pricing. No paid licence is activated by
  this blueprint.
- Fonts must be self-hosted with licence manifest. Prefer SIL Open Font License families with
  Bahasa Malaysia Latin/Unicode coverage and Noto fallback. Do not depend on runtime Google Fonts
  fetching for export determinism.

### 12.9 Data model additions

Future tables:
- `typography_presets`: id, slug, name, version, definition_json, status.
- `user_typography_styles`: owner_id/org_id, name, base_preset_id, definition_json, version,
  is_default, created_at, updated_at.
- `project_typography`: project_id, preset_id/version, user_style_id/version, document_json,
  safe_zone_profile, updated_at.
- `content_elements`: project_id, element_type, source_mode, text_json, timing_json, provenance_json,
  version, locked_by_user.
- `content_generations`: project_id, element_type, provider_adapter, input_snapshot, output_json,
  assumptions_json, cost_estimate, status, created_at.
- `font_assets`: family, weight, style, file_asset_id, licence, licence_file_asset_id, subsets,
  checksum.
- `render_proofs`: preset_id/version, output_asset_id, ffprobe_json, frame_checks_json, status.

### 12.10 Quality gates and implementation phases

No preset is complete until a sample rendered MP4 proof exists for that preset and passes ffprobe,
visual frame inspection, Bahasa Malaysia/Unicode text checks, safe-zone checks, Android playback,
and preview/export visual comparison.

Recommended phases after owner approval:
0. Spike: TypographyDocument schema, font manifest, one Dynamic Affiliate and one Bubble & Pop
   Remotion proof, ASS fallback comparison, render-time/memory measurement.
1. Preset engine: all seven presets, hook/subtitles/callouts/CTA components, safe zones, controls.
2. MY STYLES: private save/duplicate/edit/delete/default with versioning; requires persistence and
   tenant boundary before multi-user SaaS.
3. AI Auto Content: AUTO/CUSTOM/HYBRID element modes, structured generation, provenance/assumption
   review, per-element regeneration, provider adapters disabled by default.
4. Hardening: render queue/workers, caching, performance/memory limits, Android QA, licence audit,
   sample MP4 proof pack for all seven presets.
