import { ChangelogEntry } from "./types";

const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-12-26",
    version: "v0.4.0-beta",
    changes: [
      { type: "feat", notes: "Add ability to favourite actions!! Favouriting actions moves them to the top of your Quick Log and the Track page" },
      { type: "feat", notes: "Add \"last logged\" time to action cards" },
      { type: "fix", notes: "Can no longer increment/decrement new actions' metric values outside of +/-100" },
      { type: "fix", notes: "Fixed issue where archived actions still showed in quick log" },
      { type: "fix", notes: "Other QoL fixes (visible in GitHub commits, yay FOSS)" },
    ],
  },
  {
    date: "2026-05-06",
    version: "v0.3.1-beta",
    changes: [
      { type: "feat", notes: "Add weekly report with per-metric scores, trend charts, and week-on-week comparison" },
      { type: "feat", notes: "Report accessible via navbar" },
      { type: "fix", notes: "Fix settings page showing update notification on load" },
      { type: "fix", notes: "General bugfixes and style improvements" },
    ],
  },
  {
    date: "2026-05-01",
    version: "v0.3.0-beta",
    changes: [
      { type: "feat", notes: "Completely overhaul insights - new carousel with collapsible categories" },
      { type: "feat", notes: "Add new insights: calendar days logged, biggest metric gains and losses, most frequent action, streaks" },
      { type: "feat", notes: "Add more tag colours" },
      { type: "feat", notes: "Add search bar to actions settings page" },
      { type: "feat", notes: "Add Vercel speed insights (with analytics consent)" },
      { type: "fix", notes: "General bugfixes and style improvements" },
      { type: "style", notes: "Non-metric insights now styled with a neutral colour" },
    ],
  },
  {
    date: "2026-04-28",
    version: "v0.2.5-alpha",
    changes: [
      { type: "feat", notes: "Users can now set a personal metric goal" },
      { type: "feat", notes: "Users can now configure per-metric daily decay rates" },
      { type: "feat", notes: "Add OpenGraph image for link previews" },
      { type: "feat", notes: "Tap version number in footer to see version history" },
      { type: "fix", notes: "Fix analytics consent using cookies — now uses localStorage" },
      { type: "fix", notes: "General bugfixes" },
    ],
},
  {
    date: "2026-04-25",
    version: "v0.2.3-alpha",
    changes: [
      { type: "feat", notes: "Add graph to metric page" },
      { type: "feat", notes: "Add opt-in anonymous analytics" },
      { type: "style", notes: "Add animations to metric page" },
      { type: "fix", notes: "Fix toast getting stuck behind Navbar" },
      { type: "style", notes: "Navbar icons now highlight what page you're on" },
      { type: "feat", notes: "Update metric page subtitle text" },
      { type: "fix", notes: "Fix bug in tour when action log empty" },
    ],
  },
  {
    date: "2026-04-23",
    version: "v0.2.2-alpha",
    changes: [
      { type: "feat", notes: "Completely overhaul the metric pages!!!" },
      { type: "fix", notes: "Fix version modal's styling and display" },
      { type: "style", notes: "Update the section divider's styling" },
      { type: "style", notes: "Update footer styling" },
      { type: "fix", notes: "Archived actions now hidden from tracking page" },
      { type: "feat", notes: "Add FAQ page" },
      { type: "fix", notes: "Fix action cards overflowing" },
      { type: "fix", notes: "Fix Navbar sometimes not showing" },
    ],
  },
  {
    date: "2026-04-20",
    version: "v0.2.1-alpha",
    changes: [
      { type: "fix", notes: "Fix tutorial button navigation to homepage" },
      { type: "fix", notes: "Fix FiveBar legend incorrectly displaying" },
    ],
  },
  {
    date: "2026-04-19",
    version: "v0.2.0-alpha",
    changes: [
      { type: "feat", notes: "Add onboarding flow" },
      { type: "feat", notes: "Remove action-dependent homepage modules when no actions exist" },
      { type: "fix", notes: "Fix advanced log modal issues on homepage" },
      { type: "fix", notes: "Fix various chart and quote issues" },
    ],
  },
  {
    date: "2026-04-18",
    version: "v0.1.3-alpha",
    changes: [
      { type: "feat", notes: "Add Radar graph option with interactions and improved styling" },
      { type: "feat", notes: "Add goal line to charts" },
      { type: "feat", notes: "Add motivational quotes to homepage" },
      { type: "fix", notes: "Fix chart datalabels plugin leaking into bar charts" },
    ],
  },
  {
    date: "2026-04-17",
    version: "v0.1.2-alpha",
    changes: [
      { type: "feat", notes: "Introduce version modal on app updates" },
      { type: "feat", notes: "Add settings page with editable user configuration" },
      { type: "feat", notes: "Add reset-to-factory-settings option" },
      { type: "refactor", notes: "Improve settings version handling and initialization" },
      { type: "fix", notes: "Fix version modal visibility issues" },
    ],
  },
  {
    date: "2026-04-15",
    version: "v0.1.1-alpha",
    changes: [
      { type: "feat", notes: "Add Ko-fi support link" },
      { type: "feat", notes: "Rework toast system with queueing and improved UX" },
      { type: "fix", notes: "Fix layout and homepage metric calculations" },
      { type: "fix", notes: "Fix multiple UI inconsistencies across homepage and settings" },
    ],
  },
  {
    date: "2026-04-13",
    version: "v0.1.0-alpha",
    changes: [
      { type: "feat", notes: "Add habits to homepage" },
      { type: "feat", notes: "Introduce useTracking and useInsights hooks" },
      { type: "feat", notes: "Implement advanced action logging (notes and historic entries)" },
      { type: "feat", notes: "Add filtering, sorting, and search to tracking" },
      { type: "refactor", notes: "Restructure toast system using context" },
      { type: "fix", notes: "Fix mobile interaction issues (zoom/panning on inputs)" },
    ],
  },
  {
    date: "2026-04-10",
    version: "v0.0.2-alpha",
    changes: [
      { type: "feat", notes: "Add application settings with initial metric configuration" },
      { type: "feat", notes: "Display metric deltas and improve metric pages" },
      { type: "fix", notes: "Fix app breaking on fresh start with no actions" },
      { type: "fix", notes: "Fix multiple tracking and filtering edge cases" },
    ],
  },
  {
    date: "2026-04-08",
    version: "v0.0.1-alpha",
    changes: [
      { type: "feat", notes: "Initial tracking system with actions and metrics" },
      { type: "feat", notes: "Basic UI structure including homepage and tracking page" },
      { type: "docs", notes: "Initial README and project setup" },
    ],
  },
]

export default CHANGELOG
