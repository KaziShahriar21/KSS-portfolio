"use strict";

/**
 * PROJECT DATA
 * ------------------------------------------------------------------
 * Every project on the site comes from this list. The order here is
 * the order they appear on the Projects and Résumé pages.
 *
 * Text tips:
 *  - Wrap code names in backticks to style them as code: "`fork()`"
 *
 * Fields:
 *  title     (required)  Project name
 *  type      (required)  Small label, e.g. "ACADEMIC PROJECT" or "PERSONAL PROJECT"
 *  context               e.g. "CSE323 Operating Systems · Team of 3"
 *  featured              true = shown on the homepage (only set one)
 *  summary   (required)  1–2 sentences: homepage card and compact cards
 *  intro                 Opening paragraph on the full Projects card
 *  sections              [{ heading, body }] — detail paragraphs
 *  tech                  ["Python", "C", ...]
 *  links                 [{ label, url }]
 *  visual                Decorative preview. Leave out for a compact card.
 *                          Terminal: { type: "terminal", title, lines: [...] }
 *                          Chat:     { type: "chat", title, messages: [...] }
 *  resume                { label, bullets: [...] } — leave out to hide
 *                        the project from the Résumé page
 * ------------------------------------------------------------------
 */
window.PORTFOLIO_PROJECTS = [
  /* ===== RagTax ===== */
  {
    title: "RagTax",
    type: "ACADEMIC PROJECT",
    context: "CSE499 Senior Design · Team of 3",
    featured: true,
    summary:
      "A full-stack system that predicts whether a Bangladeshi tax appeal is likely to be " +
      "allowed or dismissed, explains the prediction, and retrieves similar past cases " +
      "in English and Bengali.",
    intro:
      "A retrieval-augmented system for predicting outcomes of Bangladeshi tax law cases, " +
      "covering income tax, VAT and customs disputes.",
    sections: [
      {
        heading: "What it does",
        body:
          "A user enters a case description and receives a predicted outcome (allowed or " +
          "dismissed), an explanation of the prediction, and the most similar past cases " +
          "retrieved from the case database."
      },
      {
        heading: "Data pipeline",
        body:
          "Cases were sourced from Manupatra, restricted strictly to Bangladeshi law. " +
          "Off-topic PDFs are filtered out by keyword scoring, and the remaining judgments " +
          "are converted into structured records with PyMuPDF. Outcomes are labelled " +
          "automatically by matching Bangladeshi court phrasing such as “rule made absolute” " +
          "and “rule discharged”, and the pipeline also extracts case type, court level and " +
          "the laws cited."
      },
      {
        heading: "Model",
        body:
          "The production classifier uses Legal-BERT, a model pretrained on legal text, to " +
          "embed each case, followed by logistic regression with class balancing, evaluated " +
          "on a held-out 20% test set. We also compared TF-IDF and several general-purpose " +
          "transformer embeddings, including BERT, Bangla-BERT, RoBERTa, DistilBERT and DeBERTa."
      },
      {
        heading: "Retrieval",
        body:
          "Cases are stored in a ChromaDB vector database with dual embeddings: " +
          "all-MiniLM-L6-v2 for English text and a Bangla BERT model for Bengali text, so " +
          "similar cases can be found in either language."
      },
      {
        heading: "Application",
        body:
          "A FastAPI backend serves predictions, and a React frontend provides the interface. " +
          "A one-click Windows launcher installs Python 3.11 and Node.js if needed, sets up " +
          "the environment, downloads the pre-built vector store and models, and starts both " +
          "servers."
      },
      {
        heading: "How we worked",
        body: "Built in a three-member team as our senior design project."
      }
    ],
    tech: ["Python", "Legal-BERT", "PyTorch", "scikit-learn", "ChromaDB", "Sentence Transformers", "FastAPI", "React"],
    links: [
      { label: "View code on GitHub", url: "https://github.com/KaziShahriar21/RagTax" }
    ],
    visual: {
      type: "terminal",
      title: "RAGTAX",
      lines: [
        { command: "python scripts/pdf_to_csv.py" },
        { command: "python scripts/label_unknowns.py" },
        { command: "python scripts/train_roberta.py" },
        { command: "python scripts/ingest.py" },
        { text: "English → all-MiniLM-L6-v2", style: "muted" },
        { text: "Bengali → Bangla BERT", style: "muted" },
        { command: "python start.py" },
        { text: "RagTax is running!", style: "bar" }
      ]
    },
    resume: {
      label: "Python · React",
      bullets: [
        "Built a retrieval-augmented system that predicts Bangladeshi tax appeal outcomes, explains each prediction, and retrieves similar past cases in English and Bengali.",
        "Created a pipeline that filters case PDFs, auto-labels outcomes from court phrasing, and extracts case type, court level and laws cited.",
        "Classified outcomes with Legal-BERT embeddings and logistic regression after comparing TF-IDF and five transformer models; served via FastAPI and React."
      ]
    }
  },
    /* ===== Curriculum Collapse Under Judging (research) ===== */
  {
    title: "Curriculum Collapse Under Judging",
    type: "RESEARCH PROJECT",
    context: "In progress · Team research", // TODO: team size, supervisor or course
    summary:
      "A research study of self-teaching language-model loops, testing whether problems a " +
      "model writes for itself degrade when rewarded by an LLM judge instead of a verifiable checker.",
    intro:
      "An in-progress study of self-improving language-model loops, comparing verifiable " +
      "checking with LLM-as-a-judge rewards across math, medical and writing tasks.",
    sections: [
      {
        heading: "The question",
        body:
          "In a Challenger–Solver loop, gpt-oss-20b writes problems, answers them, and is " +
          "rewarded either by a verifiable checker or by an LLM judge. The study measures " +
          "whether judging changes the difficulty, diversity and correctness of the curriculum " +
          "over rounds, compared with checking."
      },
      {
        heading: "Ground truth",
        body:
          "A larger model (gpt-oss-120b) serves as the oracle, with a second oracle for the " +
          "medical arm so only questions both agree on are counted. Challenger-written programs " +
          "are hand-checked on a fixed random sample, and difficulty is measured with a fixed " +
          "Solver, following R-Zero."
      },
      {
        heading: "Data and evaluation",
        body:
          "Math probes are split between AIME problems published before and after the model’s " +
          "training cutoff, to detect contamination. The medical arm uses MedThink-Bench with " +
          "stratified seed and probe splits, and judge quality is checked against JudgeBench " +
          "and a G-Eval-style writing judge."
      },
      {
        heading: "Research practice",
        body:
          "Decisions and pass rules are recorded before each stage. Datasets and splits are " +
          "frozen with SHA-256 fingerprints and verified before every run, every API call is " +
          "logged so runs can resume without repeating paid calls, and results are reported " +
          "with bootstrap confidence intervals."
      }
      // TODO: add a "My role" section once you tell me what you worked on
    ],
    tech: ["Python", "gpt-oss", "LLM-as-a-judge", "JudgeBench", "Hugging Face Datasets", "Bootstrap statistics"],
    links: [], // private repo: no link
    visual: {
      type: "terminal",
      title: "TOPIC C · LOOP",
      lines: [
        { command: "python scripts/freeze_data.py verify" },
        { text: "OK: raw files and splits match the manifest", style: "bar" },
        { command: "python scripts/run_loop.py --arm math --condition judge" },
        { text: "Challenger → Solver → Judge, round by round", style: "muted" },
        { command: "python scripts/analyze.py --all" },
        { text: "bootstrap 95% intervals per round", style: "muted" }
      ]
    },
    resume: {
      label: "In progress",
      bullets: [
        "Researching whether self-generated curricula in LLM self-teaching loops degrade under LLM-judge rewards versus verifiable checking, across math, medical and writing tasks.",
        "Built reproducible experiment infrastructure: SHA-256-frozen datasets and splits, logged and resumable API calls, pre-registered pass rules, and bootstrap confidence intervals."
      ]
    }
  },
  /* ===== xv6 Lottery Scheduler ===== */
  {
    title: "xv6 Lottery Scheduler",
    type: "ACADEMIC PROJECT",
    context: "CSE323 Operating Systems · Team of 3",
    summary:
      "A proportional-share CPU scheduler built into xv6, MIT’s teaching operating system. " +
      "A 3:2:1 ticket test converges to within about 3% of the theoretical CPU split, " +
      "and all 16 edge-case tests pass.",
    intro:
      "A proportional-share CPU scheduler for xv6, MIT’s teaching operating system, " +
      "replacing its default round-robin scheduler.",
    sections: [
      {
        heading: "What it does",
        body:
          "Each process holds a number of tickets. At every scheduling decision, the kernel " +
          "draws a random ticket and runs the process that holds it, so a process with more " +
          "tickets receives a proportionally larger share of CPU time. New processes inherit " +
          "their parent’s tickets on `fork()`, and tickets can be transferred or exchanged " +
          "between processes."
      },
      {
        heading: "What we built",
        body:
          "Four new system calls: `getpinfo()` for per-process statistics (tickets, CPU time, " +
          "burst length, memory size, parent and child counts), `settickets()`, " +
          "`transfertickets()` and `exchangetickets()`, along with user programs such as " +
          "`ps` to inspect running processes."
      },
      {
        heading: "How we tested it",
        body:
          "A 3:2:1 ticket test converges to within about 3% of the theoretical CPU split and " +
          "prints a bar-chart summary after each run. A separate 16-case suite covers invalid " +
          "input, nonexistent PIDs and exact ticket-count boundaries, and passes in full."
      },
      {
        heading: "How we worked",
        body:
          "Built in a three-member team. We worked on the system together rather than " +
          "dividing it into separately owned parts."
      }
    ],
    tech: ["C", "xv6", "QEMU", "System calls", "CPU scheduling"],
    links: [
      {
        label: "View code on GitHub",
        url: "https://github.com/KaziShahriar21/CSE323-project-xv6-lottery-scheduler"
      }
    ],
    visual: {
      type: "terminal",
      title: "QEMU · XV6",
      lines: [
        { command: "lottotest" },
        { text: "ticket ratio 3:2:1 · expected CPU share", style: "muted" },
        { parts: ["A  3  ", { text: "██████████", style: "bar" }, "  50%"] },
        { parts: ["B  2  ", { text: "██████▋", style: "bar" }, "     33%"] },
        { parts: ["C  1  ", { text: "███▍", style: "bar" }, "        17%"] },
        { command: "edgetest" },
        { text: "16/16 passed", style: "bar" }
      ]
    },
    resume: {
      label: "C · xv6",
      bullets: [
        "Replaced xv6’s round-robin CPU scheduler with a proportional-share lottery scheduler, including ticket inheritance on fork().",
        "Added four system calls: getpinfo(), settickets(), transfertickets() and exchangetickets().",
        "Validated a 3:2:1 ticket ratio to within about 3% of the theoretical CPU split and passed all 16 edge-case tests."
      ]
    }
  },

  /* ===== NSU ECE Department Chatbot ===== */
  {
    title: "NSU ECE Department Chatbot",
    type: "ACADEMIC PROJECT",
    context: "CSE299 Junior Design · Team of 3",
    summary:
      "A retrieval-augmented chatbot that answers questions about NSU’s ECE department " +
      "using a locally run language model.",
    intro:
      "A retrieval-augmented chatbot that answers questions about North South University’s " +
      "Electrical and Computer Engineering department, using information from the " +
      "department’s website.",
    sections: [
      {
        heading: "How it works",
        body:
          "Content scraped from the department website is split into sentences with spaCy, " +
          "grouped into chunks, and embedded with the mxbai-embed-large model. For each " +
          "question, the five most similar chunks are retrieved by cosine similarity and " +
          "passed to Gemma 2 (2B), which runs locally through Ollama to generate the answer."
      },
      {
        heading: "Interface",
        body:
          "A Gradio chat interface streams responses as they are generated and includes a " +
          "Stop button. The prompt instructs the model to decline questions unrelated to " +
          "the website."
      },
      {
        heading: "How we worked",
        body:
          "Built in a three-member team. We worked on the system together rather than " +
          "dividing it into separately owned parts."
      }
    ],
    tech: ["Python", "spaCy", "Sentence Transformers", "PyTorch", "Ollama", "Gemma 2", "Gradio"],
    links: [
      {
        label: "View code on GitHub",
        url: "https://github.com/KaziShahriar21/RAG-Project-Junior-Design"
      }
    ],
    visual: {
      type: "chat",
      title: "ECE ASSISTANT",
      messages: [
        { role: "assistant", text: "How can I help you find information about the ECE department?" },
        { role: "user", text: "Where can I find department information?" },
        { role: "assistant", text: "Ask a question to retrieve relevant information from the department website." }
      ]
    },
    resume: {
      label: "Python",
      bullets: [
        "Built a retrieval-augmented generation (RAG) pipeline over content scraped from NSU’s ECE department website.",
        "Chunked text with spaCy, embedded it with mxbai-embed-large, and retrieved the top five passages by cosine similarity.",
        "Generated answers locally with Gemma 2 (2B) via Ollama, served through a Gradio chat interface."
      ]
    }
  },

  /* ===== Tech-Tonic (no visual → compact card) ===== */
  {
    title: "Tech-Tonic",
    type: "ACADEMIC PROJECT",
    context: "CSE311 course project",
    summary: "An e-commerce website backed by a SQL database, built as a database course project.",
    tech: ["SQL", "HTML"],
    links: [],
    resume: {
      label: "SQL · HTML",
      bullets: ["Built an e-commerce website backed by a SQL database."]
    }
  }
];