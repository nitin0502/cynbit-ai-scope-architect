# Technical Report: Cynbit AI Scope & Quote Architect
**Candidate:** Nitin Raj  
**Role:** Full Stack Developer Intern — Cynbit Technologies  

---

## 1. Problem Statement
Traditional software agency and engineering lab websites rely on static "Contact Us" forms (Name, Email, Message). From both a user and developer perspective, this creates three bottlenecks:
- **High Visitor Drop-Off:** Prospective clients visiting Cynbit want immediate clarity on feasibility, tech stack, and timeline before committing to a sales call.
- **Ambiguous Requirements:** Unstructured contact messages lack technical scope, forcing engineering leads into repetitive discovery calls before writing an initial proposal.
- **Missed Brand Alignment:** Cynbit positions itself around *"scalable digital platforms, AI automation systems, and high-performance engineering labs,"* yet static intake forms do not demonstrate live AI engineering capability on the first touchpoint.

## 2. Technical Stack Choices
- **MongoDB Atlas & Mongoose ODM:** Selected for flexible document storage—AI-generated architecture blueprints contain nested sprint milestones, dynamic technology arrays, and variable-length deliverables that map naturally to BSON documents without rigid schema migrations.
- **Express.js & Node.js:** Provides a lightweight, non-blocking REST API layer (`POST /api/scopes/generate`, `GET /api/scopes`, `DELETE /api/scopes/:id`) with strict server-side validation and schema normalization before database persistence.
- **Google Gemini API (`@google/generative-ai`):** Configured with `responseMimeType: "application/json"` to enforce deterministic JSON output, paired with a multi-model fallback chain (`gemini-3.8-flash` -> `gemini-3.5-flash-lite` -> `gemini-2.0-flash`) to handle transient `503` demand spikes gracefully.
- **React (Vite) + Tailwind CSS + DaisyUI:** Delivers fast client-side state transitions, responsive layout grids, and a dark-mode engineering interface (`night` theme) aligned with Cynbit's brand identity.

## 3. Implementation Details
1. **Client Intake & Quick-Fill UX:** Users enter their contact details and project goals (or select from pre-built industry briefs) to trigger an asynchronous request to the Express backend.
2. **Structured AI Solutions Architect Pipeline:** The backend wraps the raw client brief in a system prompt tailored to Cynbit's engineering standards, extracting complexity tier (`MVP`, `Growth Scale`, `Enterprise AI`), estimated sprint duration, budget range, recommended stack, architecture notes, and phased milestones.
3. **Persistence & Lead Pipeline Management:** Every generated blueprint is validated and stored in MongoDB Atlas. The **Lead Pipeline** tab gives Cynbit's internal team real-time visibility into incoming leads, allowing them to inspect past scopes or remove test entries.
4. **One-Click Spec Export:** Prospective clients can download their generated technical blueprint as a formatted `.md` specification file to share with internal stakeholders.

## 4. Results & Impact
- **Immediate Value Delivery:** Converts passive website visitors into qualified leads by delivering a tailored architecture roadmap in seconds.
- **Structured Engineering Handoff:** Pre-organizes client requirements into actionable sprint phases and stack recommendations before the first discovery meeting.
- **Production Resilience:** Automated model failover and strict server-side schema sanitization ensure uninterrupted uptime during peak API traffic.