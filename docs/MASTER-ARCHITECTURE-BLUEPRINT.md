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
Status: locally built and smoke-tested; not pushed without approval.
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
