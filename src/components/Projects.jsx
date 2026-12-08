import React from "react";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";
import drivewiseImg from "../assets/drivewise.jpeg";
import wanderlustimg from "../assets/wanderlust.png";
import storevisionimg from "../assets/storevisionimg.jpeg";
import brieflensimg from "../assets/brieflens.jpeg";
import egovimg from "../assets/egov.png";
import luminahireimg from "../assets/luminahire.png";
import codebuddyimg from "../assets/codebuddy.png";
import saathiximg from "../assets/saathix.png";
import excalidrawimg from "../assets/excalidraw.png";
import certifyimg from "../assets/certify.png";
import neurocareimg from "../assets/neurocare.png";
import jobtrackimg from "../assets/jobtrack.png";
import creditguardimg from "../assets/creditguard.png";
import forgeimg from "../assets/forge.png";
import alphatradeimg from "../assets/alphatrade.jpg";
import kagewatchimg from "../assets/kagewatch.jpg";
const projects = [
  {
    title: "DriveWise",
    description:
      "A full-stack marketplace for buying and selling second-hand cars. Dealers list vehicles with images; customers browse, chat with sellers in real time, and estimate prices with an ML model. Features dual profiles, Socket.IO chat, an EMI calculator, location-based listings via MongoDB geospatial queries, email OTP auth, JWT route protection and Cloudinary uploads. React, Tailwind, Node.js, Express, MongoDB, Python.",
    imageSrc: drivewiseImg,
    githubLink: "https://github.com/Kanavpreet-Singh/DriveWise",
    liveDemoLink: "https://drive-wise-seven.vercel.app/",
    showLiveDemo: true,
  },
  {
    title: "LuminaHire",
    description:
      "An agentic hiring platform that researches candidates instead of keyword-matching them. A supervised four-agent LangGraph pipeline gathers evidence from 15+ public platforms, scores fit with citations, and writes a recruiter-facing hiring memo — human-in-the-loop at every stage. Matching runs on PostgreSQL + pgvector with 1536-d embeddings. Next.js 16, React 19, TypeScript, FastAPI, LangGraph, Docker, GitHub Actions → GHCR → EC2.",
    imageSrc: luminahireimg,
    githubLink: "https://github.com/Kanavpreet-Singh/LuminaHire",
    liveDemoLink: "https://luminahire.tech/",
    showLiveDemo: true,
  },
  {
    title: "KageWatch",
    description:
      "A distributed uptime monitor that raises an incident only when checks agree, more than once. A scheduler claims due work with FOR UPDATE SKIP LOCKED, workers run SSRF-safe HTTP probes from BullMQ queues, and quorum verdicts drive an incident lifecycle with email, Slack and signed-webhook alerts from a Postgres outbox. Includes cron heartbeats, uptime objectives with error budgets, maintenance windows, public status pages, team roles and a REST API. TypeScript, Next.js 16, React 19, PostgreSQL, Drizzle ORM, Redis, BullMQ, Docker, GitHub Actions.",
    imageSrc: kagewatchimg,
    githubLink: "https://github.com/Kanavpreet-Singh/KageWatch-",
    liveDemoLink: "https://kage-watch-iota.vercel.app/demo",
    showLiveDemo: true,
  },
  {
    title: "FORGE",
    description:
      "An AI software-engineering agent inside VS Code: describe a task in plain language and it finds the relevant code, plans the change, edits multiple files, runs tests and shows every modification as a reviewable diff before anything touches disk. The agent loop runs on TrueForge with MCP tools, backed by a token-budgeted context engine, per-hunk accept/reject with undo, and automatic model fallback. Built for the TrueFoundry Forge-a-thon, Techfest IIT Bombay. TypeScript, VS Code Extension API, React, MCP, Tree-sitter, SQLite.",
    imageSrc: forgeimg,
    githubLink: "https://github.com/Aryan-en/QuantForge_IITB",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "Excalidraw Clone",
    description:
      "A real-time collaborative whiteboard in a Turborepo monorepo. Next.js canvas frontend with a Node.js backend handling rooms, drawing events and WebSocket connections, so users can create, move and erase shapes together live. NextAuth for sessions, PostgreSQL for users, rooms and persisted drawing metadata. Deployed to AWS EC2 on a custom domain with SSH-based CI/CD.",
    imageSrc: excalidrawimg,
    githubLink: "https://github.com/Kanavpreet-Singh/excalidraw-clone",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "AlphaTrade",
    description:
      "An arena where AI models (Claude, DeepSeek, Qwen, Gemini) paper-trade Indian markets against each other on live NSE data, against a rule-based bot and the Nifty 50. Every order passes a code-enforced risk engine and fills with real Indian charges and slippage. Includes an event-driven backtester with no look-ahead bias, a stock screener with its own query language (lexer, parser, type checker), an options strategy builder with Black-Scholes Greeks, and limit/stop orders on a state machine. Stateless API and BullMQ workers on Redis, generated OpenAPI docs, Prometheus metrics. TypeScript, Next.js 16, three.js, Fastify, Prisma, PostgreSQL, Redis, Docker, Kubernetes.",
    imageSrc: alphatradeimg,
    githubLink: "https://github.com/Kanavpreet-Singh/AlphaTrade",
    liveDemoLink: "https://alpha-trade-theta.vercel.app/",
    showLiveDemo: true,
  },
  {
    title: "SaathiX",
    description:
      "A multi-tenant voice AI agent that reasons across a user's GitHub, Gmail, Calendar, Drive, JobTrack and web search in a single response — and for Calendar and JobTrack, can act: creating events and logging job applications through a LangGraph human-in-the-loop confirmation gate before anything actually executes. Built on the Model Context Protocol, where each user's agent and tool access is assembled at runtime from their own encrypted tokens. Python, FastAPI, LangGraph, MCP, React, TypeScript, OAuth2.",
    imageSrc: saathiximg,
    githubLink: "https://github.com/Kanavpreet-Singh/SaathiX-Voice-Agent-",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "JobTrack MCP",
    description:
      "An MCP (Model Context Protocol) server for tracking job applications — statuses, interview/OA dates, and reminders — exposing 10 tools any MCP client can call, including Claude Desktop and SaathiX. Postgres-backed with per-user isolation, argon2-hashed passwords and API-key auth scoping every request; migrations run automatically on container boot, so the entire stack starts with one docker compose command. Became SaathiX's first read-write integration, gated by a human-in-the-loop confirmation step before any write executes. TypeScript, Node.js, Express, Zod, PostgreSQL, Drizzle ORM, Docker.",
    imageSrc: jobtrackimg,
    githubLink: "https://github.com/Kanavpreet-Singh/JobTrack-MCP-Server",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "CodeBuddy",
    description:
      "An agentic app builder: describe an app in one sentence and a three-stage LangGraph agent (planner, architect, coder) plans it, breaks it into tasks, and writes every file live on screen. Signed-in builds persist to Postgres; a Run mode boots the generated app in an isolated E2B sandbox with a real live preview, and an AI fix loop lets you describe a bug and have the agent patch its own code in place without touching unrelated files. Supports both Groq and OpenAI gpt-4o-mini with per-build token/cost tracking. Next.js 16, React 19, FastAPI, LangGraph, LangChain, PostgreSQL, Prisma, NextAuth, E2B.",
    imageSrc: codebuddyimg,
    githubLink: "https://github.com/Kanavpreet-Singh/CodeBuddy",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "CertiFy",
    description:
      "A blockchain-based platform for designing, issuing and verifying tamper-proof digital certificates using AI-powered OCR, cryptographic hashing and on-chain deployment. Built the dashboards in Next.js and React, secure auth with NextAuth, MongoDB via Prisma ORM, and an ML pipeline that detects tampering between two uploaded certificates by identifying altered regions.",
    imageSrc: certifyimg,
    githubLink: "https://github.com/A-k-s-h-a-t-G-u-p-t-a/CertiFy",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "CreditGuard",
    description:
      "An explainable credit-risk scoring system that predicts whether a loan applicant is likely to default and explains every decision in plain language. A full ML pipeline — leak-free preprocessing (scaling + one-hot encoding), model comparison across Logistic Regression, Decision Tree, Random Forest and a tuned XGBoost (RandomizedSearchCV + stratified CV), and class-imbalance handling — with per-prediction SHAP explanations aggregated back to human-readable features. Served via FastAPI and an animated React UI where you fill a real loan form and get a risk score with reasons. Python, scikit-learn, XGBoost, SHAP, FastAPI, React, Framer Motion.",
    imageSrc: creditguardimg,
    githubLink: "https://github.com/Kanavpreet-Singh/CreditGuard",
    liveDemoLink: "https://credit-guard-sigma.vercel.app/",
    showLiveDemo: true,
  },
  {
    title: "NeuroCare",
    description:
      "An AI-powered mental health chatbot providing local, offline emotional support using Llama 3. Classifies messages into emotional categories with a fine-tuned BERT model and uses RAG with ChromaDB for student–counselor matching and appointment booking. React, Node.js, Express, Flask, Python, PostgreSQL, LangChain, HuggingFace Transformers.",
    imageSrc: neurocareimg,
    githubLink: "https://github.com/Kanavpreet-Singh/group3",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "StoreVision",
    description:
      "A predictive location-analysis tool that helps businesses pick their next store site from geospatial data. Interactive heatmaps with React Leaflet, location-wise performance charts via Recharts, automatic order reassignment to the nearest active store, and inactive-store handling. Next.js with TypeScript, NextAuth GitHub auth, ShadCN and Tailwind, PostgreSQL through Prisma ORM.",
    imageSrc: storevisionimg,
    githubLink: "https://github.com/Kanavpreet-Singh/StoreVisionNew",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "Wanderlust",
    description:
      "A travel platform to list stays, post reviews, and manage user sessions with secure authentication.",
    imageSrc: wanderlustimg,
    githubLink: "https://github.com/Kanavpreet-Singh/Wanderlust",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "BriefLens",
    description:
      "An AI-powered news app that summarizes videos, detects fake news, and delivers real-time headlines with a clean, responsive UI.",
    imageSrc: brieflensimg,
    githubLink: "https://github.com/RishurajPandey/GroqHackathon",
    liveDemoLink: "",
    showLiveDemo: false,
  },
  {
    title: "E-Governance",
    description:
      "A web app for raising and discussing local civic issues like road damage, drainage problems, and neighborhood concerns.",
    imageSrc: egovimg,
    githubLink: "https://github.com/Kanavpreet-Singh/E-Governance",
    liveDemoLink: "",
    showLiveDemo: false,
  },
];


export default function Projects() {
  return (
    <section id="projects" className="px-6 md:px-12 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="04"
          eyebrow="projects"
          title="Things I've built"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              index={index}
              title={project.title}
              description={project.description}
              imageSrc={project.imageSrc}
              githubLink={project.githubLink}
              liveDemoLink={project.liveDemoLink}
              showLiveDemo={project.showLiveDemo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
