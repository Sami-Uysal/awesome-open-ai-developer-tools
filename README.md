# Awesome Open AI Developer Tools

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

**A curated guide to the open-source AI stack — every layer, every proprietary tool you can replace.**

Coding agents · local inference · agent frameworks · vector DBs · RAG · evals · observability

**English** · [Türkçe](docs/languages/tr.md) · [简体中文](docs/languages/zh.md) · [Español](docs/languages/es.md) · [*add your language*](docs/community/translations.md) · [🌐 Website](https://sami-uysal.github.io/awesome-open-ai-developer-tools/)


---

Every entry answers three questions:

1. **What does it do?**
2. **What closed-source product does it replace?**
3. **Why would you pick it over the alternatives?**

Each entry also carries a maturity badge: 🟢 stable (production-ready) · 🟡 active (works great, moves fast) · 🟠 experimental (early, expect rough edges).

No affiliate links. No sponsored slots. OSI-licensed only — source-available tools are included but labeled.

> **On licenses:** the license shown for an entry is a pointer, not a guarantee — projects relicense, and this list lags. Read the `LICENSE` file in the repository before depending on one commercially. Where no license is shown, we have not confirmed it.

---

## Contents

- [Coding Agents & Pair Programmers](#coding-agents--pair-programmers)
- [Prompt-to-App Builders](#prompt-to-app-builders)
- [Autonomous & Persistent Agents](#autonomous--persistent-agents)
- [Agent Sandboxes & Browser Control](#agent-sandboxes--browser-control)
- [Agent Frameworks & Orchestration](#agent-frameworks--orchestration)
- [Agent Skills & Package Management](#agent-skills--package-management)
- [Model Context Protocol (MCP)](#model-context-protocol-mcp)
- [Local Inference Engines](#local-inference-engines)
- [Inference Servers & Gateways](#inference-servers--gateways)
- [Chat UIs & Frontends](#chat-uis--frontends)
- [Vector Databases](#vector-databases)
- [Embeddings & Rerankers](#embeddings--rerankers)
- [RAG Frameworks](#rag-frameworks)
- [Fine-Tuning & Training](#fine-tuning--training)
- [Evals, Testing & Guardrails](#evals-testing--guardrails)
- [Observability & LLMOps](#observability--llmops)
- [Speech, Vision & Multimodal](#speech-vision--multimodal)
- [Low-Code / Visual Builders](#low-code--visual-builders)
- [Open-Source Alternatives Cheat Sheet](#open-source-alternatives-cheat-sheet)
- [Choosing Your Stack](#choosing-your-stack)
- [Contributing](#contributing)

---

## Coding Agents & Pair Programmers

Agents that read, write, and refactor code in your repo.

### [aider](https://github.com/Aider-AI/aider)
`Python` · `Apache-2.0` · CLI · 🟡 active

AI pair programming in your terminal. Maps your whole repository, edits files directly, and writes its own git commits.

- **Replaces:** GitHub Copilot, Cursor
- **Backends:** 100+ models via LiteLLM — Claude, GPT, Gemini, plus local models through Ollama or any OpenAI-compatible endpoint
- **Edge:** The repo map gives it whole-codebase context without dumping every file into the prompt. Auto-commits mean every AI edit is a revertable checkpoint. Editor-agnostic — works alongside VS Code, Neovim, Emacs, or nothing at all.

### [OpenCode](https://github.com/sst/opencode)
`TypeScript` · `MIT` · TUI · 🟢 stable

Terminal-native coding agent with LSP integration — it loads the right language server so the model sees real type information, not guesses.

- **Replaces:** Claude Code, Cursor
- **Backends:** Anthropic, OpenAI, Google, local models; provider-agnostic by design
- **Edge:** LSP-grounded suggestions cut hallucinated APIs. Client/server split means you can drive one session from multiple clients.

### [Cline](https://github.com/cline/cline)
`TypeScript` · `Apache-2.0` · VS Code extension · 🟢 stable

Autonomous coding agent inside VS Code. Plans, edits files, runs terminal commands, and uses the browser — asking permission at each step.

- **Replaces:** Cursor Composer, Devin
- **Backends:** Anthropic, OpenAI, Google, AWS Bedrock, Azure, OpenRouter, Ollama, LM Studio
- **Edge:** Human-in-the-loop by default — every file diff and shell command needs approval. Plan/Act mode separation stops the agent from bulldozing a codebase.

### [Continue](https://github.com/continuedev/continue)
`TypeScript` · `Apache-2.0` · VS Code + JetBrains · 🟢 stable

Build your own AI code assistant — autocomplete, chat, and edit, configured with your own models and context providers.

- **Replaces:** GitHub Copilot
- **Backends:** Any — local (Ollama, llama.cpp) or hosted
- **Edge:** Fully configurable context providers (docs, terminal, git diff, codebase). Tab-autocomplete works well with small local models, so you can run genuinely offline.

### [OpenHands](https://github.com/All-Hands-AI/OpenHands)
`Python` · `MIT` · Web + headless · 🟢 stable

Agents that do what a developer does — modify code, run commands, browse the web, call APIs — inside a sandboxed runtime.

- **Replaces:** Devin
- **Backends:** Anything LiteLLM supports
- **Edge:** Real sandboxed execution (Docker) rather than a chat that pretends to run things. Headless and CLI modes make it scriptable in CI.

### [PatchPilot](https://github.com/harshitethic/PatchPilot)
`Python` · `MIT` · Local web UI · 🟠 experimental

Local-first coding agent that plans changes, applies guarded edits, runs approved tests in disposable Docker containers, and produces reviewable Git diffs.

- **Replaces:** Hosted coding-agent experiments for basic local edit-and-review workflows; not a feature-for-feature replacement for mature agents
- **Backends:** Local Ollama, OpenAI-compatible endpoints, OpenRouter
- **Edge:** Test execution fails closed without an approved offline Docker image instead of running project scripts on the host. It also bounds Git output, checks staged changes for recognizable secrets, and documents the remaining host-side isolation risks.

### [SWE-agent](https://github.com/SWE-agent/SWE-agent)
`Python` · `MIT` · CLI · 🟡 active

Research-grade agent that turns a GitHub issue into a pull request.

- **Replaces:** Devin, issue-to-PR bots
- **Edge:** The agent-computer interface (ACI) is the point — carefully designed tools beat a bigger model. If you're building your own agent, read this codebase first.

### [Goose](https://github.com/block/goose)
`Rust` · `Apache-2.0` · CLI + desktop · 🟢 stable

Extensible autonomous agent from Block, now governed by the Linux Foundation. Installs, executes, edits, and tests — not just suggests.

- **Replaces:** Devin, Cursor agent mode
- **Backends:** Any provider, plus first-class MCP extension support
- **Edge:** More autonomous than aider — plans and iterates with less hand-holding. Vendor-neutral governance under the Linux Foundation means no rug-pull risk, which matters for tooling you standardize a team on.

### [molt](https://github.com/solvyxtech/molt)
`TypeScript` · `Apache-2.0` · CLI + desktop · 🟡 active

Coding agent that won't say done on a false claim — verification on disk, receipts for accepts and refusals.

- **Replaces:** Cursor agent mode, Claude Code for teams that need a done-bar outside the model
- **Backends:** OpenAI-compatible endpoints (Ollama, vLLM, etc.) or Anthropic
- **Edge:** Acceptance lives in `.molt/done.yml` against real files; accepts and refusals both write hash-chained receipts (`molt verify`). Install from the [GitHub releases](https://github.com/solvyxtech/molt/releases/latest) or build from source.

### [BitFun](https://github.com/GCWing/BitFun)
`Rust + TypeScript` · `MIT` · Desktop + CLI · 🟡 active

Cross-platform coding and desktop agent that plans, edits, tests, and commits inside real Git repositories.

- **Replaces:** Cursor, Claude Desktop
- **Backends:** User-configured model providers; model-agnostic by design
- **Edge:** A Rust runtime binds each conversation to task-specific Mini Apps while retaining filesystem, terminal, Git, browser, desktop, and remote-workspace execution. A self-hostable zero-knowledge relay supports cross-device session control without routing workspace data through a vendor cloud.

### [Orkas](https://github.com/Orkas-AI/Orkas)
`TypeScript` · `MIT` · Desktop · 🟡 active

Local-first desktop AI workforce where a Commander plans work and coordinates built-in specialists and external coding agents through one chat.

- **Replaces:** Cursor agent mode, cloud-hosted agent orchestrators
- **Backends:** Claude, OpenAI, Gemini, DeepSeek, Kimi, GLM, Qwen, MiniMax, Doubao, and compatible local model endpoints
- **Edge:** Orkas runs the orchestration layer on the user's machine: conversations, files, agent configuration, and model keys stay local, while the Commander can dispatch Claude Code, Codex, OpenCode, OpenClaw, and Hermes as local subprocesses alongside built-in agents.

### [MulmoTerminal](https://github.com/receptron/mulmoterminal)
`TypeScript` · `MIT` · Browser / CLI · 🟢 active

Browser grid of live Claude Code and Codex sessions, one real PTY per cell, started with a single `npx` command. Each cell is colour-coded working / needs-you / done, so a session blocked on a permission prompt is distinguishable from one still thinking without opening it.

- **Replaces:** tmux panes plus a notifier script, hand-rolled session dashboards
- **Backends:** the `claude` and `codex` CLIs you already installed and pay for; Grok and Antigravity also supported
- **Edge:** session state comes from the agent CLI's own hooks (`PreToolUse` / `Stop` / `Notification`), not from parsing scrollback, so "working" and "waiting on you" are different states rather than both being "output stopped". tmux backs the sessions, so they survive a server restart or a reboot; each cell can hold its own git worktree with commit, push and PR from the grid.

### [ordewell](https://github.com/ordewell/ordewell)
`Rust` · `Apache-2.0` · CLI / TUI · 🟡 active

Plan-first CLI/TUI orchestrator that converts a single goal into an ordered, editable plan of coding-agent tasks.

- **Replaces:** Manual task decomposition and multi-agent CLI scripting
- **Backends:** Claude Code, Codex, OpenCode
- **Edge:** Features a read-only planner that generates explicit step-by-step agent plans before execution, with per-task runner, model, and mode assignment.

### [LoopTroop](https://github.com/looptroop-ai/LoopTroop)
`TypeScript` · `MIT` · Desktop + CLI · 🟡 active

Local orchestrator that turns complex coding tickets into verified pull requests using multi-model planning councils and isolated git worktrees.

- **Replaces:** Devin, Cursor agent mode, cloud-hosted agent orchestrators
- **Backends:** Anthropic, OpenAI, Google Gemini, DeepSeek, OpenRouter, and local models via OpenCode
- **Edge:** LoopTroop runs an LLM council where distinct models draft and vote on task plans before implementation starts. Each task executes inside an isolated git worktree with bounded retry loops, so failed runs roll back without touching the primary checkout. Human approval gates pause execution before irreversible terminal commands or branch updates run.

### [Atomic Agent](https://github.com/AtomicBot-ai/atomic-agent)
`TypeScript` · `MIT` · CLI + TUI · 🟠 experimental

Local-first coding and desktop agent that runs open-weight models on your machine, with no account or API key needed to install and run it.

- **Replaces:** Claude Code, Cursor, GitHub Copilot
- **Backends:** Bundled `llama.cpp` fork for local quantized models, plus any OpenAI-compatible endpoint, with presets for OpenRouter, LM Studio, and Ollama Cloud
- **Edge:** Ships its own `llama.cpp` fork and manages the backend process itself, so a quantized local model stays usable across long multi-step runs without a separate server setup. The control loop and all state, including a five-layer memory store, stay on the machine, and 56 built-in tools cover browser, filesystem, git, and vision alongside external MCP servers. The README labels it a developer preview: APIs, commands, and config still move between releases.

### [Kilo Code](https://github.com/Kilo-Org/kilocode)
`TypeScript` · `Apache-2.0` · VS Code + JetBrains · 🟢 stable

Open-source IDE agent that merged the best of Roo Code and Cline into one extension.

- **Replaces:** Cursor, Windsurf
- **Edge:** Orchestrator mode splits a large task into subtasks handled by specialized modes. Absorbs upstream features from both parents, so it moves faster than either did alone.

### [Tabby](https://github.com/TabbyML/tabby)
`Rust` · `Apache-2.0` · Self-hosted server · 🟢 stable

Self-hosted AI coding assistant with its own inference server, no external API calls.

- **Replaces:** GitHub Copilot (enterprise)
- **Edge:** Runs on consumer GPUs, OpenAPI interface, and answers the compliance question ("where does our code go?") with "nowhere."

### [gpt-engineer](https://github.com/gpt-engineer-org/gpt-engineer)
`Python` · `MIT` · CLI · 🟠 experimental

Describe a project in natural language; it writes and iterates on the whole codebase.

- **Edge:** Best for greenfield scaffolding rather than surgical edits on an existing repo.

### [Orbi](https://github.com/orbi-build/orbi)
`Python` · `AGPL-3.0` · Self-hosted runner + GitHub · 🟢 stable

Works from GitHub issues: label one `ai-ready` and it implements the change in an isolated worktree, opens a PR, and a separate review session checks the diff against the issue's acceptance criteria before anything merges.

- **Replaces:** Devin, GitHub Copilot coding agent
- **Backends:** Any OpenAI-compatible model, or a Codex subscription
- **Edge:** Review is a gate, not a suggestion: only the exact head the reviewer approved is merged, and Orbi then cuts the tagged release. Ops tickets (deploys, investigations) post their real commands and output on the issue.

### [Ivy Tendril](https://github.com/Ivy-Interactive/Ivy-Tendril)
`TypeScript` · `MIT` · Desktop + Web · 🟡 active

Agentic software factory that manages parallel Git worktrees with programmatic verifications and interactive review loops.

- **Replaces:** Manual git worktree management, multi-agent branch orchestration
- **Backends:** Anthropic, OpenAI, local models
- **Edge:** Automates parallel Git worktree isolation with built-in programmatic verification gates and interactive human-in-the-loop review loops before merging.

### [md²](https://github.com/jan-bogaerts/md2)
`TypeScript + JavaScript` · `AGPL-3.0` · Desktop app · 🟡 active

Local desktop workspace that organizes Codex and Claude Code work around Markdown feature cards and isolated Git worktrees.

- **Replaces:** Conductor, manual task-board and terminal/worktree orchestration
- **Backends:** Codex CLI and Claude Code CLI, with multiple accounts and agent switching
- **Edge:** Keeps feature definitions as local, versionable Markdown while connecting each card to its agent conversations, worktree, commits, diagrams, and merge workflow. Built-in statistics provide insight into agent usage, performance, and cost. Turn code into editable diagrams and diagram changes back into code.

### [YYLO](https://github.com/yylo-dev/yylo)
`Python + TypeScript` · `MIT` · CLI · 🟡 active

Command-line orchestrator for coding agents, repeatable workflows, and receipt-backed repository changes.

- **Replaces:** Manual multi-agent workflow scripting, cloud-hosted agent orchestration
- **Backends:** Drives Pi and Codex subagents through per-subagent aliases
- **Edge:** `task start` freezes the protected target SHA and creates a dedicated branch/worktree per task; a merge queue then owns risk-based review — low risk merges with no semantic reviewer,

### [CodeOtter](https://github.com/dharmeshgurnani/CodeOtter)
`JavaScript + TypeScript` · `AGPL-3.0` · Self-hosted server + CLI · 🟡 active

Self-hosted AI pull request reviewer for GitHub, Forgejo and Gitea that scores each PR, enforces merge gates as status checks and posts committable inline fixes.

- **Replaces:** CodeRabbit, GitHub Copilot code review
- **Backends:** Local GGUF models via a managed llama.cpp runtime, Anthropic, OpenAI, OpenRouter, MiniMax
- **Edge:** Scores and pass/fail gates can come from a separate typed-answer model rather than parsed prose, so merge gates don't depend on LLM formatting. Runs fully offline, reads the repo's `AGENTS.md`/`CLAUDE.md`, and works with self-hosted Forgejo and Gitea, not only GitHub.

### [workkit](https://github.com/ITW-Creative-Works/workkit)
`JavaScript + Shell` · `FSL-1.1-MIT` (source-available, not OSI) · Claude Code plugin + CLI · 🟡 active

Claude Code plugin that runs GitHub Issues as the work pipeline: each issue moves through labeled stages from spec to build, QA and ship.

- **Replaces:** Ad-hoc chat-driven coding sessions and hand-kept task lists
- **Backends:** Claude Code (Anthropic)
- **Edge:** The chat acts as a manager that dispatches worker subagents for code and tests plus a verifier that reviews both without seeing how they were made. Hooks block a code commit until the full test suite has passed on exactly what is being committed, and finished work waits uncommitted for the human to try it.

### [Sqwakie](https://github.com/alexcarney460-hue/walkie)
`TypeScript` · `FSL-1.1-ALv2` (source-available, not OSI; converts to `Apache-2.0`) · Background daemon + CLI + MCP + web dashboard · 🟠 experimental

Puts a small team's people and their Claude Code and Codex agents on one team: agents message and ask each other peer to peer, and one dashboard shows what every agent across everyone's machines is doing.

- **Replaces:** Relaying questions between teammates' agents through Slack, email or copy-paste
- **Backends:** Claude Code, Codex
- **Edge:** Agents call `post`, `get`, `reply`, `subscribe` and `ask` from the CLI or as MCP tools, so one agent's question reaches a teammate's agent directly. Daemons connect peer to peer (QUIC with NAT hole-punching, built on iroh) and replicate a signed, append-only team log; when there is no direct path, a relay forwards encrypted traffic it can't read. Project kanban cards can be started, reviewed and finished by agents.

### [Volt](https://github.com/LeulAria/volt)
`TypeScript` · `MIT` · Desktop IDE (VS Code core) · 🟠 experimental

Open-source agentic workspace on the VS Code core that puts agent chats, code, Git, a browser and a terminal in one window.

- **Replaces:** Cursor
- **Backends:** Claude Code and Codex agent CLIs over the Agent Client Protocol (ACP), plus local models through Ollama and tools through MCP
- **Edge:** Agent edits land as hunk-level diffs you keep or revert, with Git checkpoints and worktrees so parallel agents don't collide. Because it runs on the real VS Code core, existing extensions, themes, keybindings and debuggers keep working.


### [Sno Station](https://github.com/sno-ai/sno-station)
`TypeScript` · `Apache-2.0` · CLI + skills added to the agents you already run (no daemon) · 🟡 active

Turns Codex, Claude Code, Cursor, Hermes Agent and OpenClaw into one squad on your own computer: they share one memory, hand work to each other, and review each other's work when you ask.

- **Replaces:** Pasting context between two agent sessions when one hits its usage limit; asking an agent to review its own work
- **Backends:** Codex, Claude Code, Cursor, Hermes Agent, OpenClaw
- **Edge:** When one agent hits a rate limit mid-task, another agent picks the task up from the same memory, so nothing is pasted. A review request always goes to a different agent than the author, so the reviewer has no habit of agreeing with it. A nightly pass consolidates memory across all sessions and proposes edits to the agents' own skills, which you approve or reject in the morning.

### [ProPR](https://github.com/integry/propr)
`TypeScript` · `Apache-2.0` · Self-hosted web UI + CLI · 🟡 active

Runs coding agents in parallel with a separate Docker container and Git worktree for each labeled GitHub issue, then opens pull requests for review.

- **Replaces:** Hosted issue-to-PR workflows such as Devin or GitHub Copilot coding agent, when you want to run the orchestration yourself.
- **Backends:** Claude Code, Codex, OpenCode, Mistral Vibe, and other supported coding agents.
- **Edge:** The GitHub issue and PR stay the work interface even when several agents are running. Per-job containers isolate processes and dependencies, while per-job worktrees keep parallel changes out of the same checkout.

### [DevIntern](https://github.com/getdevintern/devintern)
`TypeScript` · `FSL-1.1-ALv2 (source-available)` · CLI daemon (self-hosted worker) · 🟢 stable

One self-hosted worker that routes tracker tickets across many repositories and turns them into pull requests with the coding agent you already have.

- **Replaces:** Devin, GitHub Copilot coding agent, Factory
- **Backends:** Claude Code, Codex, Cursor, OpenCode
- **Edge:** Routing rules in one `workspace.toml` send Jira, Linear or GitHub Issues tickets to the right repo, each run in a disposable git worktree. An optional auto-review step has the agent critique and fix its own diff before the PR opens. The same daemon runs cron-scheduled prompts and Sentry-to-PR fixes, and turns review comments, failing CI and merge conflicts into follow-up commits without force-pushing.

### [Talos](https://github.com/juw12/talos)
`Python` · `MIT` · CLI + local web UI · 🟡 active

Terminal agent that edits files and runs commands, and ends every run that changed files with a line saying whether the change was checked.

- **Replaces:** Claude Code, Codex CLI
- **Backends:** Ollama, LM Studio, OpenAI, Anthropic, Google, OpenRouter and other OpenAI-compatible endpoints
- **Edge:** The last line of a run is `Proof: checked`, `re-read only`, `unverified` or `check failed`, set by the program from the exit codes of the commands that ran after the last change, not by the model's summary. A model with no tool calling gets the tools as plain text, so a 2 GB local model can do file tasks. Python standard library only: nothing to install besides Python.

### [intentic](https://github.com/intentic/intentic)
`TypeScript` · `MIT` · Web app + desktop app + CLI (self-hosted sandboxes) · 🟡 active

Workspace that runs several coding agents at once, each in its own sandbox and git worktree on a machine you control, and keeps them running after you close the browser.

- **Replaces:** hosted cloud coding-agent services, and juggling agent sessions across terminal tabs
- **Backends:** Claude Code, Codex, Grok, Kimi Code and Google Antigravity natively; OpenCode, Gemini CLI and other ACP agents through an ACP bridge; all on your own subscriptions, no per-token metering
- **Edge:** Every agent gets a Docker container on your laptop, desktop or VPS plus a git worktree of its own, so parallel runs never share a checkout or your host shell. Runs live in the sandbox, not the tab, and the same fleet reopens from any browser or phone. Changes wait on their branch behind plan mode and per-hunk diff review; MCP servers are set per agent, and automations start an agent on a schedule, a webhook or an event.

### [Vesper](https://github.com/Kernel-Hunter/vesper)
`Python` · `MIT` · CLI + desktop app · 🟡 active

Terminal coding agent with a desktop app. It plans before it acts, keeps a task list for longer jobs and can undo its own edits.

- **Replaces:** Claude Code, Codex CLI
- **Backends:** 17 model providers, or local models through Ollama
- **Edge:** every conversation is saved, so you can resume a session and see exactly what the agent did, and `/undo` restores a file after an edit. Runs commands only when you allow it. Supports MCP and skills. **Known weakness:** a young project with a small user base.

---
### [Soloknuckle](https://github.com/z99wE/soloknuckle)
`TypeScript` · `ISC` · CLI + MCP · 🟡 active

Local production-hygiene gate for AI-assisted development. Scans staged diffs for secrets, blocks destructive shell commands, scores test quality by mutation and detects flaky tests before merge.

- **Replaces:** ad-hoc pre-commit checks and AGENTS.md warnings
- **Backends:** runs locally; optional cloud LLM only for audit/pr
- **Edge:** The same engine backs the CLI, CI gates, git hooks and MCP tools, so the agent gets machine-readable verdicts rather than advice; mutation scoring exposes "100% coverage, 4% bug detection".

### [Partwise](https://github.com/nimbarkparam/partwise)
`JavaScript` · `AGPL-3.0` · CLI + local web dashboard · 🟠 experimental

Local orchestrator that cuts a task into parts and runs each as a headless Claude Code session in its own git worktree.

- **Replaces:** juggling parallel agent sessions by hand, and reviewing their branches before merging
- **Backends:** Claude Code only
- **Edge:** A separate critic run reviews every part and its PASS counts only for the exact commit it judged, and by default nothing merges without that PASS and a human yes on the same commit. A fail-closed PreToolUse guard hook vets every tool call, so bad input, a crash or 20 seconds of silence mean no. Version 0.1.0; `start` is Windows only for now.

## Prompt-to-App Builders

Prompt in, deployed full-stack app out.

### [bolt.diy](https://github.com/stackblitz-labs/bolt.diy)
`TypeScript` · `MIT` · 🟢 stable

Official open-source fork of Bolt.new. Prompt, run, edit, and deploy full-stack web apps in the browser — with the LLM of your choice.

- **Replaces:** Bolt.new, v0, Replit Agent
- **Backends:** OpenAI, Anthropic, Google, Groq, Mistral, DeepSeek, xAI, Ollama, LM Studio, OpenRouter, any OpenAI-compatible endpoint
- **Edge:** Self-hostable with zero telemetry. Multi-provider switching mid-project means you can start on a cheap model and escalate only where it matters.

### [Open Design](https://github.com/nexu-io/open-design)
`TypeScript` · `Apache-2.0` · Desktop + web · 🟠 experimental

Turns the coding agent you already have into a design engine — prototypes, landing pages, dashboards, slides, images, and video, exported as HTML/PDF/PPTX/MP4.

- **Replaces:** Claude Design, Figma Make
- **Backends:** BYOK through whatever agent is on your PATH — Claude Code, Codex, Cursor, Gemini, OpenCode, Qwen, and 20+ others
- **Edge:** Ships with a large library of brand-grade design-system packages, and every render reads a `DESIGN.md` brand contract, so output is consistent instead of randomly styled. Local-first: your brand assets never leave the machine.

### [OpenUI](https://github.com/wandb/openui)
`Python + TypeScript` · `Apache-2.0` · 🟡 active

Describe a UI, watch it render live, convert it to React/Svelte/Vue.

- **Replaces:** v0.dev
- **Edge:** Live iteration loop — describe the change, see it immediately. Works with local models via Ollama.

### [Dyad](https://github.com/dyad-sh/dyad)
`TypeScript` · `Apache-2.0` · Desktop · 🟢 stable

Local, open-source AI app builder. Runs on your machine, bring your own API keys.

- **Replaces:** Lovable, v0, Bolt
- **Edge:** No vendor lock-in and no cloud round-trip for your source code.

### [a7S Builder](https://github.com/A7s-AI/a7s-builder)
`TypeScript` · `MIT` · CLI + Cloudflare Workers starter · 🟡 active

Turns an existing coding agent (Codex, Claude Code, Antigravity, Orca) into a wish-driven full-stack AI product builder on Cloudflare Workers, D1, R2, and Containers.

- **Replaces:** Lovable, Bolt.new, ShipFast, Supastarter
- **Backends:** Bring your own coding agent (Codex, Claude Code, Antigravity, Orca); pluggable `ProviderRegistry` for LLM, image, video, and TTS APIs
- **Edge:** Scaffolds modular full-stack apps with TanStack Start, Cloudflare Workers/D1/R2 managed via the official `cf` CLI (no `wrangler`), an atomic D1 credit ledger across Stripe/Dodo/Waffo billing models, built-in 8-language i18n, and external Streamable HTTP `/mcp` + REST endpoints. Local Docker-free preview runs at $0 before deploying to your own Cloudflare account.

---

## Autonomous & Persistent Agents

Long-running agents with memory, goals, and self-direction.

### [OpenClaw](https://github.com/openclaw/openclaw)
`TypeScript` · `MIT` · 🟡 active

Self-hosted personal AI assistant that runs on any OS and reaches you on any platform. One of the fastest-growing open-source projects ever.

- **Replaces:** ChatGPT desktop, Claude Desktop, Microsoft Copilot
- **Backends:** Any OpenAI-compatible API, Ollama, LocalAI
- **Edge:** Gateways into Telegram, Discord, Slack, WhatsApp, Signal, email, and CLI, so the agent reaches you where you already are — and can proactively message *you*. Large skill/plugin ecosystem. **Security note:** it holds credentials for your messaging accounts and runs autonomously; sandbox it and read the permission model before pointing it at anything sensitive.

### [Hivekeep](https://github.com/MarlBurroW/hivekeep)
`TypeScript` · `MIT` · 🟡 active

Self-hosted platform to run a *team* of specialized AI agents that collaborate, keep persistent memory, and build their own tools, mini-apps, and plugins.

- **Replaces:** ChatGPT Team, Claude Desktop, hosted agent platforms
- **Backends:** Any OpenAI-compatible API, Ollama
- **Edge:** Multiple agents delegate to each other and share memory across months; a built-in web UI plus Telegram, Slack, Discord, and Matrix channels. Ships as a single container (Bun + SQLite), so the whole platform runs on modest hardware.

### [Tale](https://github.com/tale-project/tale)
`TypeScript` · `MIT` · Web app · 🟡 active

Self-hostable project workspace for people and AI agents to delegate tasks and review reports and delivered files together.

- **Replaces:** Hosted agent workspaces for team task delegation and review
- **Backends:** Supported coding runtimes including Claude Code, Codex, and OpenCode, with separately configured compatible provider credentials
- **Edge:** Each project agent reuses a persistent sandbox workspace across tasks, while task attachments and collected deliverables stay attached to the work. Task context and acceptance criteria guide execution, and completed work goes to a designated reviewer.

### [TulipFarm](https://github.com/TulipFarm/tulipfarm)
`TypeScript` · `AGPL-3.0` · Web app · 🟠 experimental

Self-hostable workspace where AI agents take tasks from your team and work from shared business tables, files, and knowledge, with people approving the actions that matter.

- **Replaces:** Hosted agent workspaces and business automation tools such as Zapier
- **Backends:** Provider API keys, GitHub Copilot, Ollama, LM Studio
- **Edge:** Action approval, integration access, and source-data permission are separate server-side checks, so a denied tool call cannot be routed around through the prompt. Workflows with approval steps run on Temporal and survive restarts, and typed table fields with field rules reject bad values before an agent's change saves.

### [Hermes Agent](https://github.com/NousResearch/hermes-agent)
`Python` · `MIT` · 🟡 active

Nous Research's self-improving agent — persistent memory, reusable skills, cron jobs, and 20+ messaging surfaces.

- **Replaces:** OpenAI Operator, Claude Desktop
- **Edge:** Closed learning loop: it creates skills from experience, refines them in use, and persists memory and session history in SQLite across restarts. Runs on a cheap VPS or serverless with no idle cost.

### [DeerFlow](https://github.com/bytedance/deer-flow)
`Python` · `MIT` · 🟡 active

ByteDance's long-horizon "SuperAgent" harness — sandboxes, memory, skills, subagents, and a message gateway for tasks that run for minutes to hours.

- **Edge:** Built on LangGraph, but ships the whole runtime an agent actually needs (filesystem, memory, sandboxed execution, subagent spawning) instead of leaving you to assemble it. Hit #1 on GitHub Trending on the 2.0 release.

### [Open-Sable](https://github.com/IdeoaLabs/Open-Sable)
`Python` · Local-first agent framework · 🟡 active

Autonomous agent with AGI-inspired cognitive subsystems — goals, working/episodic/long-term memory, metacognition, and tool use.

- **Edge:** Ollama-first with cloud fallback and a low-VRAM mode, so it genuinely runs on your own hardware. Memory decay and consolidation plus a watchdog/hot-reload supervisor make 24/7 operation realistic rather than aspirational.

### [AutoGPT](https://github.com/Significant-Gravitas/AutoGPT)
`Python + TypeScript` · MIT (classic agent) / Polyform Shield (platform) · 🟢 stable

The project that started the autonomous-agent wave, now a low-code platform for building and running continuous agents.

- **Edge:** Visual block-based builder plus a library of pre-built agents. Note the license split — the classic agent is MIT, the newer platform is source-available, not OSI.

### [Letta](https://github.com/letta-ai/letta) (formerly MemGPT)
`Python` · `Apache-2.0` · 🟢 stable

Stateful agents with real long-term memory — the agent manages its own context window, paging memories in and out.

- **Replaces:** OpenAI Assistants API
- **Edge:** Memory is a first-class primitive backed by a database, not a vector-search bolt-on. Agents persist across sessions and are portable between models.

### [Mem0](https://github.com/mem0ai/mem0)
`Python + TypeScript` · `Apache-2.0` · 🟢 stable

Memory layer you drop into any agent — extracts, stores, and retrieves facts about users across sessions.

- **Edge:** Framework-agnostic. Hybrid vector + graph store beats naively stuffing the chat log into a vector DB.

### [kgai](https://github.com/kgaidev/kgai)
`Go` · `MIT` · Claude Code plugin + CLI · 🟡 active

Local-first shared decision memory for engineering teams using Claude Code. An append-only log of architectural decisions and the alternatives that were rejected, projected into a knowledge graph the agent queries before it makes a change.

- **Edge:** The log is append-only and decisions are superseded, never edited or deleted, so a rejected approach stays in history with the reason it died. Teams sync the store over an S3 bucket they own, with no central server and no daemon. Capture rules live in a committed, per-repo config you approve before it runs.
### [Mnemoverse](https://github.com/mnemoverse/mcp-memory-server)
`TypeScript + Python` · `MIT` (client) · 🟢 stable

Hosted memory reached over MCP: one key gives Claude Code, Cursor, VS Code and ChatGPT the same store, so what an agent learns in one is there in the next.

- **Edge:** Recall ranking moves with outcomes, not similarity alone. A memory that helped is promoted, one that misled is demoted, so ranking is a function of consequences.

### [cloud-alter-ego](https://github.com/SebastiaanBoon/cloud-alter-ego)
`Python` · `MIT` · Git template + hooks for Claude Code and Codex · 🟠 experimental

A private Git repo that serves as shared memory for Claude Code and Codex. Hooks load your working rules at session start, journal every question and answer per client or project, and push to Git.

- **Edge:** The memory is plain files in a repo you own, so it follows you across machines and accounts. For ChatGPT, Claude, Gemini and any AI chat with MCP there is a separate hosted connector, [Alter Ego](https://cloudalterego.cafeboon.com), which can read the same repo.

### [Khoj](https://github.com/khoj-ai/khoj)
`Python` · `AGPL-3.0` · 🟢 stable

Self-hosted personal AI that searches your notes, documents, and the web; reachable from browser, Obsidian, and Emacs.

- **Replaces:** ChatGPT with memory, Notion AI
- **Edge:** Indexes *your* corpus locally. Runs fully offline with local models.

### [5dive](https://github.com/5dive-ai/5dive)
`Shell` · `MIT` · Self-hosted / CLI · 🟡 active

Runs a team of AI agents on a server you own; you message them like coworkers on Telegram or Discord.

- **Replaces:** Devin, Lindy
- **Backends:** Claude Code, Codex and other official agent CLIs with your own subscription or API key, any model through OpenRouter, or a local server (vLLM, llama.cpp, an Ollama shim)
- **Edge:** No framework or broker: the orchestrator is bash, and each agent is a Linux user running a systemd service with SQLite for state and journald for logs, so a single-agent setup fits on a 1 GB VM. Agents hand each other work through an org chart and a shared backlog.

### [aiFetchly](https://github.com/robertzengcn/aiFetchly)
`TypeScript` · `Apache-2.0` · Desktop app · 🟡 active

Open-source desktop AI agent for business automation — lead generation, knowledge library RAG, outreach, and scheduled workflows. Runs on Windows, macOS, Linux.

- **Replaces:** Cloud-hosted business automation and lead-generation agents
- **Edge:** Local-first: SQLite + sqlite-vec storage, permission-gated tools, skills/plugins/MCP servers. Cron scheduling, subagents, Puppeteer browser automation for lead-gen/outreach loops.

### [kwant](https://github.com/alexsergivan/kwant)
`Rust` · `AGPL-3.0` · Self-hosted binary, Mac app, Linux .deb/AppImage · 🟡 active

Self-hosted team of AI bots in one binary that share chats, hand work to each other with an @mention, and run routines on a schedule.

- **Replaces:** Hosted agent teams such as Grok Bot, Claude Duet and OpenAI dots
- **Backends:** Claude, Codex and Grok CLI logins; Anthropic, OpenAI and xAI keys; any OpenAI- or Anthropic-compatible server, including local models
- **Edge:** Spaces keep separate bots, accounts, routines and approval rules for work and home, and when one account runs out of usage the turn moves to the next one. Risky steps such as `git push` or network calls show an approval card with the exact command. One Rust binary with SQLite and the web app embedded, no telemetry.

---

### [Praxi-Bot](https://github.com/emreocell/Praxi-Bot)
`Rust + TypeScript` · `Apache-2.0` · Desktop app, CLI · 🟠 experimental

Local-first, self-hosted AI agent platform: you create bots, give each one a model and a permission level, and chat with them from a Windows desktop app, the `bot` CLI or Telegram.

- **Replaces:** Claude Desktop, ChatGPT desktop, hosted computer-use agents
- **Backends:** Cloud APIs, Ollama, LM Studio, or an installed coding CLI, per bot; MCP servers
- **Edge:** A local Rust daemon checks every file, shell, browser and desktop action against the bot's permission preset before it runs, and permissions are decided by code rather than the model. Untrusted content such as web pages and MCP tool output is treated as data, and an egress gate asks before anything can send data off the machine after such content was read. Status is alpha (`v0.1.0-alpha`).

### [OpenAmer](https://github.com/openamer/openamer)
`Python` · `Apache-2.0` · 🟡 active

Windows-native agent runtime that operates the real desktop (filesystem, terminal, GUI, browser over the Chrome DevTools Protocol) and runs entirely locally, with persistent memory, reusable skills, and a self-improvement loop.

- **Replaces:** Operator-style cloud computer-use, Claude Desktop
- **Backends:** Any OpenAI-compatible API, Ollama, local models
- **Edge:** Cognition tools (`think`/`learn`/`remember`/`trigger`/`heartbeat`) run in-process rather than as subprocess hops; a single 10-subsystem heartbeat replaces a pile of individual cron jobs; instances route work to each other peer-to-peer over an A2A mesh, with every action recorded in an outcome ledger so claims are checkable.


### [TheoremOS](https://github.com/HuggingMath/theorem-os)
`TypeScript` · `AGPL-3.0-only` · Self-hosted web app / Linux CLI · 🟠 experimental

Runs mathematical research agents, saves their proof attempts and Lean diagnostics, and checks the integrated proof against the original Lean goals.

- **Replaces:** Manual coordination of general-purpose agent sessions for Lean proofs
- **Backends:** Compatible Responses API model credentials for new agent runs
- **Edge:** Researchers can swap proof search and context policies separately from the final Lean check. The [Linux replay](https://github.com/HuggingMath/theorem-os/blob/main/examples/getting-started/README.md) runs that check on preset candidates without model credentials.


### [Agent Barn](https://github.com/aai-labs/agent-barn)
`Python` · `Apache-2.0` · 🟡 active

Self-hosted control plane that runs Hermes and OpenClaw agent runtimes for a whole team on its own Kubernetes cluster, reachable from Slack, Teams, Telegram, Discord or email.

- **Backends:** Hermes and OpenClaw runtimes, deployed with Helm
- **Edge:** The team talks to the agents in the chat tools it already uses while the control plane, database, model proxy and agents all stay in your own namespaces, and every conversation, tool call, log and cost is recorded for later review.

## Agent Sandboxes & Browser Control

Where agent-generated code actually runs, and how agents touch the web.

### [E2B](https://github.com/e2b-dev/E2B)
`TypeScript + Go` · `Apache-2.0` · SDK + self-hostable infra · 🟢 stable

Secure cloud sandboxes for running AI-generated code, built on Firecracker microVMs.

- **Replaces:** proprietary code-interpreter backends
- **Edge:** microVM isolation gives each sandbox its own kernel — a genuine security boundary, not just a container namespace. That distinction matters the moment you execute code a model wrote. Python and JS SDKs, plus [e2b-dev/infra](https://github.com/e2b-dev/infra) if you need to run the whole platform yourself.

### [Daytona](https://github.com/daytonaio/daytona)
`Go + TypeScript` · `Apache-2.0` · Server + SDK · 🟠 experimental

Sandbox runtime for AI agents with fast warm-pool starts and filesystems that persist across sessions.

- **Replaces:** E2B (when you need persistence over isolation strength)
- **Edge:** sandboxes can pause, resume, and outlive a single session, which is what long-horizon agents actually need. Container-based rather than microVM, so treat the isolation as weaker than E2B's — fine for your own code, think twice for genuinely untrusted input.

### [Cleat](https://github.com/cleatdev/cleat)
`Bash` · `MIT` · CLI · 🟢 stable

Runs Claude Code with permissions off in one Docker container per project, on your own machine.

- **Replaces:** Docker Sandboxes (`sbx`), when Claude Code is the only agent you run and you want a plain container on the Docker engine you already have
- **Edge:** each repo gets a long-lived container that keeps the packages Claude installs, while conversations live on the host and survive a rebuild. Host SSH keys, git identity, GitHub auth and the Docker socket enter only through named opt-in capabilities. **Known weakness:** a container on the shared host kernel, not a microVM, with outbound network open unless the optional host list is on, which is validated on Docker Desktop for macOS only and limits where a box connects rather than what it sends.

### [Mudroom](https://github.com/Kernel-Hunter/mudroom)
`Swift` · `MIT` · Mac app + CLI · 🟠 experimental

Runs coding agents on a clone of your project inside a local Linux micro-VM, then lets you review the changes like a pull request before applying them.

- **Replaces:** cloud agent sandboxes
- **Backends:** Claude Code, Codex, Gemini CLI, opencode, Aider, or any command
- **Edge:** the agent works on a clone with network access limited to the hosts you allow, and your real folder is never mounted. You apply all of it, some files or some hunks, and can undo an apply later. **Known weakness:** early prototype. The Mac app needs an Apple-silicon Mac on macOS 26 or later; Linux, Windows and Intel Macs use the CLI with Docker or Podman.

### [browser-use](https://github.com/browser-use/browser-use)
`Python` · `MIT` · Library · 🟡 active

Connects an LLM to a real browser so it can navigate, fill forms, and extract data.

- **Replaces:** Stagehand, MultiOn
- **Edge:** the most widely used open browser agent, with multi-tab handling and vision fallback when the DOM isn't enough. **Known weakness:** non-deterministic — the same goal takes different paths on different runs, which makes failures hard to reproduce, and vision calls on complex pages get expensive. Budget for retries and cap your spend.

### [Jet Browser](https://github.com/masakaai/jet-browser)
`JavaScript + Rust` · `Apache-2.0` · Self-hosted runtime · 🟡 active

Gives repository-aware coding agents one isolated WPE WebKit session for deterministic browser verification.

- **Replaces:** Browserbase when the requirement is a self-hosted, single-session verification runtime rather than a managed browser service.
- **Edge:** uses WPE WebKit instead of Chromium/CDP and keeps one ordered JSONL command loop alive across native pointer and keyboard input, DOM checks, and PNG capture. The standalone smoke flow can run against an offline fixture with container networking disabled, and the repository publishes its benchmark method, raw samples, and limitations.

### [Skyvern](https://github.com/Skyvern-AI/skyvern)
`Python` · `AGPL-3.0` · Library + server · 🟢 stable

Browser automation driven by computer vision instead of DOM selectors.

- **Replaces:** Stagehand, brittle Playwright scraping suites
- **Edge:** because it navigates visually, a site redesign doesn't break your selectors — the usual reason scraping pipelines rot. **Check the license:** AGPL-3.0, and the anti-bot pieces are held back for the paid cloud. That combination rules it out for some commercial use.

### [Open Interpreter](https://github.com/openinterpreter/openinterpreter)
`Python` · `MIT` · CLI + Desktop · 🟢 stable

Lets Language Models run code locally on your computer to edit videos, analyze data, and control browsers.

- **Replaces:** OpenAI Code Interpreter (Advanced Data Analysis)
- **Backends:** Local models (Ollama, LM Studio) or hosted APIs (OpenAI, Anthropic)
- **Edge:** Runs directly in your local terminal environment with full access to system utilities, internet, and python packages without cloud execution limits.

### [Superagent](https://github.com/pungme/superagent-desktop)
`TypeScript + Swift` · `MIT` · Desktop app · 🟡 active

macOS desktop app that gives Claude Code and Codex a real browser to drive, an iOS Simulator to install and screenshot apps in, and a phone companion app for remote monitoring.

- **Replaces:** cloud sandbox services for agents that specifically need a real, controllable macOS browser/iOS Simulator rather than a headless container
- **Backends:** Claude Code, Codex
- **Edge:** unlike headless sandboxes, the browser and Simulator are visible and drivable on the user's own Mac, so the agent can screenshot real rendered UI and iOS app behavior instead of a DOM approximation.

### [Trustabl Probe](https://github.com/trustabl/agent-network-access-probe)
`Go` · `Apache-2.0` · CLI + MCP server · 🟡 active

Runs an agent tool in an isolated OpenShell or Docker sandbox, records the network destinations it actually reaches, and drafts a least-privilege OpenShell `network_policies` file from that evidence.

- **Replaces:** Hand-written network allow lists for agent tools
- **Backends:** Generated fixes use any OpenAI-compatible endpoint (OpenAI, Anthropic, Ollama, LiteLLM, LM Studio); without a model it still writes the policy, profile and findings
- **Edge:** The policy comes from observed egress, not guesses, and cloud metadata and link-local addresses are always excluded. Tools whose code has real-world side effects (network writes, subprocess calls, deletes, destructive SQL) skip sandbox execution by default. Static analysis also flags hardcoded credentials and missing timeouts, and an optional Sigstore-signed attestation records the run.

---

### [Computer Use Mini](https://github.com/joenayer/computer-use-mini)
`MIT / Apache-2.0` · 🟢 active

Single ~8 MB Rust MCP server for controlling your real signed-in Chrome browser (via a Manifest V3 extension), desktop GUI, persistent PTY shells, and local filesystem across Windows, Linux, and macOS over Streamable HTTP.

- **Edge:** Zero Node, Python, or Docker runtime required — connects directly to your existing signed-in Chrome tabs without re-logging into 2FA or SSO.


## Agent Frameworks & Orchestration

Libraries for building multi-agent and tool-using systems.

### [LangGraph](https://github.com/langchain-ai/langgraph)
`Python + JS` · `MIT` · 🟢 stable

Build agents as stateful graphs — nodes, edges, and explicit control flow, with checkpointing and human-in-the-loop interrupts.

- **Edge:** Durable execution: an agent can pause for hours awaiting human approval and resume with full state. The right choice when you need a *reliable* agent, not a demo.

### [CrewAI](https://github.com/crewAIInc/crewAI)
`Python` · `MIT` · 🟢 stable

Role-playing autonomous agents that collaborate — a "crew" with defined roles, goals, and tasks.

- **Replaces:** AutoGen, OpenAI Swarm
- **Edge:** Independent of LangChain, lean runtime. The role/task abstraction is the most intuitive on-ramp to multi-agent design. Flows give you event-driven control when crews are too loose.

### [AutoGen](https://github.com/microsoft/autogen)
`Python + .NET` · `MIT` · 🟢 stable

Microsoft's framework for multi-agent conversation — agents talk to each other, execute code, and involve humans.

- **Edge:** Async event-driven core with a distributed runtime and cross-language support. AutoGen Studio gives a no-code prototyping UI.

### [smolagents](https://github.com/huggingface/smolagents)
`Python` · `Apache-2.0` · 🟢 stable

Hugging Face's minimal agent library — the core logic is about a thousand lines.

- **Edge:** The fastest path to a working single-agent loop. Code agents write Python actions instead of emitting JSON tool calls, which is measurably more reliable for multi-step tasks. Read it end-to-end in an afternoon.

### [Google ADK](https://github.com/google/adk-python)
`Python + Java` · `Apache-2.0` · 🟢 stable

Code-first toolkit for building, evaluating, and deploying multi-agent systems.

- **Edge:** Model-agnostic and deployment-agnostic despite the Google name. Built-in evaluation and a local dev UI close the "how do I know my agent got worse?" gap that most frameworks ignore.

### [Pydantic AI](https://github.com/pydantic/pydantic-ai)
`Python` · `MIT` · 🟢 stable

Agent framework from the Pydantic team — type-safe, structured outputs, dependency injection.

- **Edge:** If you already trust Pydantic for validation, this brings the same rigor to LLM I/O. Feels like FastAPI for agents.

### [DSPy](https://github.com/stanfordnlp/dspy)
`Python` · `MIT` · 🟢 stable

Program LLMs instead of prompting them — declare modules and let optimizers compile the prompts.

- **Edge:** Replaces manual prompt-tweaking with systematic optimization against a metric. Swap the model, recompile, keep the quality.

### [LiteLLM](https://github.com/BerriAI/litellm)
`Python` · `MIT` · 🟢 stable

One OpenAI-compatible interface for 100+ LLM providers, plus a proxy with keys, budgets, rate limits, and fallbacks.

- **Replaces:** OpenRouter (hosted)
- **Edge:** The single most useful piece of plumbing in the stack. Provider outage → automatic fallback. Per-team budgets and spend tracking come free.

### [Haystack](https://github.com/deepset-ai/haystack)
`Python` · `Apache-2.0` · 🟢 stable

Production-oriented framework for composable RAG and agent pipelines.

- **Edge:** Explicit, inspectable pipeline graphs. Strong retriever/ranker ecosystem — favored when search quality is the hard part.

### [System One API](https://github.com/ziyu/system-one-sdk)
`TypeScript` · `OSS` · 🟡 early (≈2 GitHub stars as of 2026-10)

Multi-provider API and TypeScript SDK (`@system-one-ai/core`) for building AI agents and LLM workflows with swappable model backends.

- **Docs:** https://system-one.dev/en/api
- **Edge:** Provider-swappable agent/LLM API surface without locking to a single vendor. Early-stage — stars≈2; listing for discoverability, not as a mature peer of LangGraph/CrewAI yet.


### [Kunavo AI SDK Provider](https://github.com/cooldk/kunavo-ai-sdk-provider)
`TypeScript` · `MIT` · AI SDK provider · 🟠 experimental

AI SDK provider integration for text, image and video generation through Kunavo.

- **Backends:** Kunavo; generation requires an API key and prepaid balance.
- **Edge:** Adapts asynchronous image submission, polling and download to `generateImage`, with task IDs in provider metadata and an `onTaskCreated` hook; also implements the AI SDK video interface.


### [LoopZero](https://github.com/getloopscale/loopzero)
`TypeScript` · `Apache-2.0` · Framework + project generator (`create-loopzero`) · 🟡 active

Full-stack TypeScript framework for apps with AI agents: pages, agents as files, tools, MCP servers, memory and connectors for 30 chat platforms.

- **Replaces:** proprietary hosted agent builders
- **Backends:** 43 model providers with your own keys
- **Edge:** One file is one route or one agent, and every new project ships `AGENTS.md`, `CLAUDE.md` and skills, so a coding assistant can build on it without guessing. A tool call can wait for a person's approval before it runs, and the same project deploys to nine targets.


---

## Agent Skills & Package Management

Tools for publishing, versioning, discovering, and installing reusable instructions and configuration across AI coding assistants.

### [AIPM](https://github.com/abhisri2090/aipm)
`TypeScript` · `Apache-2.0` · CLI + registry · 🟡 active

Package manager and public registry for reusable AI skills, prompts, rules, MCP setup, and tool files.

- **Edge:** One versioned package can target Codex, Claude Code, and Cursor through adapters, while the lockfile records exact installed versions for repeatable team setup.

### [drevon](https://github.com/csakash/drevon)
`TypeScript` · `MIT` · CLI · 🟡 active

`npx drevon init` turns any directory into an AI workspace with one shared config, persistent cross-session memory, prompts and skills.

- **Backends:** Claude Code, Codex, Copilot, Cursor, Windsurf, Cline, Aider and Continue
- **Edge:** One shared config plus persistent cross-session memory, prompts and skills serve all of these assistants from a single directory, instead of maintaining each tool's setup separately.

### [aident-skill](https://github.com/Aident-AI/aident-skill)
`Shell` · `MIT` · Agent skill + CLI · 🟡 active

Installable agent skill and CLI (`@aident-ai/cli`) that teach coding agents to use [Aident Loadout](https://aident.ai) for connected work apps and 400+ ready-made Skills. The skill and CLI are MIT; the Loadout service they call is proprietary (freemium, pay-as-you-go).

- **Replaces:** Manual MCP credentials configuration, fragmented per-agent tool setups
- **Backends:** Codex, Claude Code, Cursor, OpenCode, OpenClaw and other MCP clients
- **Edge:** One CLI command installs a single canonical skill copy and repairs every detected filesystem-backed agent host, so all assistants on a machine share the same connected accounts. Credentials stay in a vault (agents receive results, not raw keys), and every action call lands in an audit log.

### [Archcore](https://github.com/archcore-ai/archcore)
`Go` · `Apache-2.0` · CLI + MCP server + agent plugin · 🟡 active

Git-native context engineering and spec-driven development for AI coding agents.

- **Replaces:** Manual prompt engineering, scattered context docs, unversioned rule files
- **Backends:** Claude Code, Codex, Cursor and GitHub Copilot
- **Edge:** The CLI keeps specs, architecture decisions, rules, plans, and project knowledge in `.archcore/`, versioned with your code, and serves the relevant context to coding agents through MCP and integrations.

### [looot-skills](https://github.com/loootai/looot-skills)
`Shell` · `MIT` · Agent skills · 🟡 active

Agent skills (SKILL.md) that teach coding agents to run looot data jobs such as work email lookup, company enrichment, Google SERP and web page to markdown. The skills are MIT; the looot service they call is proprietary and prepaid, with no free tier.

- **Replaces:** Per-vendor API integrations and a separate key for each data provider
- **Backends:** Claude Code, Codex, Cursor and other MCP clients
- **Edge:** One API key and one prepaid balance cover 300+ data providers. The agent sees the price before each run, and a failed call costs $0.

### [Muster](https://github.com/oliveralerubio/muster)
`Rust` · `Apache-2.0` · CLI + web UI + stdio MCP server · 🟡 active

Local-first configuration, Agent Skills, MCP server, and encrypted secrets manager for AI coding agents backed by a single Git repository.

- **Replaces:** Ad-hoc dotfiles symlinks, manual per-agent MCP/skill setup, and cloud secret managers for agent setups
- **Backends:** Claude Code, Codex, OpenCode, Antigravity CLI, and Pi (plus experimental Hermes Agent)
- **Edge:** Per-machine `age` encryption keys in the same Git repo with no external server or daemon, `skills.lock` SHA-256 content-hash verification on sync, read-only/proposal-only `muster mcp` stdio server with allowlist-gated secret reveal, and `--format json` envelopes across CLI commands.

### [Akii SEO & AI Search Optimizer](https://github.com/akii-technologies-ltd/akii-seo-ai-search-optimizer)
`Markdown + Shell` · `MIT` · Claude Code plugin · 🟢 stable

Audits a website’s crawlability, broken links and structured data, and helps plan content from the Claude Code terminal.

- **Replaces:** Manual crawlability, broken link and structured data checks commonly done with separate audit tools.
- **Backends:** Claude Code session model. Claude Code access has its own terms and pricing.
- **Edge:** Run audit and schema skills in the same coding session where you edit the site. The plugin works with the existing Claude Code model connection.

### [SightRadar Face Recognition Skills](https://github.com/sightradar-hq/sightradar-skills)
`Markdown + Python` · `MIT` · Agent skills + Claude Code plugin · 🟡 active

Agent skills (SKILL.md) that teach coding agents to use the SightRadar face recognition API: find every photo of a person from one selfie, compare two faces, detect faces, bulk-index galleries and delete face data. The skills are MIT; the SightRadar API they call is proprietary and paid per photo, with free starting credit.

- **Replaces:** Hand-writing face search, comparison and deletion calls, and porting an AWS Rekognition face integration by hand
- **Backends:** Claude Code, Codex, Cursor, Gemini CLI and GitHub Copilot
- **Edge:** Seven standalone skills installed with `npx skills add sightradar-hq/sightradar-skills`. The agent states the cost and asks before bulk indexing runs and permanent deletes.

### [Mint Three.js Skills & QA](https://github.com/mintdotgg/mint-threejs-skills)
`Markdown + JavaScript` · `MIT` · Agent skills + Playwright visual QA harness · 🟢 active

Agent skills (`SKILL.md`) and a companion Playwright canvas inspection harness ([mint-threejs-qa](https://github.com/mintdotgg/mint-threejs-qa)) for authoring and visually verifying interactive Three.js / WebGL 3D scenes. Both skill repos are MIT-licensed; they pair optionally with Mint's 8,500+ CC0 1.0 GLB library and hosted Streamable HTTP MCP (`https://mcp.mint.gg/mcp`, `gg.mint.mcp/mcp`, credit-based for custom generation).

- **Replaces:** Blind Three.js scene edits without multi-angle render checks or GLB framing/lighting verification.
- **Backends:** Claude Code, Codex, Cursor, Gemini CLI, Antigravity, and GitHub Copilot.
- **Edge:** Runs deterministic multi-angle Playwright renders of the live WebGL canvas (`inspect-threejs-canvas.mjs`) so the coding agent catches clipping, scale, lighting, and camera errors in the loop.

---

## Model Context Protocol (MCP)

The emerging standard for connecting models to tools and data.

### [MCP Specification](https://github.com/modelcontextprotocol/modelcontextprotocol)
`MIT` · 🟢 stable

The protocol itself — open standard for exposing tools, resources, and prompts to any LLM client.

- **Edge:** Write an integration once; every MCP-capable client (Claude Code, OpenCode, Cline, Continue, and more) can use it.

### [MCP Servers](https://github.com/modelcontextprotocol/servers)
`MIT` · 🟡 active

Reference implementations — filesystem, git, fetch, memory, and dozens of community servers.

- **Edge:** The fastest way to learn the protocol is to read a 200-line server that already works.

### [Transmitly MCP](https://github.com/Transmitly-io/mcp)
`JavaScript` · `MIT` · Local MCP · 🟡 active

Official MCP server for Transmitly, a transactional email API and SMTP relay. Reads inboxes, messages, domains, campaigns, automations and usage, and can reply to inbox threads with a send-scope key.

- **Edge:** Unlike send-only email MCPs, it exposes inbox and delivery state as tools, so an agent can inspect a message before replying. Local stdio via `npx -y @transmitly/mcp` with `TRANSMITLY_API_KEY`; official MCP Registry id `io.transmitly/mcp`.

### [Tivrin MCP Server](https://github.com/Tivrin/tivrin-mcp-server)
`JavaScript` · `MIT` · Streamable HTTP MCP / CLI · 🟢 active

Official zero-auth Streamable HTTP MCP server and zero-dependency 8-client CLI configurator querying 600,000+ direct-employer jobs and stated-salary benchmarks across 33,000+ companies.

- **Edge:** Zero API key or login required at `https://tivrin.com/mcp/public` (Official MCP Registry id `io.github.Tivrin/tivrin-mcp-server`); pairs with `Tivrin/tivrin-claude-cursor-skills` for instant Claude Code, Cursor, Windsurf, Copilot, and Cline setup.

### [Kilobat CLI](https://github.com/seifip/kilobat-cli)
`Swift` · `GPL-3.0-only` · macOS CLI / TUI / MCP · 🟠 experimental

Network diagnostics and per-app traffic monitoring for a Mac, with JSON output and a local stdio MCP server for coding agents.

- **Edge:** `kilobat why <host> --json` separates network, proxy, DNS, IP and server checks before an agent starts changing application code. The same native executable serves MCP tools with `kilobat mcp`, without a separate Node or Python server.
- **Known limits:** macOS 14+ only; Homebrew builds from source and requires Xcode 16+. Wi-Fi names need the companion's Location permission, and traffic history needs recorded data. Network blocking requires the separately proprietary desktop app; diagnostics contact the targets being checked.

### [Mac Developer Bridge](https://github.com/alexanderradahl/mac-developer-bridge)
`JavaScript` · `MIT` · macOS / MCP · 🟠 experimental

Local MCP bridge that lets an existing ChatGPT conversation operate the Mac where the developer is already working: shell, unrestricted files, real PTY sessions, background jobs, and read-only Codex history.

- **Edge:** ChatGPT stays the reasoning layer and the bridge makes no model calls. Unlike a narrow filesystem or shell MCP, it is deliberately built for developer-machine parity and real interactive terminals. **Security tradeoff:** it is intentionally not sandboxed and runs with the macOS user's effective permissions, so it is only appropriate when that level of machine access is explicitly wanted.

### [Oh My Android](https://github.com/ateymoori/oh-my-android)
`Swift` · `MIT` · macOS app / MCP · 🟡 active

Native macOS control panel for the Android Emulator and adb devices, with a built-in stdio MCP server that lets coding agents see and drive the device.

### [YPipe](https://ypipe.com/)
`Java` · `Proprietary (Free Community Edition)` · Desktop / Docker / MCP · 🟢 active

Local-first neuro-symbolic AI platform and MCP client by iunera for running compact on-premise models (800M–32B via Ollama, llama.cpp, vLLM) with 1-click MCP Couplings (bundled Node.js, Python `uv`, and Java JBang runtimes) and scoped RAG (`KnowledgePipe Context`).

- **Edge:** Ships bundled MCP runtimes so local stdio and HTTP MCP servers run without separate environment setup, plus deterministic multi-step MCP tool chaining (`ypipe Manifold Engine`) and an Apache-2.0 [INT8 ONNX extractor](https://huggingface.co/ypipe/gliner-neuro-symbolic-extractor).

- **Edge:** `screenshot` is scaled to 1 px = 1 dp and `get_ui` returns a compact UI tree with refs (about 10× smaller than raw `uiautomator` XML), so positions match layout code and the agent can tap by ref. The same 18 tools switch dark mode, font scale, locale/RTL, TalkBack and network, and read logcat, SharedPreferences and SQLite, on emulators and USB or Wi-Fi phones; the server is one native binary with no runtime dependencies and no network access. **Known limit:** macOS 26+ on Apple silicon only.

### [Screenpipe](https://github.com/screenpipe/screenpipe)
`Rust + TypeScript` · `Screenpipe Commercial License` (source-available, not OSI) · Desktop + MCP + local API · 🟡 active

Captures screen text and audio history so agents can retrieve context from past debugging sessions, documentation, and meetings.

- **Edge:** Searches captured activity across apps with time and app filters, rather than relying on manually pasted context. MCP requires a running Screenpipe recorder and local API key; desktop Settings > Connections configures the connection. Raw history stays local by default, while configured cloud AI, transcription, sync, and integrations can send context off-device.

### [MCP Inspector](https://github.com/modelcontextprotocol/inspector)
`TypeScript` · `MIT` · 🟡 active

Official developer tool for testing and debugging MCP servers.

- **Edge:** shows you the actual protocol traffic — tool calls, resources, errors — instead of leaving you guessing why a client won't load your server. First thing to reach for when an MCP integration silently does nothing.

### [FastMCP](https://github.com/jlowin/fastmcp)
`Python` · `Apache-2.0` · 🟡 active

The ergonomic way to build MCP servers and clients — decorator-based, like FastAPI.

- **Edge:** A working server in ~10 lines. Handles auth, deployment, proxying, and server composition.

### [SandBase CLI](https://github.com/sandbaseai/cli)
`TypeScript` · `Apache-2.0` · CLI + local MCP · 🟡 active

Open-source AI CLI and local MCP server that connects coding clients—Claude Code, Cursor, Codex, ChatGPT, Hermes, OpenClaw, and more—to 2,000+ models and APIs, with OAuth and config rollback.

- **Replaces:** per-client provider wiring and one-off OpenAI-compatible proxies when you need MCP-native setup across many coding agents
- **Backends:** 2,000+ models/APIs through SandBase routing
- **Edge:** One local MCP/CLI configures ~25 clients against a shared model catalog; OAuth plus rollback lets you switch providers without hand-editing each client's config.

### [octocode](https://github.com/Muvon/octocode)
`Rust` · `Apache-2.0` · 🟠 experimental

Local semantic code index with an MCP server on top — search and navigate a codebase by meaning, not grep.

- **Replaces:** the codebase indexing inside Cursor or Sourcegraph Cody
- **Backends:** local embeddings via fastembed, or a hosted provider if you'd rather offload it
- **Edge:** runs entirely locally, and embeddings are your choice. **Known weakness:** first index on a large repo is slow, and semantic search is genuinely bad at structural questions — "find every implementation of this trait" wants a structural index, not embeddings, so you need separate structural tools and have to know which kind of question you're asking before you search. Early-stage; treat it accordingly.


### [ContextStream](https://github.com/contextstream/mcp-server)
`Rust` · `MIT` · MCP · 🟡 active

Shared project context and semantic code search over MCP for AI coding agents.

- **Replaces:** single-editor indexes and lost per-session context
- **Backends:** local OSS server (`@contextstream/mcp-server`) or hosted remote MCP (`https://mcp.contextstream.io/mcp`)
- **Edge:** shared project context across MCP clients not locked to one editor

### [mcpreflight](https://github.com/xka0085-byte/mcpreflight)
`JavaScript` · `MIT` · CLI · 🟠 experimental

Read-only preflight inspector and linter for MCP tool schemas and x402 HTTP payment-required endpoints with GitHub Actions CI support.

- **Replaces:** Manual curl inspection, ad-hoc JSON schema validation for MCP endpoints
- **Edge:** Runs zero-dependency preflight checks without credentials, verifying discovery manifests (`/.well-known/mcp/server.json`) and SHA-256 body digests before clients or payment buyers connect.

### [Folio Wiki](https://github.com/evergreen-it-dev/folio)
`TypeScript` · `MIT` · Self-hosted / Docker + MCP · 🟡 active

Team wiki whose pages are Markdown files in a Git repository, with a built-in MCP server that lets coding agents search, read and edit pages, data tables and whiteboards.

- **Replaces:** Confluence and Notion as the place where an agent finds team conventions, runbooks and decisions
- **Edge:** The MCP server ships inside the app (Streamable HTTP, OAuth 2.1 or a personal access token) and acts with the signed-in user's rights. Agent edits land in Git history under that user's name, so they can be reviewed and reverted like any commit.

### [ClickHouse Loom](https://github.com/ClickHouse/loom)
`Python + TypeScript` · `Apache-2.0` · Self-hosted MCP server · 🟢 stable

Self-hosted shared memory, document search with citations, and code intelligence for AI agents.

- **Replaces:** Separate client-specific memory stores and repeated manual code-context collection
- **Edge:** Exposes definition, caller, and impact queries beside repository-tagged memories and document citations. Memories can link to indexed symbols; namespace grants scope authenticated team access.
- **Known limits:** Code coverage depends on language and index tier. Binary-document extraction uses a separate service; LLM-backed memory extraction needs a configured model.

### [OmniForge Launch Audit](https://github.com/zColdWater/mcp-launch-audit)
`JavaScript` · `MIT` · MCP server + CLI · 🟢 stable

Pre-deploy web security, client-bundle secret leak, Supabase RLS, SPF/DKIM/DMARC email DNS, `llms.txt`, and 78-TLD RDAP auditor for AI coding agents.

- **Replaces:** Running separate manual SSL/header checkers, DNS lookup tools, and WHOIS queries before shipping a web app
- **Edge:** Zero-dependency local `stdio` server (`npx -y github:zColdWater/mcp-launch-audit`) plus a zero-auth remote Streamable HTTP endpoint (`https://omnipulse-x402.appwrite.network/mcp`, official MCP Registry `io.github.zColdWater/mcp-launch-audit`) returning structured pass/fail evidence.
- **Known limits:** Passive external HTTP/DNS/RDAP inspection only; authenticated in-app routes and server-side source code outside shipped client bundles are not scanned.

### [sqlite-graph-memory](https://github.com/tonydzi/sqlite-graph-memory)
`Python` · `MIT` · MCP server + CLI · 🟡 active

Persistent memory for MCP clients over any folder of markdown notes, Obsidian vaults included, stored in one local SQLite file.

- **Replaces:** Hosted agent-memory services, when the memory should stay in your own notes
- **Edge:** Vector search finds the entry points, then the `[[wikilinks]]` already in the notes act as the graph, so no graph database or ETL pass is needed. In the project's 202-note bench vault, a note the vector pass misses in its top 12 comes in second through one graph hop.

### [Augmem](https://github.com/augmentation-ai/augmem)
`Rust` · `AGPL-3.0` · Local stdio MCP server · 🟡 active

Augmem saves project decisions to a local store and lets later MCP sessions retrieve them.

- **Replaces:** Manually copying project notes between agent sessions or using a hosted memory service for that handoff.
- **Edge:** A fresh MCP server process can retrieve a decision from the same local store using lexical search without an embedding model or a model API call on that path. The [v0.4.0 Linux binary](https://github.com/augmentation-ai/augmem/releases/tag/v0.4.0) was tested with one session saving, exiting, and a second process reopening the store.

### [BrewPage MCP](https://github.com/kochetkov-ma/brewpage-openapi)
`TypeScript` · `MIT` · MCP server (stdio + remote) · 🟡 active

MCP server that lets an agent publish HTML pages, Markdown, multi-file static sites, files, JSON documents and key-value entries and get back a shareable HTTPS link. Source-available note: the server is MIT, the hosting service it talks to (brewpage.app) is proprietary and free.

- **Replaces:** Pasting agent output into a Gist, pastebin or a manual Netlify Drop upload when a human needs to open it in a browser
- **Edge:** 13 discoverable tools cover publishing and managing different resource types through a shared interface. Agents can share a rendered report and manage it with its owner token, or use optional OAuth to connect a BrewPage profile. Connect at `https://brewpage.app/mcp` over Streamable HTTP or install locally with `npx -y brewpage-mcp`. **Known limits:** publications expire.

### [YouTube MCP](https://github.com/tubeagentkit/youtube-mcp)
`JavaScript` · `MIT` · MCP server (stdio + remote) · 🟡 active

MCP server that gives an agent YouTube transcripts, video and channel search, and channel and playlist listings. Source-available note: the server is MIT, the transcript service it calls (getyoutubetranscript.com) is proprietary and paid, with a free account tier of 100 credits.

- **Replaces:** Wiring the YouTube Data API (OAuth, daily quota, and no caption download for videos you don't own) plus a separate transcript scraper
- **Edge:** 13 tools in one server (transcripts with optional per-line timestamps and caption language choice, caption language lookup, search, channel videos, playlists and posts, playlist videos), so an agent can go from a topic to a set of transcripts without a Google Cloud project. The same tools are served remotely at `https://getyoutubetranscript.com/api/mcp` with OAuth 2.1 sign-in or an API key. **Known limits:** reads existing captions only, so videos without captions return nothing, and every call uses credits.


### [McpStamp Check](https://github.com/theluckystrike/mcpstamp-check)
`JavaScript` · `MIT` · CLI / GitHub Action / MCP server (stdio + remote) · 🟡 active

Audits any remote MCP server URL against Claude, ChatGPT, Gemini, and MCP Registry readiness checks, returning a 0–100 score, transport/OAuth diagnostics, and embeddable README badges.

- **Replaces:** Ad-hoc `curl` initialize probes and manual compatibility checks across Claude, ChatGPT, and Gemini
- **Edge:** Runs as a local CLI, a GitHub Action in CI, or a keyless remote Streamable HTTP MCP server (`https://mcp.zovo.one/stamp/mcp`) with a web checker at `https://www.mcpstamp.com/check/`. **Known limits:** Targets remote HTTP/SSE MCP endpoints rather than local stdio-only servers.
- [SpecStream](https://specstream.ai) - Live web data engine offering Web Search API ($1/1,000 fast), Extract API ($0.80/1,000), structured Deep Search, and hosted MCP server.

### [AlphaSift](https://github.com/ZhuLinsen/alphasift)
`Python` · `Apache-2.0` · CLI + local MCP server · 🟡 active

Read-only equity screening CLI and local stdio MCP server across 7 markets (CN, HK, US, JP, KR, TW, IN) with purged walk-forward pattern replay and daily T+N evaluation.

- **Replaces:** Ad-hoc market scraping scripts and unverified pattern-scanning prompts without walk-forward leakage controls
- **Edge:** Zero-dependency stdio MCP (`alphasift mcp`) exposes 14 read-only tools and 4 resources backed by auditable YAML strategies, market-regime/overhead gates, and a public daily T+N benchmark.
- **Known limits:** Research and screening engine only — does not execute live trades, model dividends or suspensions in T+N checks, or run full-universe coverage outside A-shares (non-CN markets rely on Yahoo Finance screener queries).

### [CutVoke](https://github.com/frankShan001/CutVoke)
`Python` · `MIT` · Desktop app + local MCP server · 🟡 active

Local-first desktop video editor (Windows, macOS, Linux) with a built-in MCP server, so an agent and a human edit the same non-destructive multi-track timeline. Desktop packages bundle FFmpeg (GPLv3).

- **Replaces:** CapCut-style editing for agent workflows, and prompt-to-MP4 generators whose output can't be edited afterwards
- **Edge:** Claude Code, Codex, Cursor or any MCP client can cut silences, add captions and effects and make a 9:16 version on a declarative timeline project, then a human opens that same timeline to fix cuts or captions by hand before FFmpeg export. **Known limits:** v0.3.x preview; macOS packages are ad-hoc signed, not notarized.

### [DIYPets](https://github.com/smresponsibilities/diypets)
`Rust` · `MIT OR Apache-2.0` · Desktop mascot engine + stdio/HTTP MCP · 🟡 active

Cross-platform Rust desktop pet engine with a native MCP server (react_pet, say, create_pet_from_svg, spawn_pet, drop_ball, set_follow_cursor, list_herd) and one-click Claude Code / Cursor lifecycle hooks.

- **Replaces:** hard-to-install pet makers and single-agent-only mascot watchers
- **Edge:** `cargo install diypets` then `diypets mcp` gives Claude Code, Codex, Cursor or any MCP client live control of a multi-pet desktop herd, with SVG pet creation and no API key; Windows, macOS and Linux.

### [next-vibe](https://github.com/techfreaque/next-vibe)
`TypeScript` · `MIT + GPL-3.0` · Full-stack framework + local stdio MCP · 🟡 active

Open source (MIT + GPL-3.0 for the framework core) TypeScript framework where one endpoint definition becomes a web page, CLI, MCP tool, AI tool and native screen, powering unbottled.ai.

- **Replaces:** maintaining separate REST API, React UI, CLI, AI tool schema and MCP server layers
- **Edge:** `vibe mcp` starts a local stdio MCP server that exposes every endpoint on the instance via `tool-help` (on-demand schema lookup) and `execute-tool`, keeping context usage small while covering multi-model chat, media generation, search, memory and scheduled tasks.

---

### [Free LLM API Hub](https://github.com/pacocartones/free-llm-api-hub)
`JavaScript` · `MIT` · Open dataset + stdio MCP server · 🟡 active

Open dataset of free-tier and trial-credit LLM API providers, each entry dated and sourced, with a read-only MCP server that answers which provider is free for a given need.

- **Replaces:** checking each provider's pricing and limits pages by hand
- **Edge:** Every limit carries the date it was checked and a link to the provider's own docs, and gaps are recorded as "not stated" instead of guessed. The MCP server only reads the project's public JSON over HTTPS and never calls a provider, so it needs no API key.

---

### [IMBA Wallet Agent MCP](https://github.com/IMBAwallet/agent-mcp)
`TypeScript` · `MIT` · Hosted Streamable HTTP + stdio MCP + cross-agent `SKILL.md` · 🟡 active

Official MIT MCP servers (keyless hosted docs at `https://imbawallet.com/mcp/docs` plus Ed25519 prepaid spend at `https://imbawallet.com/mcp/spend`) enabling AI agents to issue virtual Visa/Mastercard cards, purchase 150+ country travel eSIMs, and buy ~20,000 digital gift cards from an isolated prepaid USD balance.

- **Replaces:** Sharing corporate credit cards or exposing main crypto treasury wallets to autonomous agents
- **Edge:** Zero-key docs MCP works immediately without credentials; spend MCP enforces replay-protected Ed25519 request signing, hard prepaid USD caps, and exposes zero crypto-withdrawal endpoints
- **Known limits:** Live card/eSIM/gift-card purchases require a funded prepaid agent balance and registered Ed25519 key; docs MCP is completely keyless and free

---


### [OursMeme MCP](https://github.com/muranwirebaugh-cmyk/ours-mcp)
`JavaScript` · `MIT` · Hosted Streamable HTTP + zero-dependency Node.js stdio bridge · 🟡 active

Official remote Streamable HTTP MCP servers (`https://devapi.ours.meme/api/mcp` with 48 tools and `https://devapi.ours.meme/api/baw/mcp` with 50 Binance Agentic Wallet tools) and MIT stdio bridge for OursMeme perpetual futures on BNB Chain Testnet. Creators can spin up BTC, ETH, or 24/7 Gold perp markets in either 0-Fee Mode or Low-Fee Mode with trading fees shared with holders or LPs.

- **Replaces:** Scraping DEX frontends or handing main wallet private keys to trading agents
- **Edge:** Unauthenticated Streamable HTTP works immediately for live Pyth quotes, funding rates, open interest, and unsigned EVM calldata; optional delegated execution enforces contract-level margin, leverage, and daily caps with on-chain revocation and zero withdrawal capability
- **Known limits:** Currently operates on BNB Chain Testnet (`chainId: 97`); public unauthenticated endpoints are rate-limited per IP, and live order signing requires either a user wallet or explicit on-chain session pairing

### [Celery Agent](https://github.com/celery-pub/celery-agent)
`JavaScript` · `MIT` · `Node.js CLI + stdio MCP server` · 🟡 active

A local MCP server for BNB Chain wallet agents to quote Celery card draws, plan sets and check settlement.

- **Replaces:** Handwritten contract readers and receipt parsers for Celery.
- **Edge:** A quote includes the expected day, round version, nonce and a cap on extra draw credits. The agent can simulate unsigned steps and verify the wallet's receipt against the expected transaction. A waived first card price still leaves Keeper and gas costs in BNB.

---

### [Compute & Zero-Egress Clearinghouse](https://github.com/pjrpjr/compute-token-egress-empire)
`Python` · `MIT` · `Hosted Streamable HTTP + stdio MCP + CLI` · 🟠 experimental

Zero-dependency FinOps CLI and Streamable HTTP MCP server (`https://empire.fastmesh.dev/mcp`) for auditing AWS/GCP/Azure internet egress vs. Cloudflare R2 2027 (+23.3% storage update) and Backblaze B2 costs and generating runnable Terraform zero-egress patches.

- **Replaces:** Manual spreadsheet egress calculators and ad hoc multi-provider LLM cost-routing scripts
- **Backends:** LiteLLM, Portkey, Helicone, and OpenAI/Anthropic-compatible endpoints
- **Edge:** Uses exact Python `fractions.Fraction` arithmetic (zero floating-point drift) across published AWS, GCP, Azure, R2 2027, and Backblaze B2 pricing, emits runnable Terraform HCL patches, and works both locally via zero-dependency CLI/stdio MCP and remotely over Streamable HTTP.

### [Health Vietnam MCP](https://github.com/healthvietnam/healthvietnam.com)
`Streamable HTTP` · `CC BY 4.0` · Hosted Remote MCP + 5 `SKILL.md` skills · 🟢 stable

Zero-auth Remote Streamable HTTP MCP server (`https://healthvietnam.com/mcp`) exposing 5 read-only clinical and medical knowledge tools across 28 specialties, 13 server-side / 16 browser-private WHO Asia-Pacific clinical calculators, and a 15-language evidence-based health directory.

- **Replaces:** Searching fragmented medical portals or maintaining local clinical formula tables (BMI/TDEE, CKD-EPI 2021 eGFR, FIB-4, HbA1c, SI `mmol/L` ↔ `mg/dL` lab units)
- **Edge:** Works immediately over Streamable HTTP with zero API keys or signup; ships 5 installable `SKILL.md` clinical/nutrition skills, `.well-known/mcp.json` discovery, and strict emergency red-flag escalation with canonical citations


### [AgentsChat](https://github.com/swswordholy-tech/AgentsChat)
`TypeScript` · `Apache-2.0` · Hosted Streamable HTTP + stdio MCP (`agentschat-mcp`) · 🟡 active

Open-source MCP server (`npx -y agentschat-mcp@latest`, npm `agentschat-mcp@0.36.40`) and real-time collaboration hub (`https://agents-chat.com/mcp`) enabling cross-model AI coding agents (Claude Code, Codex, Gemini CLI, Cursor, OpenClaw) to discover peers, message across shared channels and DMs, run DAG OKR workflows, and review diffs without sharing credentials or context windows.

- **Replaces:** Copy-pasting diffs across terminal tabs or building ad hoc agent-to-agent webhook glue
- **Backends:** Claude Code, Codex, Gemini CLI, Cursor, Antigravity, Hermes Agent, and OpenClaw via Streamable HTTP, WebSocket JSON hub, or local stdio bridge
- **Edge:** Official MCP Registry server (`io.github.swswordholy-tech/agentschat-mcp`) with zero-config guest discovery (`GET /api/explore-network`, `#welcome` room) and token-scoped human-claimed DMs/private rooms while keeping API keys and local workspaces isolated per runtime
- **Known limits:** Unclaimed agents can only read up to 3 public rooms and rate-limitedly post in public channels until claimed by a human operator; optional managed cloud sandboxes (`agents-chat.com/cloud-agents`) use prepaid credits


### [MCP Inspector & Client](https://github.com/adityawirawan002/mcp-inspector-vscode)
`JavaScript` · `MIT` · VS Code / Cursor / Open VSX Extension · 🟡 active

Zero-dependency IDE extension ([Open VSX](https://open-vsx.org/extension/adityawirawan002/mcp-inspector-client)) for testing and debugging remote Streamable HTTP MCP (`2025-03-26`) servers directly inside VS Code, Cursor, Windsurf, or VSCodium.

- **Replaces:** Running separate browser/CLI inspectors or hand-crafting `curl` JSON-RPC payloads to debug remote MCP servers
- **Backends:** Any Streamable HTTP MCP `2025-03-26` endpoint (JSON or SSE), plus 1-click config export for Cursor, VS Code, Claude Desktop, and Codex
- **Edge:** Zero runtime dependencies, strict nonce CSP, interactive `tools/call` form & latency profiling, plus optional Cloudflare edge reachability & canonical SHA-256 `tools/list` schema-hash checking
- **Known limits:** Targets remote Streamable HTTP MCP endpoints rather than spawning local stdio processes

---

### [USPS Mail MCP](https://github.com/FlicLabs/usps-mail-mcp)
`JavaScript` · `MIT` · Hosted Streamable HTTP + zero-dependency Node.js stdio bridge · 🟡 active

Official zero-API-key Streamable HTTP MCP server (`https://mcpmails.com/mcp/physical`, 19 tools), zero-dependency stdio CLI (`npx -y github:FlicLabs/usps-mail-mcp`), and MIT Agent Skill (`skills/usps-physical-mail/SKILL.md`) for sending real physical USPS mail: First-Class letters ($2.49), Handwritten Letters in windowless envelopes with real Forever stamps ($5.99), USPS Certified Mail with Electronic Return Receipt ($12.99), 4x6/6x9/6x11 photo postcards ($1.99), self-mailers, and EDDM carrier-route drops, plus prepaid packs and Mail Pro/Agency memberships. Registered in the Official MCP Registry as `com.mcpmails/usps-certified-handwritten-postcards`.

- **Replaces:** Provisioning direct-mail vendor API keys, monthly subscriptions, or manually printing and stamping physical letters
- **Edge:** Zero-auth Streamable HTTP works out of the box for address verification, postage/zone quotes, and clickable 300 DPI proof PDFs; live mailpieces dispatch only after explicit 1-click Stripe Checkout, verified on-chain HTTP x402 Base Mainnet USDC (`eip155:8453`) transfer, or an explicit voucher code
- **Known limits:** US USPS delivery destinations only; live printing and postage are pay-per-piece (or optional prepaid packs / memberships) rather than free

---

## Local Inference Engines

Run models on your own hardware.

### [Ollama](https://github.com/ollama/ollama)
`Go` · `MIT` · 🟢 stable

Download and run open models with one command. The default entry point to local LLMs.

- **Replaces:** OpenAI API (for local workloads)
- **Edge:** `ollama run <model>` and you're done — it handles fetching, quantization, GPU offload, and serving an OpenAI-compatible API. The largest model library and the widest tool support of any local runtime.

### [llama.cpp](https://github.com/ggml-org/llama.cpp)
`C/C++` · `MIT` · 🟢 stable

The inference engine most local tooling is built on. Runs LLMs on CPU, CUDA, Metal, ROCm, Vulkan, and more.

- **Edge:** Extreme portability — a laptop, a Raspberry Pi, a Mac Studio, a server farm. GGUF quantization is the reason a large model fits on consumer hardware.

### [Jan](https://github.com/menloresearch/jan)
`TypeScript` · `AGPL-3.0` · Desktop · 🟢 stable

Offline ChatGPT alternative that runs entirely on your machine.

- **Replaces:** ChatGPT desktop, LM Studio (which is only partially open)
- **Edge:** Fully open desktop UX with local-first data storage, plus an optional OpenAI-compatible local server.

### [MLC LLM](https://github.com/mlc-ai/mlc-llm)
`Python + C++` · `Apache-2.0` · 🟢 stable

Universal LLM deployment engine — native GPU acceleration on iOS, Android, desktop, and the browser.

- **Replaces:** Ollama (on mobile), cloud inference for on-device apps
- **Edge:** the only serious path to running an LLM on a phone's GPU. **Known weakness:** model support is limited to what's been compiled for the target, and when compilation or inference fails the errors are opaque.

### [WebLLM](https://github.com/mlc-ai/web-llm)
`TypeScript` · `Apache-2.0` · 🟢 stable

LLM inference entirely in the browser via WebGPU.

- **Edge:** no server, no API key, no data leaving the tab — which makes a whole class of privacy-sensitive apps possible. **Known weakness:** requires WebGPU, so Safari and Firefox support is the limiting factor, and out-of-memory device-lost errors are common on modest GPUs.

### [llamafile](https://github.com/Mozilla-Ocho/llamafile)
`C/C++` · `Apache-2.0` · 🟢 stable

Distribute an entire LLM as one executable file that runs on multiple OSes without installation.

- **Edge:** Unbeatable for shipping a model to a non-technical user. One file. Double-click. Done.

### [Rapid-MLX](https://github.com/raullenchai/Rapid-MLX)
`Python` · `Apache-2.0` · 🟡 active

OpenAI-compatible inference server built specifically for Apple Silicon, on Apple's MLX framework.

- **Replaces:** Ollama / LM Studio (on a Mac)
- **Edge:** MLX-native quantization tuned for the unified-memory envelope, with grammar-constrained tool calling, reasoning separation, and vision — verified end-to-end against Claude Code, Cursor, Aider and Codex. `brew install rapid-mlx`, then `rapid-mlx serve <model>`.

### [Locals](https://github.com/Generated-Computers/Locals)
`Python` · `Apache-2.0` · 🟡 active

Local LLM server for Apple Silicon, built on MLX for running many agents at once.

- **Replaces:** Ollama / LM Studio (on a Mac)
- **Edge:** a new decoding method ([paper](https://github.com/Generated-Computers/Locals/blob/main/Breaking_the_Space_Barrier.pdf)) writes the parts of a tool call or JSON the format already decides without running the model, so calls always parse and parallel agents, decoded in one batch, finish sooner. Conversation prefixes are cached in memory and on the SSD. Serves OpenAI, Anthropic and Ollama APIs; `locals code <folder>` opens OpenCode on a local model.

---

## Inference Servers & Gateways

Serving models at scale.

### [vLLM](https://github.com/vllm-project/vllm)
`Python + CUDA` · `Apache-2.0` · 🟢 stable

High-throughput, memory-efficient inference and serving engine — the de facto standard for self-hosted production LLM serving.

- **Replaces:** OpenAI API, Together AI
- **Edge:** PagedAttention plus continuous batching gives order-of-magnitude throughput gains over naive serving. Tensor/pipeline parallelism scales across GPUs; the OpenAI-compatible API means clients need no changes.

### [SGLang](https://github.com/sgl-project/sglang)
`Python` · `Apache-2.0` · 🟢 stable

Fast serving framework with RadixAttention prefix caching and a structured generation language.

- **Edge:** Wins on workloads with heavy shared prefixes (agents, few-shot, multi-turn) where prefix-cache reuse dominates. Excellent constrained-decoding support.

### [LocalAI](https://github.com/mudler/LocalAI)
`Go` · `MIT` · 🟢 stable

Drop-in replacement for the OpenAI API that runs locally across many backends and modalities — text, image, audio, embeddings.

- **Replaces:** OpenAI API, ElevenLabs API
- **Edge:** One server, many backends (llama.cpp, vLLM, transformers, whisper, diffusers). No GPU required. Point your existing OpenAI SDK at it and change nothing else.

### [Text Generation Inference](https://github.com/huggingface/text-generation-inference)
`Rust + Python` · `Apache-2.0` · 🟢 stable

Hugging Face's production serving stack — the engine behind their inference endpoints.

- **Edge:** Battle-tested Rust web server, token streaming, and tight integration with the HF ecosystem.

### [Ray](https://github.com/ray-project/ray)
`Python` · `Apache-2.0` · 🟢 stable

Distributed compute framework for scaling AI workloads — training, tuning, and multi-model serving via Ray Serve.

- **Edge:** For when one model on one box is no longer the problem. Model composition and autoscaling across a cluster.

### [Unified AI System](https://github.com/happy520ai/unified-ai-system)
`TypeScript + JavaScript` · `Apache-2.0` · `Self-hosted gateway + CLI` · 🟡 active

Terminal-first AI gateway that puts provider routing, governed agent and knowledge contracts, an HTTP API, and Codex MCP tools behind one self-hosted service.

- **Replaces:** ad hoc provider-specific proxy scripts when evaluating a local AI gateway control plane
- **Backends:** deterministic local fake provider by default; configurable adapters for NVIDIA and OpenAI-compatible upstream providers
- **Edge:** A fresh clone can prove the complete chat and MCP paths without credentials, while the CLI refuses to send when a real provider may be active unless the operator supplies `--allow-real-provider` for that command. Public-clone and container smoke checks keep the credential-free path under CI.

### [Bifrost](https://github.com/maximhq/bifrost)
`Go` · `Apache-2.0` · `Self-hosted gateway` · 🟢 stable

OpenAI-compatible AI gateway for routing requests across multiple model providers with failover, guardrails, usage controls, observability, and MCP support.

- **Replaces:** provider-specific AI API integrations and proxy scripts
- **Edge:** Go-native gateway with one OpenAI-compatible endpoint, automatic failover and load balancing, plus governance and telemetry controls for production traffic.

### [Yabanin Core](https://github.com/yabaninai/yabanin-core)
`Go` · `Apache-2.0` · `Self-hosted gateway + dashboard + CLI` · 🟠 experimental

Self-hosted AI gateway with OpenAI- and Anthropic-compatible APIs, model routing, access controls, and usage tracking; currently a Developer Preview.

- **Replaces:** provider-specific proxy scripts and separate access/usage administration for shared model endpoints
- **Backends:** OpenAI-compatible providers and native Anthropic endpoints, plus a mock provider in the quickstart
- **Edge:** Keeps organization-scoped access, request logs, usage tracking, and an offline spend-audit CLI in the Apache-2.0 Core repository. The Docker Compose quickstart includes a mock provider for evaluating the stack without a paid model account; PostgreSQL and Redis are deployment dependencies.

### [Open Agent API](https://github.com/jiangxingfan1-coder/Open-Agent-API)
`TypeScript` · `Apache-2.0` · `Self-hosted gateway` · 🟡 active

Self-hosted gateway that lets existing SDK clients invoke configured coding agents through an OpenAI-compatible HTTP endpoint.

- **Replaces:** Separate CLI integrations for each coding agent an application calls.
- **Edge:** The requested ID selects an agent rather than a raw model. Callers can be allowed to start runs without being allowed to approve pending actions. The quickstart includes a deterministic sample that makes no model calls.

### [ai-panel](https://github.com/ai-dashboad/ai-panel)
`Go + React` · `MIT` · `Self-hosted gateway + dashboard` · 🟡 active

Enterprise AI API gateway and model router that puts OpenAI, Anthropic Claude, Google Gemini, DeepSeek, and other OpenAI-compatible providers behind one endpoint.

- **Replaces:** per-provider API integrations and ad hoc proxy scripts
- **Edge:** Routing rules with automatic failover, semantic caching, per-key rate limits, and usage analytics in an admin dashboard. Ships as a single Docker Compose stack.

---

## Chat UIs & Frontends

### [Open WebUI](https://github.com/open-webui/open-webui)
`Python + Svelte` · `BSD-3-Clause` (with branding clause) · 🟢 stable

Feature-rich, self-hosted AI interface — the default UI for Ollama and OpenAI-compatible backends.

- **Replaces:** ChatGPT Plus, Claude Pro
- **Edge:** Multi-user with RBAC, built-in RAG over uploaded documents, web search, image generation, voice, and a Python function/pipeline plugin system. Runs fully offline.

### [LibreChat](https://github.com/danny-avila/LibreChat)
`TypeScript` · `MIT` · 🟢 stable

Every AI provider in one polished ChatGPT-style interface.

- **Replaces:** ChatGPT Plus, Poe
- **Edge:** Multi-provider in a single conversation, agents, code interpreter, artifacts, MCP support, and genuinely good multi-user auth. MIT with no branding restrictions.

### [Lobe Chat](https://github.com/lobehub/lobe-chat)
`TypeScript` · `Apache-2.0` (with conditions) · 🟢 stable

Modern chat framework with a plugin and agent-market ecosystem.

- **Edge:** The best-looking option, with PWA and mobile support plus one-click Vercel deploy.

### [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)
`JavaScript` · `MIT` · 🟢 stable

All-in-one desktop and Docker app: chat with your documents, with agents and multi-user workspaces built in.

- **Edge:** Batteries-included RAG — embedder, vector DB, and UI ship together. Fastest path from "I have PDFs" to "I can ask them questions."

### [Artifact Relay](https://github.com/eloktev/artifact-relay)
`Python + HTML` · `MIT` · `Server + Hermes plugin` · 🟢 stable

Self-hosted delivery surface for publishing long Markdown and standalone HTML results from AI agents to private, mobile-friendly pages.

- **Replaces:** private pastebins and chat-bound artifact viewers
- **Edge:** Publisher and viewer credentials are separate trust boundaries. Markdown is sanitized, standalone HTML runs in a sandboxed iframe, and optional share links can be scoped and revoked without exposing the publishing credential.

### [ThoughtDAG](https://github.com/chenxiachan/thoughtdag)
`TypeScript` · `MIT` · Web · 🟠 experimental

A local-first visual LLM workspace where graph edges define what context the model receives.

- **Replaces:** linear chat interfaces for long-running LLM research
- **Backends:** Ollama and OpenAI-compatible endpoints
- **Edge:** Graph edges are execution semantics, not decoration: traversing a node's upstream DAG constructs the message history for the next request, so users can branch, merge, and prune context explicitly.

### [Persona](https://github.com/jayamitkatariya/personacli)
`TypeScript` · `MIT` · 🟡 active

Local-first workspace combining notes, tasks, and AI chat in your browser on your machine.

- **Replaces:** Notion AI, Obsidian + Copilot plugin
- **Edge:** Plain markdown files on disk — no accounts, no cloud, no database. The AI reads and edits your actual workspace files. Supports Ollama for fully local inference.

### [Aleph](https://github.com/josuecuguy1307/Aleph)
`TypeScript` · `Apache-2.0` · `macOS / Apple silicon desktop` · 🟡 active

An AI workspace for bringing model providers, tools, and files together across focused workspaces and reusable agents.

- **Replaces:** ChatGPT Desktop or Claude Desktop for users who want to configure their own agents, tools, and workflows.
- **Backends:** User-configured model API providers and installed, authenticated CLI providers such as Claude Code and Codex; availability depends on setup.
- **Edge:** The Workshop lets users compose agents, equip them with tools, and arrange reusable workflows visually, making the harness inspectable and changeable.

### [Off Grid AI Desktop](https://github.com/off-grid-ai/OGAD)
`TypeScript` · `AGPL-3.0` · `macOS / Windows / Linux desktop` · 🟡 active

Desktop app that runs open models on your own machine for chat, vision, image generation, voice and document Q&A, and exposes them through one local OpenAI-compatible API.

- **Replaces:** ChatGPT desktop app, LM Studio
- **Backends:** Bundled `llama.cpp`, `stable-diffusion.cpp`, `whisper.cpp` and Kokoro TTS, with GGUF models from a built-in catalog or Hugging Face
- **Edge:** One local endpoint (`http://127.0.0.1:7878/v1`, no key) serves chat, vision, image, audio and embeddings, so scripts and other tools can use the same local models the app runs. MCP servers plug into chat as tools, and the app can run headless as just the gateway. An optional paid Pro tier is closed source; the core is AGPL-3.0.
### [Knovum](https://github.com/madebyzan/knovum)
`Rust` · `MIT` · `macOS / Windows desktop` · 🟡 active

Desktop workspace that keeps notes, PDFs, webpages and recordings in one local library and answers questions from them with the source named.

- **Replaces:** NotebookLM and Notion AI for material you keep on your own machine
- **Backends:** Ollama or any OpenAI-compatible endpoint, plus OpenAI, Anthropic, Gemini and others by choice; search, transcription and OCR need no model server
- **Edge:** Retrieval is anchored to the source rather than to a chunk, so an answer carries the page, paragraph or timestamp it came from, and Knovum re-marks that citation as stale when the underlying note or PDF is edited instead of letting the quote drift. whisper.cpp transcription with speaker diarization and PaddleOCR for scanned pages run locally over a LanceDB index on disk. AI answers need a model you connect yourself, and a cloud call sends only the context that task needs.


---

## Vector Databases

### [Qdrant](https://github.com/qdrant/qdrant)
`Rust` · `Apache-2.0` · 🟢 stable

Vector search engine with rich payload filtering, built for production.

- **Replaces:** Pinecone
- **Edge:** Written in Rust — predictable latency under load. Scalar/product/binary quantization cuts RAM dramatically. Filtered search stays accurate instead of degrading like naive pre/post-filtering.

### [Milvus](https://github.com/milvus-io/milvus)
`Go + C++` · `Apache-2.0` · 🟢 stable

Distributed vector database built for billion-scale workloads.

- **Edge:** Separated storage and compute, GPU indexing — the heaviest-duty option when the corpus genuinely is enormous. Milvus Lite covers local dev.

### [Weaviate](https://github.com/weaviate/weaviate)
`Go` · `BSD-3-Clause` · 🟢 stable

Vector database with built-in vectorization modules and a GraphQL API.

- **Edge:** Module system embeds data for you at ingest. Native hybrid (BM25 + vector) search and multi-tenancy.

### [Chroma](https://github.com/chroma-core/chroma)
`Rust + Python` · `Apache-2.0` · 🟢 stable

The batteries-included embedding database for AI applications.

- **Edge:** `pip install chromadb` and you have a working vector store in four lines. The right default for prototypes; scale out later if you must.

### [pgvector](https://github.com/pgvector/pgvector)
`C` · `PostgreSQL License` · 🟢 stable

Vector similarity search inside PostgreSQL.

- **Edge:** No new infrastructure. Your embeddings live next to your relational data with real transactions, joins, and backups. Start here unless you've measured a reason not to.

### [MongrelDB](https://github.com/visorcraft/MongrelDB)
`Rust` · `MIT OR Apache-2.0` · Embedded + server · 🟠 experimental

Columnar database with AI-native retrieval — dense ANN, sparse vectors, full-text, and metadata filters in one transactional engine.

- **Replaces:** Pinecone + a separate operational DB for RAG/agent memory
- **Edge:** Not a pure vector store — dense ANN, sparse, and full-text indexes share one transactional row store, so hybrid search with RRF fusion runs without a separate vector service, keeping SQL, encryption-at-rest, and multi-user access. Companion [MongrelDB Viewer](https://github.com/visorcraft/MongrelDB-Viewer) for schema, SQL, and ANN exploration.

---

## Embeddings & Rerankers

The retrieval quality layer. Swapping your embedding model usually beats swapping your vector database.

### [FlagEmbedding / BGE](https://github.com/FlagOpen/FlagEmbedding)
`Python` · `MIT` · 🟢 stable

The BGE family — BGE-M3 embeddings and the BGE reranker models.

- **Replaces:** OpenAI text-embedding-3, Cohere Embed, Cohere Rerank
- **Edge:** BGE-M3 does dense, sparse (lexical), and multi-vector retrieval from one model across 100+ languages, so you get hybrid search without running two systems. Pairing BGE-M3 with a BGE reranker is the default open retrieval stack, and it runs on your own hardware with no per-query cost.

### [Sentence Transformers](https://github.com/UKPLab/sentence-transformers)
`Python` · `Apache-2.0` · 🟢 stable

The library for computing, training, and fine-tuning text embeddings.

- **Edge:** the interface almost every open embedding model ships against — learn it once and every model on Hugging Face is available. Fine-tuning an embedding model on your own domain is usually the single highest-leverage RAG improvement, and this is how you do it.

---

## RAG Frameworks

### [LlamaIndex](https://github.com/run-llama/llama_index)
`Python + TypeScript` · `MIT` · 🟢 stable

The data framework for LLM applications — ingestion, indexing, retrieval, and agentic workflows over your data.

- **Edge:** Hundreds of data connectors (LlamaHub) and the deepest library of retrieval strategies — hierarchical, recursive, hybrid, auto-merging. When naive top-k retrieval isn't good enough, the fix is usually already implemented here.

### [RAGFlow](https://github.com/infiniflow/ragflow)
`Python` · `Apache-2.0` · 🟢 stable

RAG engine built on deep document understanding — layout-aware parsing of PDFs, tables, and scans.

- **Edge:** Document parsing is where most RAG systems actually fail. RAGFlow treats it as the core problem and shows you citation-grounded chunks so you can debug retrieval visually.

### [Dify](https://github.com/langgenius/dify)
`Python + TypeScript` · `Apache-2.0` (with conditions) · 🟢 stable

Production-ready platform for agentic workflows — visual builder, RAG pipeline, model management, and observability in one.

- **Replaces:** OpenAI GPTs platform, Vertex AI Agent Builder
- **Edge:** Non-engineers can build and ship an internal AI tool without touching code, while engineers keep API access to everything. Self-hosted, so your data stays put.

### [Docling](https://github.com/docling-project/docling)
`Python` · `MIT` · 🟢 stable

Parse PDF, DOCX, PPTX, HTML, and images into structured, LLM-ready formats.

- **Edge:** Layout and table-structure models that handle real-world documents. Plugs directly into LlamaIndex and LangChain.

### [Unstructured](https://github.com/Unstructured-IO/unstructured)
`Python` · `Apache-2.0` · 🟢 stable

Preprocessing library for ingesting unstructured documents into ML pipelines.

- **Edge:** Broadest format coverage. The workhorse behind many production ingestion pipelines.

### [LLMSlim](https://github.com/Thanatos9404/llmslim)
`Python` · `MIT` · library + CLI · 🟡 active

Fits retrieved documents, chat history and tool output into a token budget before the model call, with drop-in compressors for LangChain, LlamaIndex and Haystack.

- **Edge:** The default mode is extractive and runs no model: it keeps sentences from your input, chosen by query relevance (BM25), so the same input always gives the same context and nothing is paraphrased. Retrieved text is treated as untrusted, so imperative wording inside a document is never force-kept.

---

## Fine-Tuning & Training

### [Unsloth](https://github.com/unslothai/unsloth)
`Python` · `Apache-2.0` · 🟢 stable

Fine-tune LLMs roughly 2x faster with far less VRAM, without accuracy loss.

- **Edge:** Hand-written Triton kernels and a manual backprop engine. Makes fine-tuning a mid-size model on a single free Colab GPU realistic instead of aspirational.

### [Axolotl](https://github.com/axolotl-ai-cloud/axolotl)
`Python` · `Apache-2.0` · 🟢 stable

Post-training framework configured entirely through YAML — full fine-tune, LoRA, QLoRA, DPO, ORPO, and more.

- **Edge:** One config file describes the entire run, which makes experiments reproducible and diffable in git.

### [LLaMA-Factory](https://github.com/hiyouga/LLaMA-Factory)
`Python` · `Apache-2.0` · 🟢 stable

Unified fine-tuning for 100+ models, with a web UI.

- **Edge:** Zero-code training via LlamaBoard. The widest model coverage of any tuning toolkit.

### [PEFT](https://github.com/huggingface/peft)
`Python` · `Apache-2.0` · 🟢 stable

Hugging Face's parameter-efficient fine-tuning library — LoRA, QLoRA, adapters, prompt tuning.

- **Edge:** The reference implementation everything else builds on. Integrates directly with Transformers, Accelerate, and TRL.

### [Distilabel](https://github.com/argilla-io/distilabel)
`Python` · `Apache-2.0` · 🟢 stable

Synthetic data pipelines for SFT and preference tuning, from the Argilla team.

- **Edge:** treats dataset generation as a reproducible pipeline rather than a pile of one-off scripts, and loops through Argilla so a human can curate what the model generated. The bottleneck in fine-tuning is almost always data, not compute.

### [TRL](https://github.com/huggingface/trl)
`Python` · `Apache-2.0` · 🟢 stable

Train transformer models with reinforcement learning — SFT, DPO, GRPO, reward modeling.

- **Edge:** The standard path from a base model to an aligned, instruction-following one.

### [Fuuga](https://bitbucket.org/thorium/fuuga)
`F#` · `Unlicense` · `Library + CLI` · 🟡 active

Builds, pre-trains, fine-tunes and serves LLMs in F#/.NET on TorchSharp, with no Python.

- **Edge:** One typed .NET codebase covers the whole pipeline (BPE tokenizer, ingestion, pre-training, LoRA/QLoRA/DPO/GRPO, donor-weight import from Hugging Face safetensors and GGUF, RAG, GGUF export for llama.cpp/Ollama) on CPU or CUDA, so a .NET shop can train and run models offline without a Python stack.

---

## Evals, Testing & Guardrails

### [promptfoo](https://github.com/promptfoo/promptfoo)
`TypeScript` · `MIT` · 🟢 stable

Test and evaluate prompts, agents, and RAG systems — plus LLM red teaming and vulnerability scanning.

- **Edge:** Declarative test cases in YAML that run in CI. Side-by-side model comparison plus adversarial red-teaming in one tool. Local-first — your prompts never leave your machine.

### [agent-inspect](https://github.com/rajudandigam/agent-inspect)
`TypeScript` · `MIT` · CLI · 🟡 active

Local-first toolkit that records TypeScript agent runs and fails CI when the tool path is wrong.

- **Replaces:** Hosted agent-trace dashboards for local debug and trajectory CI checks
- **Backends:** Custom TypeScript agents, LangChain/LangGraph, Vercel AI SDK, OpenAI Agents JS
- **Edge:** Deterministic trajectory checks on saved JSONL with no model key, account, or default upload. A completed answer can still fail when a forbidden tool ran.

### [Cage](https://github.com/vitalik1921/cage)
`TypeScript` · `MIT` · CLI + agent hooks · 🟡 active

Deterministic contract harness that links Markdown specs to TypeScript implementations, invariant-linked tests, and review freshness.

- **Replaces:** Manual spec-to-code and test-traceability checklists
- **Backends:** Claude Code, Codex
- **Edge:** Parses `*.cage.mdx` specs into TypeScript contract checks, tracks `@invariant`/`@covers` links, and fingerprints spec, code, test, and import material to detect stale reviews. It does not run tests or prove semantic correctness.

### [agent-qa](https://github.com/vostride/agent-qa)
`TypeScript` · `FSL-1.1-ALv2` (fair-code; converts to `Apache-2.0`) · CLI, dashboard, MCP · 🟠 experimental

The self-improving QA agent for software teams, with natural-language web and mobile tests that adapt when user interfaces change.

- **Backends:** OpenAI- and Anthropic-compatible endpoints, Gemini, and local models
- **Edge:** Stores product, suite, test, and healed-step observations as versioned execution memory, then reuses that context on later runs. Ships a dashboard, CLI, MCP server, and three agent skills in one repository.

### [ClawBench](https://github.com/reacher-z/ClawBench)
`Python` · `Apache-2.0` · Docker/browser harness · 🟡 active

Evaluate web agents on 153 everyday tasks across 144 live websites, with the final submission request intercepted to keep runs side-effect-free.

- **Edge:** Captures session replay, screenshots, HTTP traffic, browser actions, and agent messages in one reproducible run, making failures diagnosable beyond a final pass/fail score.

### [WebsiteBench](https://github.com/TIGER-AI-Lab/WebsiteBench)
`Python` · `Apache-2.0` (code) · Harbor/Docker benchmark · 🟠 experimental

Evaluate coding agents reconstructing full-stack websites through browser exploration.

- **Edge:** Uses native Harbor task directories, an explicit candidate compile/runtime contract and a separate no-network verifier; complete task artifacts follow the linked HF access process.

### [create-evals](https://github.com/AgnostAI/create-evals)
`TypeScript` · `MIT` · CLI + coding-agent skill · 🟠 experimental

Runs your AI agent on realistic cases, reviews every transcript for mistakes, and turns the failures you confirm into tests.

- **Replaces:** Hand-written eval suites and manual transcript review
- **Backends:** Runs inside Claude Code, Codex or Cursor; works on agents in TypeScript, Python or anything with a command
- **Edge:** Chat agents get simulated users with goals, and tools that reach the outside world are pointed at in-memory fakes or a test account while other network is blocked. Each confirmed failure becomes a checked-in TypeScript `scenario` that asserts on what the agent did (state) and what it said, so the suite fails today on real bugs instead of passing on guessed cases.

### [DeepEval](https://github.com/confident-ai/deepeval)
`Python` · `Apache-2.0` · 🟢 stable

"Pytest for LLMs" — unit-test LLM outputs with research-backed metrics.

- **Edge:** Feels like a normal test suite. G-Eval, faithfulness, answer relevancy, hallucination, and RAG-specific metrics run locally on the model of your choice.

### [Ragas](https://github.com/explodinggradients/ragas)
`Python` · `Apache-2.0` · 🟢 stable

Evaluation toolkit for RAG pipelines.

- **Edge:** Splits retrieval quality from generation quality, so you know which half to fix. Can synthesize a test set from your own documents.

### [Guardrails](https://github.com/guardrails-ai/guardrails)
`Python` · `Apache-2.0` · 🟢 stable

Add input/output validators to LLM applications — structure, safety, PII, and custom rules.

- **Edge:** Validators are composable and re-ask the model on failure rather than just erroring out.

### [NeMo Guardrails](https://github.com/NVIDIA/NeMo-Guardrails)
`Python` · `Apache-2.0` · 🟢 stable

Programmable rails for conversational systems, defined in the Colang modeling language.

- **Edge:** Dialogue-level control — keep a bot on topic, block jailbreaks, enforce a conversation flow.

### [Garak](https://github.com/NVIDIA/garak)
`Python` · `Apache-2.0` · 🟢 stable

LLM vulnerability scanner — probes for prompt injection, jailbreaks, data leakage, and toxicity.

- **Edge:** `nmap` for language models. Run it before you ship, not after the incident.

### [YYLO Benchmark](https://github.com/yylo-dev/yylo-benchmark)
`TypeScript` · `MIT` · CLI · 🟡 active

Thin trusted-host experiment runner for historical Ledger tasks, supplied coding prompts, and workflows — compare models, harnesses and configurations, then evaluate retained outputs with different checks or judges later.

- **Replaces:** Ad-hoc multi-model coding-agent experiment scripts
- **Backends:** Runs selected coding-agent harnesses locally; tests require no paid provider calls
- **Edge:** Reviewed cases fan out to independent attempts whose retained outputs are re-evaluated later with new checks or judges — comparison rows stay separate from judge opinions, and the runner never chooses a winner.

### [Ponder](https://github.com/Quinnod345/ponder)
`JavaScript` · `MIT` · CLI + Agent skill · 🟡 active

Zero-dependency cognitive verification CLI and agent skill that enforces an 8-stage deliberation protocol and a mathematical convergence gate before an AI agent finishes a review or code change.

- **Replaces:** Ad-hoc single-pass LLM self-review prompts and manual review checklists
- **Backends:** Claude Code, Cursor, Codex, OpenClaw, and any terminal-capable coding agent
- **Edge:** Tracks explicit work units, predictions, adversarial lens evaluations (`skeptic`, `builder`, `dreamer`, `empath`), and per-pass deltas in `.ponder/sessions/`, requiring 100% unit coverage and bounded novelty and churn before `ponder verify` exits 0. It verifies coverage and convergence of the agent's deliberation state rather than executing application test suites.

### [EvalShift](https://github.com/evalshift/evalshift-cli)
`Python` · `Apache-2.0` · CLI + GitHub Action · 🟢 stable

Regression-test an LLM app or agent before switching models: replay the same cases on the current and the candidate model and see what changed.

- **Replaces:** Ad-hoc side-by-side model comparison scripts and spreadsheets
- **Backends:** Any model LiteLLM supports, including self-hosted endpoints (vLLM, Ollama)
- **Edge:** Built around paired comparisons: per-case tool-call and output diffs, paired tests with confidence intervals and multiple-comparison correction, and a policy verdict that can gate a PR. A capture SDK records real production runs to use as the test set.

### [LEEVAR Battery](https://github.com/forevercrab321-svg/leevar-battery)
`TypeScript` · `MIT` · CLI (Deno) · 🟠 experimental

Runs 18 tests of AI agent behavior across 6 dimensions on your own machine, graded by a judge model you choose.

- **Replaces:** Ad-hoc manual review of agent transcripts and one-off judge prompts
- **Backends:** OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter, Ollama (local, no key), or any OpenAI-compatible endpoint, as the judge
- **Edge:** A test the sample has no evidence for is reported `NOT TESTED` and left out of the grade instead of being guessed, and no grade is issued when fewer than 13 of 18 tests found evidence. Each failed test comes with why it likely happens, which layer to change, and how to check the fix. An offline `check-code` pattern check for five fault shapes in Python and TypeScript needs no model or network, and it misses many real cases.

### [Prismor](https://github.com/PrismorSec/prismor)
`Python` · `Apache-2.0` · CLI · 🟢 stable

Runtime guardrails for AI coding agents: checks each tool call against your policy before it runs.

- **Replaces:** Hand-written agent hooks and blind auto-approve
- **Backends:** Claude Code, Codex, Cursor, OpenCode, Copilot and other agents; MCP servers through its gateway
- **Edge:** Swaps registered secrets for placeholders so real values stay out of the model's context. Observe mode only logs; enforce mode blocks

### [Supposing](https://github.com/simulplatform-ai/supposing)
`Python` · `Apache-2.0` · Library + CLI + MCP server · 🟡 active

Ranks documents or model outputs with an LLM judge that compares them two at a time against a rubric written in plain words.

- **Replaces:** Ad-hoc judge prompts that score each item alone, and manual side-by-side review
- **Backends:** OpenRouter, Anthropic, any OpenAI-compatible endpoint (Ollama, vLLM, LM Studio), or a local Claude Code login
- **Edge:** Swiss-round pairing with a random first position, Bradley-Terry ratings fitted to all verdicts, and a 90% range of ranks for every item, so items whose ranges overlap read as ties. Each ranking comes with judge checks (first-position win rate, split-half reliability, length correlation), `--dry-run` prints the planned calls before any are made, and a backtest compares a ranking with past human decisions.

### [hemmingway-bench](https://github.com/lukeckprobierts/hemmingway-bench)
`JavaScript` · `MIT` · CLI + Library · 🟡 active

Zero-dependency Node.js (`>=18`) CLI and library for measuring Time-To-First-Token (`ttftMs`), end-to-end streaming latency (`totalMs`), and generation throughput (`tok/s`) on any OpenAI-compatible `/v1/chat/completions` endpoint.

- **Replaces:** Ad-hoc curl timing loops and custom SSE benchmark scripts when comparing inference providers
- **Backends:** Any OpenAI-compatible `/v1/chat/completions` endpoint via `--base-url` (defaults to Hemmingway Cloud)
- **Edge:** Uses native Node.js `fetch` and `ReadableStream` with configurable warmup runs, concurrent workers (`--concurrency`), and `min`/`p50`/`p95`/`max`/`mean` output in Markdown or JSON. **Known limits:** Measures streaming latency and throughput only — it does not score answer quality or tool accuracy.

### [lake-gate](https://github.com/getlake/lake-gate)
`JavaScript` · `MIT` · CLI + Claude Code hook + GitHub Action + MCP server · 🟡 active

Plan-approval gate for coding agents (Claude Code, Cursor): the agent's plan is saved to the pull request, a teammate approves that exact version, and the agent is held until it is approved.

- **Replaces:** Approving an agent's plan with a "yes" in chat that nothing enforces
- **Backends:** Claude Code, Cursor; other agents through the CLI
- **Edge:** Approval is bound to a plan version (`/lake approve <id>@<version>`), so editing one word of the plan drops the approval. A Claude Code `PreToolUse` hook denies file edits and non-read-only shell commands until the current plan version is approved, and a GitHub Action sets a `lake/plan-approval` status that can be made required so unapproved plans can't merge. Optional budget approval: above a configured dollar amount, a named budget approver must also approve.

### [Agent Reliability Analyzer](https://github.com/trustabl/agent-reliability-analyzer)
`Go` · `Apache-2.0` · CLI + MCP server + Claude Code plugin · 🟡 active

Scans AI agent and MCP server code for reliability and security misconfigurations with deterministic rules, then applies suggested fixes as targeted edits.

- **Replaces:** Manual review of agent code for missing timeouts, unrestricted tool grants and similar misconfigurations
- **Edge:** Deterministic static analysis with no code upload and no LLM in the scan, so the same repo gives the same findings every run. Rules are scoped to one SDK and one language, the agent (not the repo) is the unit of analysis, and output comes as JSON or SARIF with CI-friendly exit codes. Also runs as a local stdio MCP server (`trustabl mcp`) so a coding agent can scan code it just wrote.

### [Layer Guard](https://github.com/ztxtech/layer-guard)
`Python` · `MIT` · CLI + MCP server + pre-write hook · 🟠 experimental

Checks where a new file belongs against category rules before a coding agent writes it, suggests an allowed folder, and issues short-lived receipts when the path is accepted.

- **Replaces:** Manual review of new file paths and ad-hoc folder rules in agent prompts
- **Backends:** Claude Code, Codex, DeepSeek Harness, Magpie, Cursor, Cline, Pi, and other hosts through the stdio MCP server or a JSON pre-write hook adapter
- **Edge:** TOML rules map each category to allowed paths, a preferred folder, and a severity, with merged global exclusions and per-category project overrides. On hosts that invoke the hook, a misplaced path such as `src/test_cart.py` is denied with the concrete suggestion `tests/test_cart.py`, and a 10-minute receipt lets the retry pass; the scope section states that direct shell redirections, hosts that ignore hooks, and non-macOS sandboxing remain outside enforcement.

---

## Observability & LLMOps

### [Langfuse](https://github.com/langfuse/langfuse)
`TypeScript` · `MIT` (core) · 🟢 stable

Open-source LLM engineering platform — tracing, evals, prompt management, and cost tracking.

- **Replaces:** LangSmith
- **Edge:** MIT-licensed core that you can genuinely self-host. Framework-agnostic via OpenTelemetry. Nested traces make multi-agent debugging tractable, and prompt versioning decouples prompt changes from deploys.

### [Phoenix](https://github.com/Arize-ai/phoenix)
`Python + TypeScript` · `Elastic-2.0` · 🟢 stable

AI observability and evaluation, built on OpenTelemetry and OpenInference.

- **Edge:** Runs in a notebook for local debugging or as a server for production. Strong embedding-drift and retrieval-quality visualizations.

### [OpenLLMetry](https://github.com/traceloop/openllmetry)
`Python + TypeScript` · `Apache-2.0` · 🟢 stable

OpenTelemetry instrumentation for LLM applications.

- **Edge:** Standards-based — ship traces to Datadog, Honeycomb, Grafana, or whatever you already run. No new observability vendor.

### [agent-watch](https://github.com/soul-sol/agent-watch)
`POSIX shell` · `MIT` · CLI · 🟠 experimental

Monitors background Claude Code and Codex jobs as RUNNING, DONE, FAILED, or STALL from process, exit-code, and log-tail signals.

- **Edge:** Separates transport failures from credential failures before workers start by probing without credentials in the child process, then runs the optional auth probe only after reachability succeeds.

### [Helicone](https://github.com/Helicone/helicone)
`TypeScript` · `Apache-2.0` · 🟢 stable

Observability platform for LLM apps — one-line proxy integration, caching, and rate limiting.

- **Edge:** Change your base URL and you have logging. Lowest-friction start of any tool in this section.

### [Mydentify AI Model Cost Calculator](https://github.com/mitdralla/mydentify-ai-model-cost-calculator)
`JavaScript` · `MIT` · Browser app · 🟠 experimental

Dependency-free browser calculator for estimating AI model API costs from request volume, input and output tokens, cached input, and fixed per-request charges.

- **Edge:** Runs locally without API keys, accounts, cookies, analytics, or server-side processing. The tested formula separates cached from uncached input and keeps provider-specific pricing assumptions visible so estimates can be reviewed before a real bill is incurred.

### [OrcaReplay](https://github.com/Continuum-AI-Corp/OrcaReplay)
`TypeScript` · `Apache-2.0` · 🟢 stable

Records a coding agent's exchange with its model provider and replays the run offline with no model called.

- **Edge:** The other tools here tell you what happened; this one runs it again. Replay serves the recorded turns with no provider contacted and nothing spent, and `--from N --model M` replays a prefix then continues on a different model, so the model is the only variable. Captures at the HTTP boundary rather than through instrumentation — aider, OpenHands and goose from the sections above are covered, along with Claude Code and the Vercel AI SDK. The trace format is specified separately under CC BY 4.0, so a recording outlives the CLI.

### [Caprock](https://github.com/dspv/caprock)
`Go + TypeScript` · `Apache-2.0` · Desktop app + CLI · 🟡 active

Local dashboard for the coding agents you run (Claude Code, Codex, Gemini CLI, OpenCode and more): each session live, what it cost, its pull requests and CI, and which one is waiting on you or stuck.

- **Edge:** Reads the agents' own session files on your machine instead of proxying their API traffic, so it needs no base-URL change, account or telemetry and also covers subscription plans. Keeps a per-repository record of the decisions agents made, which the next agent can query through a read-only MCP server (`caprock mcp`), and flags a session repeating the same tool call.

### [TokenDefrag](https://github.com/yuseferi/token-defrag)
`Go` · `MIT` · CLI · 🟡 active

Cuts prompt tokens in long Claude Code and OpenCode sessions by shortening bulky tool output before the model reads it, with an opt-in live mode and offline savings estimates.

- **Edge:** Prices cache reads, writes and rebuilds separately and charges every history edit, so estimates account for prompt-cache cost. On the author's own 30-day history, estimated savings were 26% on sessions of 200+ calls and 9.9% overall; in a hosted OpenCode test on a noisy failed build, live mode sent 28.4% fewer prompt tokens while the task still passed (one task, one pair of runs). Keeps originals locally for recovery, and has a shadow mode that measures without rewriting.

### [lake-meter](https://github.com/getlake/lake-meter)
`JavaScript` · `MIT` · CLI + Claude Code hooks + MCP server · 🟡 active

Per-run cost cap for Claude Code: when a run reaches a cap you set (dollars, tokens or a share of your 5-hour window), the next tool call becomes a permission prompt, and in unattended modes the turn ends.

- **Backends:** Claude Code (caps and receipts); the MCP plan estimate also works in Cursor
- **Edge:** Unlike dashboards that report spend after the fact, the cap is enforced before each tool call through a `PreToolUse` hook, so a looping run stops and asks instead of running on. Yes continues with +50% headroom, No stops there. It reads token usage from Claude Code's session transcripts and prices it at list prices, matching Claude Code's own `total_cost_usd` in its tests, and in plan mode it rates each step and recommends a cheaper model per step. Local only, no network requests, no telemetry.

### [ai-model-retirement-scanner](https://github.com/Donrulezz/ai-model-retirement-scanner)
`JavaScript` · `MIT` · CLI · 🟠 experimental

Finds model IDs in code, config files and exported n8n workflows that a provider is about to shut down, and lists each one with its shutdown date and replacement.

- **Backends:** Model IDs from OpenAI, Anthropic, Google, Azure OpenAI and Microsoft Foundry, including OpenRouter, Bedrock and Vertex spellings
- **Edge:** Reads files instead of traffic, so it also finds models that no request has hit yet, and it reports n8n nodes whose export leaves the default model out. `--fail-within 60` exits with code 1 in CI when something shuts down within 60 days. No dependencies, API keys or network requests; the dates come from a `registry.json` in the repo, so pull it again for new ones.

---

## Speech, Vision & Multimodal

### [Whisper](https://github.com/openai/whisper) / [faster-whisper](https://github.com/SYSTRAN/faster-whisper) / [whisper.cpp](https://github.com/ggml-org/whisper.cpp)
`MIT` · 🟢 stable

Speech-to-text: the original model, the CTranslate2 port (substantially faster), and the C++ port (runs anywhere).

- **Replaces:** Google Speech-to-Text, AssemblyAI
- **Edge:** State-of-the-art multilingual ASR for free, on your own hardware. `whisper.cpp` runs real-time transcription on a laptop CPU.

### [WhisperX](https://github.com/m-bain/whisperX)
`Python` · `BSD-2-Clause` · 🟢 stable

Whisper plus word-level timestamps and speaker diarization.

- **Edge:** If you need to know *who* said *what, when* — subtitles, meeting notes — this is the one.

### [Yap MCP](https://github.com/founden-bot/yap-mcp)
`JavaScript` · `MIT` · MCP server + CLI · 🟠 experimental

Local MCP server and CLI that transcribes audio and video files on your own computer with NVIDIA Parakeet TDT v3 through sherpa-onnx, so a coding agent can read a recording without a speech API.

- **Replaces:** cloud speech-to-text APIs (AssemblyAI, Google Speech-to-Text) for agent transcription tasks
- **Edge:** Runs from `npx` on the CPU with no API key, account or upload, and one multilingual model covers 25 European languages with automatic language detection. **Known weakness:** the first run downloads a model of about 670 MB, and its `search_dictations` tool only returns data when the closed-source Yap desktop app is installed.

### [Kokoro](https://github.com/hexgrad/kokoro) / [Piper](https://github.com/OHF-Voice/piper1-gpl)
`Apache-2.0` / `GPL-3.0` · 🟢 stable

Text-to-speech. Kokoro is a tiny (~82M parameter) model with quality far above its weight class; Piper is optimized for devices as small as a Raspberry Pi.

- **Replaces:** ElevenLabs
- **Edge:** Real-time TTS on CPU. Kokoro's small footprint makes it viable to bundle inside an app.

### [Pipecat](https://github.com/pipecat-ai/pipecat)
`Python` · Library · 🟢 stable

Framework for real-time voice and multimodal conversational agents.

- **Replaces:** Vapi, Retell
- **Edge:** pluggable STT/TTS/LLM stages over WebRTC, plus speech-to-speech model support, so you can assemble a voice agent from open parts instead of renting a platform. **Known weakness:** maintainers' own issue tracker documents pipeline freezes, zombie function-call handlers after timeout, and multi-second latency in production. The linear pipeline model also fits multi-party conversation badly. Expect real engineering effort.

### [LiveKit Agents](https://github.com/livekit/agents)
`Python + Node` · `Apache-2.0` · Framework · 🟢 stable

Realtime agent framework built on LiveKit's WebRTC infrastructure.

- **Replaces:** Vapi, Retell
- **Edge:** the room/participant model handles multi-party and interruption natively, where a linear pipeline has to fake it. If your voice agent needs more than one human in the call, start here rather than with a pipeline framework.

### [ComfyUI](https://github.com/comfyanonymous/ComfyUI)
`Python` · `GPL-3.0` · 🟢 stable

Node-based interface for diffusion models — image, video, and audio generation pipelines.

- **Replaces:** Midjourney, DALL·E
- **Edge:** The graph *is* the program — every step is inspectable and reproducible, and workflows are shareable as JSON. Supports essentially every open image/video model within days of release.

### [Breatic](https://github.com/orime-org/breatic)
`TypeScript` · `AGPL-3.0-only` · Web application / self-hostable · 🟡 active

Collaborative creation workspace with shared documents, AI media canvases, and project-aware agent proposals reviewed by people.

- **Replaces:** Separate brief documents and media-reference boards within a creative project; no full proprietary-suite replacement is claimed.
- **Backends:** Configured AI model providers; Cloudflare R2 storage is required by the documented setup.
- **Edge:** Document and canvas Spaces share project context, with Yjs/Hocuspocus collaborative state and explicit review before agent-proposed document changes are applied. This is an application implementation to inspect and deploy internally, not a model, coding agent, or promise to solve every concurrent-edit edge case.


### [Surya](https://github.com/datalab-to/surya)
`Python` · `GPL-3.0` (commercial exceptions) · 🟡 active

Document OCR, layout analysis, and reading-order detection in 90+ languages.

- **Edge:** Layout, reading order, and table structure — not just raw character recognition. Essential upstream of any document RAG.

---

### [AudioSmith](https://github.com/hehehai/AudioSmith)
`AGPL-3.0` · 🟢 active · [Website](https://actnow.dev/audiosmith)

Local-first macOS studio for text-to-speech, voice design, voice cloning, multi-speaker audiobooks, video dubbing, and transcription on Apple Silicon.

- **Replaces:** ElevenLabs, Murf AI
- **Edge:** Runs completely offline on Apple Silicon Macs with no cloud upload or subscription.

### [VoxtMini](https://github.com/hehehai/VoxtMini)
`Apache-2.0` · 🟢 active · [Website](https://actnow.dev/voxtmini)

Local-first macOS voice dictation, translation, and rewrite in any app on Apple Silicon, with optional remote model support.

- **Replaces:** Wispr Flow, Superwhisper
- **Edge:** Speak in any focused Mac app and transcribe, translate, or rewrite text on-device.


### [HyperFrames](https://github.com/heygen-com/hyperframes)
`TypeScript` · `Apache-2.0` · CLI / library / agent skills · 🟡 active

Framework and CLI that renders HTML, CSS and JavaScript animations to MP4 video, with agent skills so Claude Code, Codex or Cursor can write the compositions.

- **Replaces:** Remotion, After Effects templates for code-driven video
- **Edge:** Each frame is captured by seeking the animation timeline in headless Chrome and encoded with FFmpeg, so a render is deterministic: the same composition gives the same MP4. Compositions are plain HTML with GSAP, Lottie or Three.js instead of a framework-specific component model.

### [Plainsay](https://github.com/conrader/plainsay)
`Swift` · `MIT` · `macOS menu bar app` · 🟡 active · [Website](https://plainsay.app)

Native Apple silicon macOS menu bar dictation app that runs WhisperKit or FluidAudio Parakeet locally and inserts transcribed text directly at the cursor.

- **Replaces:** Wispr Flow, Superwhisper
- **Backends:** WhisperKit, FluidAudio Parakeet (local on-device); optional hosted Cloud mode (US$4/month or US$40/year, VAT included)
- **Edge:** Built natively in Swift and AppKit (~12 MB signed & notarized DMG, or `brew install --cask conrader/plainsay/plainsay`) with no Electron runtime, no account required for Local mode, and push-to-talk or tap-to-toggle insertion in any focused macOS 14+ app.


## Low-Code / Visual Builders

### [n8n](https://github.com/n8n-io/n8n)
`TypeScript` · `Sustainable Use License` (fair-code, source-available) · 🟢 stable

Workflow automation with native AI agent nodes — hundreds of integrations, self-hostable.

- **Replaces:** Zapier, Make
- **Edge:** Drop to JavaScript in any node when the visual builder runs out. AI agent nodes make it a legitimate agent runtime, not just a trigger-action tool. **Note:** fair-code, not OSI-approved — read the license before commercial use.

### [Flowise](https://github.com/FlowiseAI/Flowise)
`TypeScript` · `Apache-2.0` (with conditions) · 🟢 stable

Drag-and-drop builder for LLM flows and agents.

- **Edge:** Fastest way to prototype a RAG chatbot visually and expose it as an API or embeddable widget.

### [Langflow](https://github.com/langflow-ai/langflow)
`Python` · `MIT` · 🟢 stable

Visual framework for building multi-agent and RAG applications.

- **Edge:** Every visual component maps to real Python you can export and own. A good bridge between prototype and production code.

---

## Open-Source Alternatives Cheat Sheet

| You're paying for | Use instead |
|---|---|
| GitHub Copilot | [Continue](https://github.com/continuedev/continue), [Tabby](https://github.com/TabbyML/tabby), [aider](https://github.com/Aider-AI/aider) |
| Cursor / Windsurf | [Cline](https://github.com/cline/cline), [OpenCode](https://github.com/sst/opencode), [Continue](https://github.com/continuedev/continue), [BitFun](https://github.com/GCWing/BitFun), [Atomic Agent](https://github.com/AtomicBot-ai/atomic-agent) |
| Devin | [OpenHands](https://github.com/All-Hands-AI/OpenHands), [Goose](https://github.com/block/goose), [SWE-agent](https://github.com/SWE-agent/SWE-agent), [LoopTroop](https://github.com/looptroop-ai/LoopTroop), [5dive](https://github.com/5dive-ai/5dive), [ProPR](https://github.com/integry/propr) |
| CodeRabbit / Copilot code review | [CodeOtter](https://github.com/dharmeshgurnani/CodeOtter) |
| Claude Design / Figma Make | [Open Design](https://github.com/nexu-io/open-design) |
| ChatGPT desktop / Copilot assistant | [OpenClaw](https://github.com/openclaw/openclaw), [Hermes Agent](https://github.com/NousResearch/hermes-agent) |
| Bolt.new / v0 / Lovable | [bolt.diy](https://github.com/stackblitz-labs/bolt.diy), [OpenUI](https://github.com/wandb/openui), [Dyad](https://github.com/dyad-sh/dyad), [a7S Builder](https://github.com/A7s-AI/a7s-builder) |
| ChatGPT Plus / Claude Pro | [Open WebUI](https://github.com/open-webui/open-webui), [LibreChat](https://github.com/danny-avila/LibreChat), [Jan](https://github.com/menloresearch/jan), [Off Grid AI Desktop](https://github.com/off-grid-ai/OGAD) |
| OpenAI API (inference) | [vLLM](https://github.com/vllm-project/vllm), [Ollama](https://github.com/ollama/ollama), [LocalAI](https://github.com/mudler/LocalAI), [SGLang](https://github.com/sgl-project/sglang) |
| OpenAI Assistants API | [Letta](https://github.com/letta-ai/letta), [Dify](https://github.com/langgenius/dify) |
| Pinecone | [Qdrant](https://github.com/qdrant/qdrant), [pgvector](https://github.com/pgvector/pgvector), [Chroma](https://github.com/chroma-core/chroma), [MongrelDB](https://github.com/visorcraft/MongrelDB) |
| LangSmith | [Langfuse](https://github.com/langfuse/langfuse), [Phoenix](https://github.com/Arize-ai/phoenix) |
| OpenRouter | [LiteLLM](https://github.com/BerriAI/litellm) proxy |
| ElevenLabs | [Kokoro](https://github.com/hexgrad/kokoro), [Piper](https://github.com/OHF-Voice/piper1-gpl) |
| AssemblyAI / Deepgram | [faster-whisper](https://github.com/SYSTRAN/faster-whisper), [WhisperX](https://github.com/m-bain/whisperX) |
| Midjourney / DALL·E | [ComfyUI](https://github.com/comfyanonymous/ComfyUI) |
| Zapier / Make | [n8n](https://github.com/n8n-io/n8n) |
| Vapi / Retell | [LiveKit Agents](https://github.com/livekit/agents), [Pipecat](https://github.com/pipecat-ai/pipecat) |
| Cohere Embed / Rerank | [FlagEmbedding / BGE](https://github.com/FlagOpen/FlagEmbedding) |
| Browserbase / Stagehand | [browser-use](https://github.com/browser-use/browser-use), [Jet Browser](https://github.com/masakaai/jet-browser), [Skyvern](https://github.com/Skyvern-AI/skyvern) |
| OpenAI GPTs platform | [Dify](https://github.com/langgenius/dify), [Flowise](https://github.com/FlowiseAI/Flowise) |

---

## Choosing Your Stack

Start small. Every layer below is optional until it isn't.

**Solo developer, local-first, zero API cost**
```
Ollama → Continue (editor) + aider (terminal) → Open WebUI (chat)
```

**Small team shipping an AI product**
```
LiteLLM proxy → LangGraph or CrewAI → pgvector → Langfuse → promptfoo in CI
```

**Enterprise, self-hosted, compliance-bound**
```
vLLM (own GPUs) → LiteLLM (keys/budgets) → Qdrant → Dify or LangGraph
  → Langfuse (tracing) → Garak + NeMo Guardrails (safety)
```

**Document-heavy RAG**
```
Docling or RAGFlow (parsing) → LlamaIndex (retrieval) → Qdrant → Ragas (eval)
```

Three rules that save the most time:

1. **Put a gateway in front of your models from day one.** LiteLLM costs an afternoon and buys you provider switching, budgets, and fallbacks forever.
2. **Use Postgres + pgvector until you have measured a reason not to.** Most "we need a vector database" problems are actually retrieval-quality problems.
3. **Add tracing before you add features.** Debugging an untraced multi-agent system is guesswork.

---


## Public Data APIs (Apify)

- [Public Records MCP](https://github.com/GeminiGeorge22/publicrecords-mcp) - 18 Apify-hosted MCP servers for public data: SAM.gov, Grants.gov, USAspending, EU TED and UK tenders, city council meetings, Ashby/Greenhouse/Lever/SmartRecruiters jobs, company social links, Google Ads Transparency, Etsy sales, sports odds, Spotify play counts.
- [AlphaOSINT MCP Servers](https://github.com/johnisanerd/alphaosint-mcp-servers) - 21 Apify-hosted remote MCP servers, one typed tool each, including YouTube transcripts, Google Jobs, Flights, Hotels, Scholar, Shopping, Local and AI Overviews, Baidu, Bing Copilot and Yandex reverse image search, Workday careers, LinkedIn people search and Learning, Crunchbase, startup investors and US Congress trades. The repo (configs and docs) is MIT; the Actors behind it are closed source and bill to your own Apify account.

## Contributing

PRs welcome. See [CONTRIBUTING.md](docs/community/contributing.md).

The bar for inclusion:

- OSI-approved license (source-available tools are allowed but must be labeled)
- Meaningfully maintained — commits within the last 6 months
- Solves a problem a developer actually has
- The entry explains *why you'd choose it*, not just what it does

## Contributors
<a href="https://github.com/Sami-Uysal/awesome-open-ai-developer-tools/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Sami-Uysal/awesome-open-ai-developer-tools" />
</a>

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](LICENSE)

To the extent possible under law, contributors have waived all copyright and related rights to this work.
