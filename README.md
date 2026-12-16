# Elastic Showcase

Interactive, browser-based presentation apps that demonstrate Elastic features — built for customer conversations, demos, and enablement. Each runs entirely in the browser with no backend.

**[Showcases](#live-showcases)** · **[Using a showcase](#using-a-showcase)** · **[Build your own →](docs/BUILDING.md)**

---

## Live Showcases

Expand a pillar to see its showcases. Click a URL to open it, or right-click to copy it / open it in a new window. ⭐ = start here.

<details>
<summary><b>Search</b> · Search AI Serverless, Search Use Cases</summary>

| Showcase | What it covers | URL | Folder | Scenes |
|---|---|---|---|--:|
| **Search AI Serverless** | Search AI Lake, Search Power, vector search, zero-ops | [https://elastic-search-ai-serverless.vercel.app](https://elastic-search-ai-serverless.vercel.app) | `elastic-search-ai-serverless/` | 10 |
| **Search Use Cases** | Full-text, vector, semantic, hybrid search, RAG, 8 patterns | [https://elastic-search-use-cases-showcase.vercel.app](https://elastic-search-use-cases-showcase.vercel.app) | `search-use-cases/` | 11 |

</details>

<details>
<summary><b>Observability</b> · Elastic Observability, Elastic nightshift</summary>

| Showcase | What it covers | URL | Folder | Scenes |
|---|---|---|---|--:|
| **Elastic Observability** | Unified logs, metrics, traces, and AIOps at any scale | [https://what-is-observability.vercel.app](https://what-is-observability.vercel.app) | `what-is-observability/` | 10 |
| **What is Elastic nightshift** | AI SRE in Observability: detection, investigations, context (tech preview) | [https://what-is-nightshift.vercel.app](https://what-is-nightshift.vercel.app) | `what-is-nightshift/` | 15 |

</details>

<details>
<summary><b>Security</b> · Security Overview, AlertZero, What is Elastic Defend</summary>

| Showcase | What it covers | URL | Folder | Scenes |
|---|---|---|---|--:|
| **Elastic Security Overview** | Agentic SIEM + XDR, AI detection, automation | [https://elastic-security-overview.vercel.app](https://elastic-security-overview.vercel.app) | `elastic-security-overview/` | 11 |
| **AlertZero** | Agentic AI SOC: Watches, Proposed Actions (tech preview) | [https://elastic-alertzero-preview.vercel.app](https://elastic-alertzero-preview.vercel.app) | `alertzero/` | 12 |
| **What is Elastic Defend** | Endpoint protection explained: layers, install, response, tuning | [https://elastic-what-is-defend.vercel.app](https://elastic-what-is-defend.vercel.app) | `what-is-elastic-defend/` | 14 |

</details>

<details>
<summary><b>Platform</b> · What is Elastic? ⭐, Cloud Serverless, Deployment Options, AutoOps, Platform Workflows, Agent Builder, Agent Builder Skills, Self-Managed Licensing, Cloud Feature Matrix</summary>

| Showcase | What it covers | URL | Folder | Scenes |
|---|---|---|---|--:|
| **What is Elastic?** | Start here: the Search AI Platform, Search, Obs, Security | [https://what-is-elastic.vercel.app](https://what-is-elastic.vercel.app) | `what-is-elastic/` | 10 |
| **Elastic Cloud Serverless** | Serverless overview, project types, Hosted vs Serverless | [https://elastic-serverless-showcase.vercel.app](https://elastic-serverless-showcase.vercel.app) | `elasticsearch-serverless/` | 9 |
| **Elastic Deployment Options Comparison** | Self-Managed vs Hosted vs Serverless: who owns what | [https://elastic-stack-deployment-options-showcase.vercel.app](https://elastic-stack-deployment-options-showcase.vercel.app) | `elastic-deployment-options/` | 9 |
| **AutoOps via Cloud Connect** | Connect self-managed clusters to AutoOps, no migration | [https://elastic-autoops-showcase.vercel.app](https://elastic-autoops-showcase.vercel.app) | `autoops-cloud-connect/` | 11 |
| **Platform Workflows** | YAML automation in Kibana: insights to outcomes | [https://elastic-platform-workflow.vercel.app](https://elastic-platform-workflow.vercel.app) | `elastic-platform-workflow/` | 11 |
| **Elastic Agent Builder** | Custom AI agents on enterprise data: tools, skills | [https://elastic-agent-builder-showcase.vercel.app](https://elastic-agent-builder-showcase.vercel.app) | `elastic-agent-builder/` | 10 |
| **Agent Builder Skills** | Reusable skills that give agents domain expertise | [https://elastic-ab-skills.vercel.app](https://elastic-ab-skills.vercel.app) | `elastic-ab-skills/` | 10 |
| **Self-Managed Licensing** | Free and Open (Basic) vs Enterprise: every feature, side by side | [https://elastic-self-managed-licensing-subs.vercel.app](https://elastic-self-managed-licensing-subs.vercel.app) | `self-managed-licensing/` | 16 |
| **Cloud Feature Matrix** | Elastic Cloud features compared across Gold, Platinum, and Enterprise tiers | [https://elastic-cloud-feature-matrix.vercel.app](https://elastic-cloud-feature-matrix.vercel.app) | `elastic-cloud-feature-matrix/` | 11 |

</details>

---

## Using a showcase

<details>
<summary>Navigation and Settings</summary>

| Action | How |
|---|---|
| Next scene | Arrow key `→` or right nav button |
| Previous scene | Arrow key `←` or left nav button |
| Jump to scene | Click any dot in the navigation chain |
| Jump from Agenda | Click any agenda tile |
| Toggle dark/light | Sun/moon button (bottom-left) |
| Scene settings | Gear icon (bottom-right) — toggle/reorder scenes, set demo URL |
| Back to Topics | Button on Next Steps scene — returns to Agenda |

The gear icon (⚙️, bottom-right) opens a settings panel with two tabs:

**Scenes tab:**
- Toggle individual scenes on/off
- Drag to reorder scenes
- Edit per-scene duration (shown on Agenda cards)
- Set the **Click-Through Demo URL** — paste a Navattic link to activate the "Launch Demo" button in Next Steps

**Team tab:**
- Add/edit/remove presenter cards shown on the Team Introductions scene
- Upload or clear headshot photos
- Set name, role, email, phone, accent colour
- Export/import team config as JSON for reuse across showcases

</details>

---

## Build or contribute

Want to run a showcase locally, create a new one, or install the `/showcase` Claude Code skill? See **[docs/BUILDING.md](docs/BUILDING.md)**.

---

## Author

Built by Terry Dupureur — Elastic Solutions Architecture
Powered by [Claude Code](https://claude.ai/code)
