import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import Busboy from "busboy";

const port = Number(process.env.PORT || 4000);
const allowedOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:3000";
const maxResumeSize = 5 * 1024 * 1024;
const careerDataDirectory = join(dirname(fileURLToPath(import.meta.url)), "data", "career-applications");
const contactDataDirectory = join(dirname(fileURLToPath(import.meta.url)), "data", "contact-inquiries");

function sendJson(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  response.end(JSON.stringify(body));
}

function recommendationFor(message) {
  const text = message.toLowerCase();
  if (/(ai|artificial intelligence|automate|automation|machine learning|llm|rag|copilot|data)/.test(text)) {
    return "Start by selecting one high-friction, document-heavy, or insight-driven workflow and auditing data readiness and access boundaries. We can deliver a focused 4-week discovery and proof-of-concept with clear accuracy metrics and human oversight before enterprise rollout.";
  }
  if (/(cloud|migrate|infrastructure|devops|scale|kubernetes|aws|azure|gcp|ci\/cd)/.test(text)) {
    return "Begin with a structured architecture, workload, and cost-driver review. From there, a phased strangler-pattern migration with Infrastructure as Code and automated CI/CD guardrails reduces cutover risk while improving reliability early.";
  }
  if (/(security|secure|cyber|compliance|risk|zero.?trust|audit|iam)/.test(text)) {
    return "A practical starting point is a Zero-Trust security posture review across identity, APIs, cloud configurations, and SDLC dependencies. That yields a prioritized remediation roadmap aligned to your compliance goals.";
  }
  if (/(consult|strategy|roadmap|modernize|legacy|erp|crm|architecture)/.test(text)) {
    return "An Enterprise Architecture & Discovery sprint can map system bottlenecks, evaluate build-vs-buy options, and sequence a phased modernization roadmap tied directly to business KPIs.";
  }
  if (/(qa|test|support|ops|operations|monitor|uptime|sre|managed)/.test(text)) {
    return "Our Quality & Managed Operations team can establish automated regression suites, real-time APM observability, and SLA-governed release support so your internal engineers stay focused on new capabilities.";
  }
  if (/(app|website|digital|software|product|platform|portal|mobile)/.test(text)) {
    return "Let’s align on your target users, core workflows, and integration landscape. A focused product discovery sprint turns that into a modular UX blueprint, clean API architecture, and a dependable first release.";
  }
  return "A great first step is clarifying the business outcome you want, key stakeholder workflows, and current technical constraints. Our architects can shape that into an actionable roadmap spanning Digital Engineering, AI & Data, Cloud, or Cybersecurity.";
}

async function readJsonBody(request, maxBytes = 15_000) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (body.length > maxBytes) {
      const error = new Error("Request body is too large.");
      error.statusCode = 413;
      throw error;
    }
  }
  try {
    return JSON.parse(body);
  } catch {
    const error = new Error("Request body must be valid JSON.");
    error.statusCode = 400;
    throw error;
  }
}

async function saveContactInquiry(request, response) {
  let payload;
  try {
    payload = await readJsonBody(request, 20_000);
  } catch (error) {
    sendJson(response, error.statusCode || 400, { error: error.message });
    return;
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const company = typeof payload.company === "string" ? payload.company.trim() : "";
  const service = typeof payload.service === "string" ? payload.service.trim() : "";
  const industry = typeof payload.industry === "string" ? payload.industry.trim() : "";
  const details = typeof payload.details === "string" ? payload.details.trim() : "";

  if (
    !name || name.length > 100
    || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || company.length > 120
    || !service || service.length > 120
    || industry.length > 120
    || !details || details.length > 3000
  ) {
    sendJson(response, 400, { error: "Please complete all required fields with valid information." });
    return;
  }

  const id = randomUUID();
  try {
    await mkdir(contactDataDirectory, { recursive: true });
    await writeFile(
      join(contactDataDirectory, `${id}.json`),
      JSON.stringify(
        {
          id,
          name,
          email,
          company,
          service,
          industry,
          details,
          receivedAt: new Date().toISOString(),
        },
        null,
        2,
      ),
      { flag: "wx", mode: 0o600 },
    );
  } catch (error) {
    console.error("Could not save contact inquiry.", error);
    sendJson(response, 500, { error: "Could not record your inquiry right now. Please try emailing us directly." });
    return;
  }

  sendJson(response, 201, { id, message: "Thank you. Your inquiry has been received by Shreepad Infotech." });
}

function parseCareerApplication(request) {
  let parser;
  try {
    parser = Busboy({
      headers: request.headers,
      limits: { files: 1, fields: 5, fieldSize: 2000, fileSize: maxResumeSize },
    });
  } catch {
    throw new Error("Please submit the application form with a valid resume attachment.");
  }

  return new Promise((resolve, reject) => {
    const fields = {};
    let resume;
    let fileCount = 0;
    let tooManyFiles = false;
    let tooManyFields = false;
    let fieldTooLarge = false;
    let fileTooLarge = false;
    let invalidFileField = false;

    parser.on("field", (name, value, info) => {
      if (info.valueTruncated) fieldTooLarge = true;
      if (Object.prototype.hasOwnProperty.call(fields, name)) {
        tooManyFields = true;
        return;
      }
      fields[name] = value;
    });

    parser.on("file", (fieldName, stream, info) => {
      fileCount += 1;
      if (fieldName !== "resume" || fileCount > 1) invalidFileField = true;

      const chunks = [];
      stream.on("data", (chunk) => chunks.push(chunk));
      stream.on("limit", () => { fileTooLarge = true; });
      stream.on("end", () => {
        if (fieldName === "resume" && fileCount === 1) {
          resume = {
            buffer: Buffer.concat(chunks),
            filename: info.filename,
          };
        }
      });
    });

    parser.on("filesLimit", () => { tooManyFiles = true; });
    parser.on("fieldsLimit", () => { tooManyFields = true; });
    parser.on("error", reject);
    parser.on("finish", () => resolve({
      fields,
      resume,
      tooManyFiles,
      tooManyFields,
      fieldTooLarge,
      fileTooLarge,
      invalidFileField,
    }));
    request.on("error", reject);
    request.pipe(parser);
  });
}

function hasExpectedResumeSignature(extension, buffer) {
  if (extension === ".pdf") return buffer.subarray(0, 5).toString() === "%PDF-";
  if (extension === ".doc") return buffer.subarray(0, 8).toString("hex") === "d0cf11e0a1b11ae1";
  if (extension === ".docx") {
    return buffer.subarray(0, 4).toString() === "PK\u0003\u0004"
      && buffer.includes(Buffer.from("[Content_Types].xml"));
  }
  return false;
}

async function saveCareerApplication(request, response) {
  let application;
  try {
    application = await parseCareerApplication(request);
  } catch {
    sendJson(response, 400, { error: "Please submit a valid application form with a resume attachment." });
    return;
  }

  if (application.fileTooLarge) {
    sendJson(response, 413, { error: "The resume must be 5 MB or smaller." });
    return;
  }
  if (application.tooManyFiles || application.tooManyFields || application.fieldTooLarge || application.invalidFileField) {
    sendJson(response, 400, { error: "The application form contains too many or invalid fields." });
    return;
  }

  const name = application.fields.name?.trim();
  const email = application.fields.email?.trim();
  const phone = application.fields.phone?.trim();
  const position = application.fields.position?.trim();
  const message = application.fields.message?.trim() || "";

  if (!name || name.length > 100 || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || !phone || phone.length > 30 || !position || position.length > 100 || message.length > 1000) {
    sendJson(response, 400, { error: "Please provide a valid name, email, phone number, and role." });
    return;
  }

  if (!application.resume?.buffer.length) {
    sendJson(response, 400, { error: "Please attach your resume." });
    return;
  }

  const originalFilename = (application.resume.filename || "")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .split(/[\\/]/)
    .pop()
    ?.slice(0, 255) || "";
  const extension = extname(originalFilename).toLowerCase();
  if (!hasExpectedResumeSignature(extension, application.resume.buffer)) {
    sendJson(response, 400, { error: "Attach a valid PDF, DOC, or DOCX resume." });
    return;
  }

  const id = randomUUID();
  const applicationDirectory = join(careerDataDirectory, id);
  const resumeFilename = `resume${extension}`;

  try {
    await mkdir(careerDataDirectory, { recursive: true });
    await mkdir(applicationDirectory);
    await writeFile(join(applicationDirectory, resumeFilename), application.resume.buffer, { flag: "wx", mode: 0o600 });
    await writeFile(join(applicationDirectory, "application.json"), JSON.stringify({
      id,
      name,
      email,
      phone,
      position,
      message,
      originalResumeName: originalFilename,
      resumeFile: resumeFilename,
      receivedAt: new Date().toISOString(),
    }, null, 2), { flag: "wx", mode: 0o600 });
  } catch (error) {
    await rm(applicationDirectory, { recursive: true, force: true });
    console.error("Could not save career application.", error);
    sendJson(response, 500, { error: "We could not save your application right now. Please try again later." });
    return;
  }

  sendJson(response, 201, { id, message: "Application received." });
}

const server = createServer(async (request, response) => {
  if (request.method === "OPTIONS") {
    sendJson(response, 204, {});
    return;
  }

  const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
  if (request.method === "GET" && url.pathname === "/api/health") {
    sendJson(response, 200, { status: "ok", service: "shreepad-infotech-api" });
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/career-applications") {
    await saveCareerApplication(request, response);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/contact") {
    await saveContactInquiry(request, response);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/consultation") {
    let payload;
    try {
      payload = await readJsonBody(request, 10_000);
    } catch (error) {
      sendJson(response, error.statusCode || 400, { error: error.message });
      return;
    }

    if (typeof payload.message !== "string" || !payload.message.trim()) {
      sendJson(response, 400, { error: "A non-empty message is required." });
      return;
    }

    sendJson(response, 200, {
      reply: recommendationFor(payload.message.trim()),
      source: "starter-guide",
    });
    return;
  }

  sendJson(response, 404, { error: "Route not found." });
});

server.listen(port, () => {
  console.log(`Shreepad Infotech API listening on http://localhost:${port}`);
});
