# Hotel website concepts

Independent design proposals. None of these is an official hotel website.

## Agent and freelance pipeline

For a new agent, start with [AGENT_PIPELINE.md](AGENT_PIPELINE.md), then use:

- [Agent handoff checklist](docs/agent-pipeline/AGENT_HANDOFF.md)
- [Reusable design/research prompt](docs/agent-pipeline/DESIGN_AND_RESEARCH_PROMPT.md)
- [Freelance outreach pipeline](docs/agent-pipeline/FREELANCE_OUTREACH_PIPELINE.md)
- [Email templates](docs/agent-pipeline/TEMPLATE_EMAIL.md)
- [LinkedIn templates](docs/agent-pipeline/TEMPLATE_LINKEDIN.md)
- [Outreach tracker](docs/agent-pipeline/OUTREACH_TRACKER.csv)

The pipeline is evidence-led and human-reviewed. Agents may draft audits,
design directions and outreach, but should not send messages or publish/deploy
unless explicitly authorized.

| Folder | Hotel | Built with | Own repo |
|---|---|---|---|
| `websites/caravela` | Caravela Beach Resort, Goa | Static | VibezCoder/caravela |
| `websites/bogmallo` | Bogmallo Beach Resort, Goa | Static | VibezCoder/bogmallo |
| `websites/lalit-goa` | The LaLiT Golf & Spa Resort Goa | Static | VibezCoder/lalit-goa |
| `websites/zuri-goa` | The Zuri White Sands, Goa | Static | VibezCoder/zuri-goa |
| `websites/kaldan` | Kaldan Samudhra Palace | Node + Vite | VibezCoder/kaldan |
| `websites/resortrio` | Resort Rio, Goa | TanStack Start | VibezCoder/resortrio |
| `websites/idealbeach` | Ideal Beach Resort | TanStack Start | VibezCoder/idealresort |
| `websites/mangovilla` | The Mango Villa, Ratnagiri | Static | VibezCoder/mangovilla |
| `websites/sawant-palace` | Sawant Palace | Static, early concept | none |

Each folder is self-contained and has everything its own repo needs.
The Goa sites need no build: serve `public/`, or run `npm start` in the folder.

- `docs/design/briefs`: the story and verified facts behind each Goa site
- `docs/design/site-check`: screenshot and error-check scripts
- `docs/research`: market and hotel audits
- `archive/early-work`: superseded prototypes and scripts. Paths inside are not maintained.
