import type { CaseStudy } from "./types";

export const SOLA_POS: CaseStudy = {
  meta: {
    slug: "sola-pos",
    name: "Sola POS",
    tagline: "Commercial Desktop Point-of-Sale for Restaurants and Cafés",
    badge: "Case Study · Technical + Product",
    description:
      "A desktop point-of-sale system built for a restaurant and café, with a cashier-first interface, manager analytics, role-based controls, and a self-contained install with no Docker or manual setup.",
    metrics: [
      { value: "3", label: "Cashiers using it" },
      { value: "4", label: "Payment methods" },
      { value: "6", label: "Report endpoints" },
      { value: "0", label: "Docker or manual setup on the cashier machine" },
    ],
    tags: ["Electron", "React", "TypeScript", "FastAPI", "PostgreSQL", "Clean Architecture"],
    github: "https://github.com/Mosapmohamd/Sola",
  },
  technical: {
    overview:
      "Sola POS is a commercial desktop point-of-sale application for restaurants and cafés. It covers the full order lifecycle, multi-method payments, cash-shift management, role-based access, and sales and staff reporting, and it installs as a single self-contained app.",
    problem:
      "The client's existing system was complicated for cashiers, limited in features, gave managers no useful reports, and was hard to install and maintain. They needed something fast to use at the counter, controlled for the owner, and simple to deploy.",
    constraints: [
      "It runs on ordinary cashier machines, so installation had to need no technical steps",
      "Cash handling needs strict controls, so shifts, roles, and order changes had to be enforced by the system",
      "The product is meant to be sold commercially over time, so the structure had to stay maintainable",
      "Receipts and kitchen tickets have to print correctly on real printers",
    ],
    architecture: {
      intro:
        "A Clean Architecture monorepo with an Electron and React desktop app, a FastAPI backend, and a PostgreSQL database that is bundled inside the installer.",
      steps: [
        { label: "Electron + React + TypeScript Desktop App", note: "The cashier and manager interface, with printing handled through Electron." },
        { label: "REST API", note: "JWT authentication with refresh tokens and role-based access." },
        { label: "FastAPI Backend", note: "Clean Architecture layers: presentation, application, domain, infrastructure, and persistence." },
        { label: "PostgreSQL", note: "Orders, payments, shifts, products, and employees, managed with migrations." },
        { label: "Bundled Runtime", note: "PostgreSQL and a PyInstaller-packaged backend ship inside the Electron app." },
      ],
    },
    decisions: [
      {
        title: "Why remove Docker and bundle everything?",
        challenge: "The first deployment approach used Docker, which the cashier machines and staff could not be expected to set up or maintain.",
        decision: "Bundled PostgreSQL and a PyInstaller-packaged backend inside the Electron installer, so the app starts everything itself.",
        reasoning: "A cashier should open the app and work. Removing Docker took away the biggest setup and support risk.",
        tradeoff:
          "More packaging complexity, and several bugs only showed up on a real Windows machine, so the install had to be tested there rather than only in a development environment.",
      },
      {
        title: "Why Clean Architecture in a monorepo?",
        challenge: "A commercial product keeps growing, and mixing business rules with UI and database code makes every change riskier.",
        decision: "Separated presentation, application, domain, infrastructure, and persistence layers across a monorepo.",
        reasoning: "Business rules such as shift and cancellation limits live in one place and can be tested without the interface or the database.",
        tradeoff: "More files and boilerplate up front than a simpler structure.",
      },
      {
        title: "Why enforce business rules in the backend?",
        challenge: "Cash controls are worthless if they only exist in the interface and can be bypassed.",
        decision: "Enforced the rules server-side: no orders without an open shift, and no cancelling an order that was previously held.",
        reasoning: "The backend is the single place every client passes through, so the rules cannot be skipped from the UI.",
        tradeoff: "The interface must handle and explain rejections clearly, which took its own design work.",
      },
      {
        title: "Why track printing per item?",
        challenge: "Kitchen tickets that print twice, or items that never print, cause real mistakes in service.",
        decision: "Tracked whether each order item has already been printed, shared across the hold and pay flows, so each item prints exactly once.",
        reasoning: "Per-item tracking handles orders that are held, resumed, and extended, which whole-order tracking cannot.",
        tradeoff: "Adds state to every order item that has to stay consistent across flows.",
      },
      {
        title: "Why make the database connection resilient?",
        challenge: "After the app ran for a while on a real machine, login started failing with connection errors.",
        decision: "Added connection health checks and recycling to the database engine, and proved the fix by reproducing the failure first.",
        reasoning: "A POS has to keep working through a full shift, and this bug had never shown up in short development sessions.",
        tradeoff: "A small overhead per connection, in exchange for stability over long sessions.",
      },
    ],
    quality: {
      intro:
        "Verification combined automated checks with testing on real hardware, which found problems that development environments hid.",
      items: [
        { label: "CI", sub: "GitHub Actions" },
        { label: "Real Windows", sub: "Install and startup tested on a real machine" },
        { label: "Real Printer", sub: "Receipt and kitchen ticket printing confirmed" },
        { label: "Reproduced Fixes", sub: "Bugs reproduced before being fixed" },
        { label: "Backups", sub: "Database backup and restore scripts" },
        { label: "Live", sub: "Running at the client" },
      ],
    },
    contribution: [
      "Designed the Clean Architecture monorepo and the database schema",
      "Built the FastAPI backend: orders, payments, shifts, products, employees, and reports",
      "Built the Electron, React, and TypeScript desktop interface for cashiers and managers",
      "Implemented receipt and kitchen-ticket printing",
      "Packaged PostgreSQL and the backend into a self-contained installer",
      "Debugged startup and long-session issues on a real Windows machine",
    ],
    stack: [
      "Electron",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL",
      "Alembic",
      "PyInstaller",
      "GitHub Actions",
    ],
    lessons:
      "Software that works in development is not the same as software that works on a cashier's machine. The hardest bugs, from startup hangs to connections that died after hours, only appeared on a real Windows install, so testing there early and reproducing each failure before fixing it saved the most time.",
  },
  product: {
    summary:
      "Sola POS gives a restaurant and café a point-of-sale system that cashiers can use quickly, that managers can learn from, and that the owner can control, without any technical setup.",
    users: {
      who: "A restaurant and café with three cashiers, plus managers and accounting staff",
      needs: [
        "Cashiers need a fast, simple screen they can use during a rush",
        "Managers need reports and analysis of sales, staff, and payments",
        "The owner needs control over cash, cancellations, and who can see what",
      ],
    },
    problem:
      "The client's previous system was complicated for cashiers and very limited: it gave managers no reports or analysis, did not support product sizes, add-ons, or many payment methods, and was difficult to install and maintain.",
    before: [
      "A complex interface that slowed cashiers down",
      "No reports or analytics for managers",
      "No support for sizes, modifiers, or many payment methods",
      "Hard to install and maintain",
    ],
    goals: [
      "A cashier interface simple enough to use at speed",
      "Reports and analytics for managers and accounting",
      "Controls that prevent cash leakage and tampering",
      "An install that needs no technical knowledge",
    ],
    decisions: [
      {
        title: "Design the cashier screen first",
        context: "Cashiers are the daily users and the previous system's complexity was the main complaint.",
        decision: "Kept the cashier flow simple and moved management features, such as reports, to the admin role.",
        why: "A simpler counter screen means faster service and fewer mistakes, and separating roles keeps cashiers from seeing what they do not need.",
        tradeoff: "Managers get a separate set of screens, which meant designing two experiences instead of one.",
      },
      {
        title: "Build the owner's cash controls into the system",
        context: "The owner wanted to prevent cash leakage and manipulation, and wanted accurate accounts at the end of each shift.",
        decision: "Required an open shift for any order, limited cancelling of previously held orders, required customer details for delivery, and produced a full closing report for each shift.",
        why: "Rules enforced by the system protect the business more reliably than rules enforced by instruction.",
        tradeoff: "Less freedom for cashiers, so each rule was kept tied to a clear control purpose.",
      },
      {
        title: "Support how the café really sells",
        context: "The old system could not handle sizes, add-ons, or the payment methods customers use.",
        decision: "Added per-product sizes, global add-ons with their own sizes, and four payment methods: cash, Visa, Instapay, and Vodafone Cash.",
        why: "A POS has to match real menus and local payment habits or staff end up working around it.",
        tradeoff: "More configuration for the manager, kept manageable by making add-ons reusable across products.",
      },
      {
        title: "Give managers analysis, not only a till",
        context: "The old system had no way for managers or accountants to see how the business was doing.",
        decision: "Added a dashboard and reports for sales, payments, top products, staff, shifts, and cash, with day, week, and month periods.",
        why: "Analysis is what turns a till into a tool the owner uses to run the business.",
        tradeoff: "Reports are limited to the admin role, so cashiers do not see business-wide figures.",
      },
      {
        title: "Make installation need no technical steps",
        context: "Setup and maintenance were a pain point, and cashier machines are not managed by technical staff.",
        decision: "Shipped everything in one installer with the database and backend included.",
        why: "If it is easy to install and keep running, the client does not depend on a technician for every issue.",
        tradeoff: "A heavier installer and more packaging work for me.",
      },
    ],
    outcomes: [
      { value: "3", label: "Cashiers using it" },
      { value: "4", label: "Payment methods supported" },
      { value: "1–3 mo", label: "Live at the client" },
    ],
    outcomeNotes: [
      "Live at the client for one to three months, with receipts and kitchen tickets printing on a real printer.",
      "The cashier experience was suited to the staff, and managers and accounting gained analytics the old system did not have.",
    ],
    role: [
      "Worked with the owner to turn cash-control needs into system rules",
      "Designed the cashier and manager experiences",
      "Decided what to simplify, what to restrict, and what to include",
      "Built, packaged, and deployed the product end to end",
    ],
    learned:
      "Most of the product value came from respecting the cashier's pace and the owner's need for control, not from adding features. Rules that looked small, like requiring an open shift, were exactly what the owner cared about most.",
  },
};
