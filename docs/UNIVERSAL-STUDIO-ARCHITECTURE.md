# Universal AI Video Production Studio — Architecture & Roadmap

Status: proposal only. The tested affiliate MVP remains unchanged until each phase is approved and tested.
No paid API, subscription, billing, or personal media in the public repository.

## 1. Existing MVP audit

Current stack: Next.js/React mobile dashboard, API routes for upload/render/file delivery,
FFmpeg export, Remotion composition, local `.data/` storage, three affiliate text templates.
Strengths: simple, free, product-safe crop/scale/overlay workflow, proven 1080x1920 MP4 render.
Limits: no database, no project persistence, no scene/character/world model, Remotion is not yet
the dashboard export path for uploaded clips, synchronous rendering, preview shows first clip only.

Decision: keep the affiliate MVP as `modules/affiliate` behaviourally unchanged. Add new modules
beside it behind shared project, asset, render-job, and provider-adapter interfaces.

## 2. Product modes

- Affiliate Mode: original footage/reference product is locked. Generative output may create
  backgrounds or presenter scenes only when the product layer remains original footage/image.
  Never regenerate logo, packaging, colour, label, or shape.
- Creative Mode: drama, zombie, horror, thriller, action, survival, comedy, parody, fantasy,
  sci-fi, documentary, 3D cartoon, animation, educational, cooking, fashion, UGC, POV,
  cinematic commercial, and product showcase.

## 3. Module architecture

```text
app/                         Next.js UI and API routes
modules/
  affiliate/                 existing tested workflow (do not break)
  scene-library/             genre/category presets and reusable scene recipes
  scene-builder/             storyboard, shots, timing, camera, dialogue, audio cues
  character-engine/          Character Bible, references, costume, voice profile
  world-engine/              location/environment/props/lighting/style locks
  style-presets/             visual style definitions and prompt fragments
  product-integrity/         product reference lock and QA checks
  project-templates/         reusable project/scene/edit templates
  export/                    aspect-ratio render profiles and job orchestration
providers/
  video/                     adapter interface; manual prompt export first
  image/                     storyboard/reference image adapters
  voice/                     TTS/voice adapters
  audio/                     BGM/SFX adapters
lib/
  db/                        schema, migrations, repositories
  jobs/                      render/generation job state machine
  assets/                    upload, checksum, media metadata
  prompts/                   provider-neutral prompt compiler
remotion/                    preview/composition renderer
workers/                     FFmpeg render worker (later; MVP stays synchronous)
```

Each engine owns its data model and UI panel. Engines communicate through project IDs,
scene IDs, asset IDs, and versioned JSON snapshots, not direct imports of each other's UI.

## 4. Universal Scene Library

Seed categories: drama, zombie, horror, thriller, action, survival, comedy, parody, fantasy,
sci-fi, documentary, 3d-cartoon, animation, educational, cooking, fashion, ugc, pov,
cinematic-commercial, product-showcase.

A scene recipe contains: category, title, purpose, default duration, shot pattern, camera
suggestions, lighting, audio mood, dialogue pattern, negative prompt, safety notes, and
provider-neutral prompt template. Recipes are data, not hard-coded screens.

## 5. Universal Scene Builder

Project -> Episode -> Scene -> Shot hierarchy.

Scene fields: title, location, time of day, duration, characters, world lock, style preset,
story beat, dialogue lines, voice-over, BGM cue, SFX cues, continuity notes.
Shot fields: order, duration, shot size, camera angle, camera movement, action, dialogue,
storyboard image asset, generated clip asset, provider prompt, seed/reference assets, status.

Features: visual storyboard cards, multi-shot scenes, drag/order sequencing, timing totals,
camera angle/movement pickers, dialogue/VO/BGM/SFX tracks, prompt export per shot/scene/project.
Prompt export is the free default; external generation is optional through adapters.

## 6. Character Consistency Engine

Character Bible: name, role, age range, face description, hair, body type, costume variants,
accessories, personality, speech style, voice profile, reference images, negative traits,
continuity rules, episode appearances. References are user-owned assets stored outside Git.
Consistency is enforced by prompt compilation + reference selection + QA checklist; no claim
that external generators guarantee identical faces.

## 7. World Consistency Engine

World Bible: location lock, environment description, era, props lock, colour palette, lighting,
weather, visual style, recurring set dressing, forbidden changes, reference images.
Scene inherits world defaults; overrides are explicit and versioned for continuity review.

## 8. Visual Style Presets

Presets: realistic-cinematic, iphone-pov, 3d-animated-cartoon, stylized-animation,
anime-inspired-original, documentary, commercial-advertising, fantasy, horror.
Each preset defines prompt fragments, camera language, lighting, colour, aspect defaults,
negative prompt, and export profile. Anime-inspired must remain original characters/designs.

## 9. Product Integrity

Product lock record: reference images, original footage, logo/packaging notes, exact colours,
dimensions, allowed transformations (crop/scale/background replacement around product),
forbidden transformations (regenerate/recolour/reshape/relable), QA checklist.
Affiliate render path stays FFmpeg/Remotion compositing of original media. Any generated scene
must composite the original product layer or be rejected in QA.

## 10. Reusable Project Templates

Template snapshot: mode, scenes, shots, characters, worlds, styles, prompts, dialogue,
audio cues, edit settings, export profile. Assets are referenced by ID/checksum, never copied
into the public repo. Templates can be cloned into a new project/episode.

## 11. Universal Export

Profiles: 9:16 1080x1920, 1:1 1080x1080, 16:9 1920x1080, MP4 H.264/AAC.
Export job records source snapshot, profile, renderer (FFmpeg/Remotion), status, output asset,
ffprobe verification, and error log. A render is only "done" after ffprobe verification.

## 12. Provider adapter architecture

```ts
interface VideoProviderAdapter {
  id: string;
  capabilities(): ProviderCapabilities;
  estimateCost(input: GenerationRequest): Promise<CostEstimate>;
  generate(input: GenerationRequest): Promise<GenerationJob>;
  poll(jobId: string): Promise<GenerationStatus>;
  cancel(jobId: string): Promise<void>;
}
```

Built-in free adapters first: `manual-prompt-export`, `local-ffmpeg`, `local-remotion`.
Paid/external adapters are disabled by default, require explicit user approval, show cost
estimate before generation, and never store API keys in the repo. Not all AI generation is free.

## 13. Database schema proposal

Start with SQLite for Codespaces/local single-user use; migrate to Postgres only if multi-user
hosting is approved. Media files stay in object/local storage; DB stores metadata only.

Tables:
- users(id, email, display_name, created_at)
- projects(id, owner_id, title, mode, status, created_at, updated_at)
- episodes(id, project_id, title, episode_no, synopsis, status)
- scene_recipes(id, category, title, recipe_json, version)
- scenes(id, episode_id, recipe_id, title, location, duration_ms, order_no, world_id, style_preset_id, notes)
- shots(id, scene_id, order_no, duration_ms, shot_size, camera_angle, camera_movement, action, prompt, negative_prompt, status)
- characters(id, project_id, name, bible_json, voice_profile_json)
- character_references(id, character_id, asset_id, reference_type, is_primary)
- worlds(id, project_id, name, bible_json)
- world_references(id, world_id, asset_id, reference_type)
- scene_characters(scene_id, character_id, costume_variant, continuity_notes)
- dialogue_lines(id, scene_id, shot_id, character_id, line_type, text, start_ms, duration_ms, voice_asset_id)
- audio_cues(id, scene_id, cue_type, asset_id, start_ms, duration_ms, volume_db, notes)
- assets(id, owner_id, kind, storage_key, mime_type, bytes, checksum, width, height, duration_ms, created_at)
- products(id, project_id, name, lock_json)
- product_references(id, product_id, asset_id, reference_type, is_primary)
- style_presets(id, slug, name, preset_json, version)
- project_templates(id, owner_id, title, mode, snapshot_json, version)
- generation_jobs(id, project_id, shot_id, provider_id, status, request_json, cost_estimate, external_job_id, output_asset_id, error)
- render_jobs(id, project_id, episode_id, profile, renderer, status, output_asset_id, probe_json, error)
- qa_checks(id, project_id, target_type, target_id, check_type, status, notes, checked_at)

Indexes: project owner/status, episode project/order, scene episode/order, shot scene/order,
jobs status/provider, assets checksum.

## 14. Roadmap

Phase 0 (done): affiliate MVP, FFmpeg MP4 proof, Remotion composition proof. No push without approval.
Phase 1: project persistence with SQLite, project/episode/scene/shot CRUD, aspect-ratio export profiles.
Phase 2: Scene Library seed data + Scene Builder storyboard/timing/camera/dialogue/audio cues.
Phase 3: Character Bible + World Bible + style presets + prompt compiler/export.
Phase 4: product-integrity QA, reusable templates, continuity checklist, Remotion preview from scenes.
Phase 5: provider adapters (manual export first), job queue, cost gate, optional external providers.
Phase 6: episodic workflow, batch export, analytics/QA reports, multi-user only if approved.

Each phase requires: tests, real MP4 proof when rendering changes, unfinished list, and no
claim of success without verification. Existing affiliate flow must pass its smoke test every phase.


## 15. Additional architecture requirements (2026-12-08)

### 15.1 AI Production Workflow Manager
Durable job queue for generation, render, transcription, QA, and export jobs.
States: queued, running, paused, retrying, failed, cancelled, completed.
Each job stores idempotency key, attempt count, checkpoint JSON, heartbeat, worker ID,
input snapshot, output asset, and error. Pause/resume/cancel are explicit user actions.
Recovery: stale running jobs return to queued after heartbeat timeout; completed steps are
not repeated when checkpoint outputs exist.

### 15.2 AI Camera Director
Shot-planning engine: shot size, framing, angle, lens feel, camera movement, subject blocking,
continuity of screen direction, cinematic pattern suggestions by genre/style. Output is editable
shot metadata + prompt fragments; user approval required before generation/render.

### 15.3 AI Voice & Sound Studio
Voice profiles, dialogue lines, emotion tags, pacing, pronunciation notes, lip-sync adapter
interface, Foley cues, ambient beds, BGM cues, loudness targets, and three-layer mix
(music + ambient + SFX). Voice cloning only with documented rights/consent.

### 15.4 Visual Style & Color Grading Presets
Style preset plus grade preset: palette, contrast, saturation, temperature, grain, vignette,
LUT reference where licensed. FFmpeg/Remotion export applies grade only to creative footage;
affiliate product layer remains colour-locked unless user explicitly approves a grade.

### 15.5 Content Calendar & Campaign Manager
Campaigns, publish calendar, platform targets, captions, hashtags, approval status, asset links.
No auto-posting without explicit approval and platform compliance check.

### 15.6 A/B Testing Lab
Variants for hook, CTA, thumbnail/cover, duration, caption. Records impressions/views/clicks/orders
only from user-entered or authorised platform data. No invented performance metrics.

### 15.7 Versioned Prompt Intelligence Library
Prompts are versioned records: purpose, provider-neutral text, provider variants, variables,
negative prompt, reference assets, success notes, failure notes, approved-by, version history.

### 15.8 Copyright, Licensing & Platform Compliance
Asset licence records, music licence source, model/provider terms snapshot, trademark/product
checks, platform policy checklist (TikTok/Shopee/YouTube/Meta), disclosure flags for AI content,
and export blocking warnings for unresolved rights.

### 15.9 Smart Render & Cost Manager
Usage limits per user/project/provider, cost estimate before paid generation, cost alerts,
free/local route preference, render cache by input checksum, and hard stop at budget cap.
Paid APIs remain disabled until explicit approval.

### 15.10 Plugin / Provider Adapter Architecture
Adapters for image, video, audio, voice, lip-sync, transcription, and storage providers.
Core engines depend on interfaces only. Provider secrets live server-side in secret storage,
never frontend or public repo. Each adapter declares capabilities, limits, cost model, and terms.

### 15.11 AI Director Memory
Approved creative decisions, successful prompts, rejected approaches, production lessons,
character/world continuity decisions, and QA outcomes. Memory is project-scoped by default;
cross-project reuse requires user approval.

### 15.12 Professional Editing Controls
Autosave drafts, undo/redo command log, project version snapshots, duplicate project/episode/scene,
preview renders, export history, trash/recovery for deleted items, and conflict-safe saves.

### 15.13 SaaS-Ready Architecture
Authentication, user isolation on every query, role permissions (owner/editor/viewer/admin),
private asset storage per user, signed URLs, audit log, rate limits, and tenant-aware schema.
Single-user Codespaces mode remains the default until SaaS hosting is approved.

## 16. Module boundaries and dependency map

```text
Mobile UI (Next.js)
  -> API layer (auth, validation, permissions)
    -> Creative engines (scene, character, world, camera, voice/sound, style)
      -> Prompt Intelligence + Director Memory
      -> Provider adapters (manual/local first; external optional)
    -> Workflow Manager (job queue, retry, pause/resume, recovery)
      -> Render engine (FFmpeg / Remotion workers)
      -> QA/compliance/cost checks
    -> Storage (DB metadata + private asset storage)
```

Rules: UI never calls providers directly. Creative engines never write files directly.
Render workers consume immutable job snapshots. Storage keys are user-scoped.
Frontend receives no API keys. Affiliate MVP remains isolated and must keep passing smoke tests.

## 17. Schema additions for SaaS/workflow

- organizations(id, name, created_at)
- memberships(org_id, user_id, role)
- project_versions(id, project_id, version_no, snapshot_json, created_by, created_at)
- edit_commands(id, project_id, user_id, command_json, undo_json, created_at)
- jobs(id, owner_id, project_id, job_type, status, idempotency_key, attempts, checkpoint_json, heartbeat_at, worker_id, input_json, output_asset_id, error)
- prompt_library(id, owner_id, title, purpose, version, prompt_text, negative_prompt, variables_json, status)
- prompt_versions(id, prompt_id, version, prompt_text, change_notes, created_by, created_at)
- director_memory(id, project_id, memory_type, title, body, source_job_id, approved_by, created_at)
- campaigns(id, owner_id, project_id, title, platform, status)
- calendar_items(id, campaign_id, asset_id, publish_at, caption, hashtags, approval_status)
- ab_tests(id, campaign_id, name, metric, status)
- ab_variants(id, test_id, asset_id, hook, cta, thumbnail_asset_id, duration_ms, results_json)
- licences(id, asset_id, licence_type, source, terms_url, proof_asset_id, expires_at)
- compliance_checks(id, project_id, platform, status, checklist_json, checked_at)
- usage_limits(id, owner_id, provider_id, monthly_cap, currency, alert_threshold)
- usage_events(id, owner_id, provider_id, job_id, units, estimated_cost, actual_cost, created_at)
- audit_log(id, owner_id, actor_id, action, target_type, target_id, metadata_json, created_at)

All tenant tables carry owner_id or org_id; asset storage keys begin with owner/org scope.
