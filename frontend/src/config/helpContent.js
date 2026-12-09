import { THEMES, THEME_COLLECTIONS } from "../appearance/theme";

// STATIC HELP CONTENT (mock phase). helpService.js is the only file that reads this.
// When a backend exists, the service returns the same shapes from an API and this file is deleted.
//
// Article body blocks:  { type: "p" | "steps" | "bullets", text | items }
// Inline markup inside text: **bold** and `code`
// Actions:  { id, label, primary? }  where id is one of
//   "navigate:/path"  go to a page
//   "openUpload"      open the upload modal (disabled for Employees)
//   "theme:<themeId>" apply a theme from appearance/theme.js

export const SUPPORT_EMAIL = "support@eka.example"; // TODO: replace with your real support address
export const UPLOAD_DISABLED_TITLE = "Uploads are limited to Admins and Managers";

// FAQ page tabs
export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "getting-started", label: "Getting Started" },
  { id: "ask-eka", label: "Ask EKA & RAG" },
  { id: "documents", label: "Documents" },
  { id: "semantic-search", label: "Semantic Search" },
  { id: "voice-studio", label: "Voice Studio" },
  { id: "themes", label: "Themes" },
];

// Support Bot topic filter. `short` is the label used in the bot's answer header.
export const TOPICS = [
  { id: "all", label: "All EKA topics", short: "All topics" },
  { id: "getting-started", label: "Getting started", short: "Getting started" },
  { id: "ask-eka", label: "Ask EKA & RAG", short: "Ask EKA & RAG" },
  { id: "documents", label: "Documents & Diff", short: "Documents" },
  { id: "themes-rbac", label: "Themes & RBAC", short: "Themes & RBAC" },
];

// Question cards on the bot's empty screen
export const WELCOME_IDS = ["upload", "citations", "roles", "diff", "what-is-eka", "themes"];
// Default "Jump to" chips in the bot footer
export const DEFAULT_JUMP_IDS = ["upload", "citations", "roles", "diff"];

// Right column of the FAQ page
export const GUIDED_LINKS = [
  { id: "upload", label: "Upload & index documents" },
  { id: "citations", label: "How citations work" },
  { id: "roles", label: "Admin, Manager & Employee roles" },
];
export const QUICK_ACTIONS = [
  { id: "navigate:/ask-eka", label: "Open Ask EKA" },
  { id: "openUpload", label: "Upload a document" },
  { id: "navigate:/settings", label: "Themes & appearance" },
];

const themeName = (id) => THEMES.find((t) => t.id === id)?.name ?? id;
const themeAction = (id) => ({ id: `theme:${id}`, label: themeName(id) });

// faq: true  -> listed on the FAQ page.  faq: false -> answered only by the Support Bot.
// category: FAQ tab.  topic: Support Bot topic.  planned: not available in this version.
export const ARTICLES = [
  {
    id: "what-is-eka",
    faq: true,
    category: "getting-started",
    topic: "getting-started",
    question: "What is EKA and how does it work?",
    keywords: ["overview", "about", "rag", "knowledge assistant"],
    body: [
      {
        type: "p",
        text: "EKA is your organization's knowledge assistant. You add documents, and EKA answers questions about them in plain language.",
      },
      {
        type: "bullets",
        items: [
          "**Ingest:** each document is split into sections and indexed by meaning.",
          "**Ask:** your question is matched to the most relevant sections.",
          "**Answer:** EKA replies using only those sections and shows the sources it used.",
        ],
      },
    ],
    actions: [{ id: "navigate:/ask-eka", label: "Open Ask EKA", primary: true }],
    related: ["citations", "upload", "roles", "semantic-vs-keyword"],
  },
  {
    id: "roles",
    faq: true,
    category: "getting-started",
    topic: "themes-rbac",
    shortLabel: "User Roles",
    question: "What are the different user roles in EKA (Admin, Manager, Employee)?",
    keywords: ["admin", "manager", "employee", "permissions", "access", "rbac"],
    body: [
      {
        type: "bullets",
        items: [
          "**Admin:** sees every document, manages departments and users, pins documents and views analytics.",
          "**Manager:** manages the documents of their own department and can upload to it.",
          "**Employee:** reads the documents they have access to, asks questions and searches. Employees cannot upload.",
        ],
      },
      {
        type: "p",
        text: "To preview what each role sees, use the role switcher in the top bar.",
      },
    ],
    actions: [],
    byRole: {
      Admin: {
        actions: [{ id: "navigate:/organization", label: "Open Organization", primary: true }],
      },
    },
    related: ["visibility", "upload", "themes"],
  },
  {
    id: "shortcuts",
    faq: true,
    category: "getting-started",
    topic: "getting-started",
    question: "What keyboard shortcuts can I use?",
    keywords: ["keyboard", "shortcut", "esc", "enter", "keys"],
    body: [
      {
        type: "bullets",
        items: [
          "`Esc` closes any open dialog or drawer.",
          "`Esc` also clears a search box you are typing in.",
          "In Ask EKA, `Enter` sends your question and `Shift+Enter` starts a new line.",
        ],
      },
    ],
    actions: [{ id: "navigate:/ask-eka", label: "Open Ask EKA", primary: true }],
    related: ["what-is-eka", "citations"],
  },
  {
    id: "citations",
    faq: true,
    category: "ask-eka",
    topic: "ask-eka",
    shortLabel: "RAG Citations",
    question: "How do document citations work in Ask EKA?",
    keywords: ["citation", "source", "snippet", "grounded", "page"],
    body: [
      {
        type: "p",
        text: "Every answer is grounded in your documents. The sources used appear as chips under the answer, for example `HR_Policy_2025.pdf, p.12`.",
      },
      {
        type: "bullets",
        items: [
          "Click a chip to read the exact snippet the answer came from.",
          "If a document is renamed or deleted later, the chip keeps the saved name, page and snippet, but **Open document** is disabled.",
          "If no source supports an answer, EKA says the documents do not provide enough evidence instead of guessing.",
        ],
      },
    ],
    actions: [{ id: "navigate:/ask-eka", label: "Open Ask EKA", primary: true }],
    related: ["semantic-vs-keyword", "what-is-eka", "visibility"],
  },
  {
    id: "deep-research",
    faq: true,
    planned: true,
    category: "ask-eka",
    topic: "ask-eka",
    question: "Does EKA have a Deep Research mode?",
    keywords: ["deep research", "agent", "autonomous"],
    body: [
      {
        type: "p",
        text: "Not in this version. Ask EKA answers in one simple mode: one question in, one grounded answer with citations out.",
      },
      {
        type: "p",
        text: "For a broader question, ask follow-ups in the same thread. Each answer keeps its own sources.",
      },
    ],
    actions: [{ id: "navigate:/ask-eka", label: "Open Ask EKA", primary: true }],
    related: ["citations", "semantic-vs-keyword"],
  },
  {
    id: "artifact-canvas",
    faq: true,
    planned: true,
    category: "ask-eka",
    topic: "ask-eka",
    question: "What is the Artifact Canvas?",
    keywords: ["canvas", "artifact", "edit answer"],
    body: [
      {
        type: "p",
        text: "The Artifact Canvas is a planned workspace for turning an answer into an editable document. It is not available in this version.",
      },
      { type: "p", text: "For now, use the copy button under an answer to take its text with you." },
    ],
    actions: [{ id: "navigate:/ask-eka", label: "Open Ask EKA", primary: true }],
    related: ["citations", "what-is-eka"],
  },
  {
    id: "upload",
    faq: true,
    category: "documents",
    topic: "documents",
    shortLabel: "Upload PDFs",
    question: "How do I upload new documents to EKA?",
    keywords: ["upload", "ingest", "add document", "pdf", "index"],
    body: [
      {
        type: "steps",
        items: [
          "Click **Upload** in the top bar, or open **Documents** (`/documents`) and click **Ingest Document**.",
          "Choose a PDF, DOCX, Markdown, CSV or TXT file.",
          "Pick the department scope and check the title.",
          "Start ingestion. EKA extracts the text, splits it into sections and indexes it.",
        ],
      },
      {
        type: "p",
        text: "The document shows as **Processing** until indexing finishes, then **Indexed & Ready**.",
      },
    ],
    actions: [
      { id: "openUpload", label: "Open Upload Modal", primary: true },
      { id: "navigate:/documents", label: "Go to Documents" },
    ],
    byRole: {
      Employee: {
        body: [
          {
            type: "p",
            text: "Uploading is limited to **Admins** and **Managers**. Admins can upload to any department. Managers can upload to their own.",
          },
          {
            type: "p",
            text: "To add a document, ask your department Manager. You can still browse and search every document you have access to.",
          },
        ],
        actions: [{ id: "navigate:/documents", label: "Go to Documents", primary: true }],
      },
    },
    related: ["file-formats", "visibility", "diff"],
  },
  {
    id: "diff",
    faq: true,
    category: "documents",
    topic: "documents",
    shortLabel: "Compare Docs",
    question: "How does Document Diff work?",
    keywords: ["compare", "diff", "redline", "difference", "versions"],
    body: [
      {
        type: "steps",
        items: [
          "Open **Documents** (`/documents`).",
          "Click **Compare & Redline**.",
          "Choose the two documents to compare.",
          "EKA highlights the added and removed passages side by side.",
        ],
      },
      {
        type: "p",
        text: "Diff compares two different documents. Replacing a file overwrites it, so older versions are not kept.",
      },
    ],
    actions: [{ id: "navigate:/documents", label: "Open Documents", primary: true }],
    related: ["upload", "visibility", "file-formats"],
  },
  {
    id: "visibility",
    faq: true,
    category: "documents",
    topic: "documents",
    shortLabel: "Doc Privacy",
    question: "Who can see my uploaded documents?",
    keywords: ["privacy", "visibility", "access", "department", "organization", "archived"],
    body: [
      { type: "p", text: "Visibility is chosen when a document is uploaded." },
      {
        type: "bullets",
        items: [
          "**Organization:** everyone in the company can read and search it.",
          "**Department:** only members of that department, plus Admins.",
          "Archived documents are visible only to Admins and that department's Manager.",
        ],
      },
      { type: "p", text: "Answers and search results only use documents the person asking is allowed to read." },
    ],
    actions: [{ id: "navigate:/documents", label: "Manage Documents", primary: true }],
    related: ["roles", "upload", "citations"],
  },
  {
    id: "semantic-vs-keyword",
    faq: true,
    category: "semantic-search",
    topic: "ask-eka",
    question: "What is the difference between Keyword Search and Semantic Search?",
    keywords: ["semantic", "keyword", "search", "meaning", "vector"],
    body: [
      {
        type: "bullets",
        items: [
          "**Keyword search** matches the exact words you type.",
          "**Semantic search** matches the meaning, so “time off” can find a page about “annual leave”.",
        ],
      },
      { type: "p", text: "Use Semantic Search when you remember the idea but not the wording." },
    ],
    actions: [{ id: "navigate:/semantic-search", label: "Open Semantic Search", primary: true }],
    related: ["citations", "what-is-eka"],
  },
  {
    id: "voice-studio",
    faq: true,
    planned: true,
    category: "voice-studio",
    topic: "getting-started",
    question: "How do I use the Voice Studio?",
    keywords: ["voice", "microphone", "speak", "hands-free"],
    body: [
      {
        type: "p",
        text: "Voice Studio, a hands-free way to ask EKA questions, is planned for a later release. It is not available in this version.",
      },
      { type: "p", text: "For now, type your question in Ask EKA." },
    ],
    actions: [{ id: "navigate:/ask-eka", label: "Open Ask EKA", primary: true }],
    related: ["shortcuts", "what-is-eka"],
  },
  {
    id: "themes",
    faq: true,
    category: "themes",
    topic: "themes-rbac",
    shortLabel: "Themes",
    question: "How do I switch the color theme or typography?",
    keywords: ["theme", "color", "typography", "font", "appearance", "atmosphere"],
    body: [
      {
        type: "steps",
        items: [
          "Open **Settings** (`/settings`) and choose **Appearance**.",
          `Browse ${THEMES.length} atmospheres in ${THEME_COLLECTIONS.length} collections and pick the one you like.`,
          "Or use **Surprise Me** in the top bar to try a random one.",
        ],
      },
      { type: "p", text: "You can also apply a theme right here:" },
    ],
    actions: [
      { id: "navigate:/settings", label: "Appearance Settings", primary: true },
      themeAction("sky-blue"),
      themeAction("executive-gold"),
      themeAction("sage-mist"),
    ],
    related: ["font-scale", "roles", "what-is-eka"],
  },
  // ---- Support Bot only (not listed on the FAQ page) ----
  {
    id: "file-formats",
    faq: false,
    category: "documents",
    topic: "documents",
    shortLabel: "File Formats",
    question: "Which file formats are supported for document upload?",
    keywords: ["format", "pdf", "docx", "markdown", "csv", "txt"],
    body: [
      { type: "p", text: "EKA accepts **PDF**, **DOCX**, **Markdown** (`.md`), **CSV** and **TXT** files." },
      {
        type: "p",
        text: "Each upload is one document. Replacing its file overwrites the old one and starts indexing again.",
      },
    ],
    actions: [{ id: "openUpload", label: "Open Upload Modal", primary: true }],
    byRole: {
      Employee: {
        actions: [{ id: "navigate:/documents", label: "Go to Documents", primary: true }],
      },
    },
    related: ["upload", "diff", "visibility"],
  },
  {
    id: "font-scale",
    faq: false,
    category: "themes",
    topic: "themes-rbac",
    shortLabel: "Typography",
    question: "How do I adjust font family and reading scale?",
    keywords: ["font", "typography", "reading", "size", "scale", "eye comfort"],
    body: [
      {
        type: "p",
        text: "Open **Settings** and choose **Appearance**. Use **Typography Studio** to switch font pairings, and **Eye Comfort & Ergonomics** for reading size.",
      },
    ],
    actions: [{ id: "navigate:/settings", label: "Appearance Settings", primary: true }],
    related: ["themes", "roles", "what-is-eka"],
  },
];