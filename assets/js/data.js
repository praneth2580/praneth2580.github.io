/*
 * PRANETH.TV — programme data
 * ---------------------------------------------------------------
 * Everything the site says about work experience lives here.
 * Edit this file to add / change companies and their projects.
 * Personal (open-source) projects live in /projects.json.
 */
window.PTV = {
  profile: {
    name: "Praneth Vasudeo Pujari",
    shortName: "Praneth V. Pujari",
    role: "Full-stack developer, Android and Android TV",
    location: "Mumbai, India",
    email: "praneth.v.poojary25800@gmail.com",
    github: "https://github.com/praneth2580",
    linkedin: "https://www.linkedin.com/in/praneth-poojary-647420185",
    resume: "Praneth Vasudeo Pujari.pdf",
    careerStart: "2021-11-01",
  },

  companies: [
    {
      id: "apprication",
      channel: "03",
      name: "Apprication Pvt Ltd",
      short: "Apprication",
      role: "Senior Full-Stack Developer",
      place: "Goregaon, Mumbai",
      start: "2025-10-01",
      end: null, // null = present
      live: true,
      summary:
        "Building the Quickvee commerce platform: a payment gateway, a POS back office, AI-powered merchant analytics and the mobile apps that sit on top. I work across the stack, from Go and Node services to Next.js consoles and React Native apps, with 1,500+ commits across 15 repositories so far.",
      programmes: [
        {
          title: "Quickvee Pay — Merchant Console",
          slot: "Jan 2026 – Now",
          genre: "Payments, web",
          stack: ["Next.js", "TypeScript", "Redux Toolkit", "MUI", "TanStack Table", "Tesseract.js", "AWS S3", "Vitest"],
          synopsis:
            "The web console merchants and operations teams use to run card and ACH payments. I am the primary contributor, with roughly 800 commits and two-thirds of the codebase.",
          highlights: [
            "Fraud-rules editor with nested condition groups, plus backtesting of rules against historical payments",
            "Fraud review queue with approve/deny decision notes and risk insights",
            "Payouts, pricing plans with fixed-fee structures and API-key management",
            "OCR document extraction (Tesseract + pdf.js) for onboarding and bank-account validation with name matching",
            "“View as merchant” support sessions, stuck-payment replay and full payment status history",
          ],
        },
        {
          title: "Quickvee Pay — Payments Engine",
          slot: "Feb 2026 – Now",
          genre: "Payments, backend",
          stack: ["Go", "chi", "PostgreSQL", "Kafka", "AWS Secrets Manager", "Datadog", "Docker", "Nginx"],
          synopsis:
            "The Go service behind Quickvee Pay. I own its real-time fraud evaluation engine and many of the merchant-facing APIs.",
          highlights: [
            "Rule-based fraud evaluation over transaction facts: user risk scores, account age and IP-intelligence (country / proxy) signals",
            "Rule backtesting, merchant scoping and test mode, with Slack and email fraud alerts",
            "Payouts API integrated with an external payout provider",
            "Scheduled reports, daily volume reports, returns, disputes and recurring plans with past-due tracking",
            "Merchant onboarding with secure reset-token flows and templated HTML email",
          ],
        },
        {
          title: "Quickvee Pay Mobile",
          slot: "Sep 2026 – Oct 2026",
          genre: "Mobile, iOS and Android",
          stack: ["React Native", "Expo", "TypeScript", "Firebase Crashlytics", "Jest"],
          synopsis:
            "The merchant dashboard rebuilt for phones around native patterns rather than ported tables.",
          highlights: [
            "Face ID / biometric sign-in with secure on-device storage",
            "ACH payment flow, deposits, disputes and returns screens",
            "Recurring plans with timezone-aware scheduling",
            "Receipt sharing, report trend charts and permission-aware navigation",
          ],
        },
        {
          title: "Quickvee AI Studio",
          slot: "Apr 2026 – Aug 2026",
          genre: "AI, analytics",
          stack: ["Next.js 16", "React", "Vega-Lite", "Recharts", "PostgreSQL", "Playwright"],
          synopsis:
            "Merchants ask questions about their store in plain English and get AI-generated dashboards streamed back to them.",
          highlights: [
            "Streaming dashboard and report generation, with a searchable library of saved results",
            "Scheduled reports delivered by email and SMS, with run-now and snapshots",
            "AI-assisted purchase-order tool covering drafts, vendor selection and received quantities",
            "Earlier streaming chat assistant with markdown rendering, XLSX export and invoice upload",
          ],
        },
        {
          title: "Quickvee POS — Platform & Back Office",
          slot: "Nov 2025 – Oct 2026",
          genre: "POS, full-stack",
          stack: ["Node.js", "Express", "MySQL", "AWS SQS", "React", "Redux"],
          synopsis:
            "The Node.js core that powers the point-of-sale and merchant back office, plus the admin panel merchants use every day.",
          highlights: [
            "Migrated legacy PHP endpoints (discounts, vendors, re-orders) to Node.js",
            "Event-driven purchase-order pipeline on SQS, with UPC / custom-code product matching and email summaries",
            "Copy purchase orders across stores for multi-location merchants",
            "Customer management overhaul: account merging, loyalty points, store credit and order history",
            "Virtualised lists for large employee rosters, plus an account-deletion request workflow",
          ],
        },
        {
          title: "Online Storefront & Product Search",
          slot: "Dec 2025 – Feb 2026",
          genre: "E-commerce, search",
          stack: ["React", "Redux", "OpenSearch", "Node.js"],
          synopsis:
            "The customer-facing online store for Quickvee merchants and the search service behind it.",
          highlights: [
            "Category, brand, tag, discount and price filters with URL-synced state",
            "Search sorting by price, discount, newest and most-viewed",
            "Product-view logging that feeds the popularity ranking",
          ],
        },
        {
          title: "Merchant Account Application",
          slot: "Mar 2026 – Apr 2026",
          genre: "Onboarding, web",
          stack: ["React", "TypeScript", "Vite", "Radix UI"],
          synopsis:
            "A multi-step application that takes a new merchant from sign-up to a submitted account.",
          highlights: [
            "Legal, location, owner, banking, hardware and payment steps with validation at each stage",
            "Government-ID upload and masked SSN entry, with client-side encryption of sensitive fields",
            "Hardware selection with coupon pricing and ACH / card payment",
          ],
        },
      ],
    },
    {
      id: "cableguy",
      channel: "04",
      name: "Cableguy CATV Digital Pvt Ltd",
      short: "Cableguy",
      role: "Senior Software Developer",
      place: "Bhayander, Mumbai",
      start: "2021-11-01",
      end: "2025-10-01",
      live: false,
      summary:
        "Four years building the software that runs a cable and OTT business: subscriber billing, broadcast content management, customer messaging and the Android TV app on the set-top box.",
      programmes: [
        {
          title: "Subscriber Management System",
          slot: "Core product",
          genre: "Cable and OTT, full-stack",
          stack: ["Node.js", "Express", "React", "PostgreSQL", "Socket.io"],
          synopsis:
            "The enterprise system that runs subscriptions, billing and day-to-day operations for cable and OTT platforms.",
          highlights: [
            "Payments, invoicing and prepaid / postpaid subscription management",
            "TRAI-compliant regulatory reporting and automated MIS for audits",
            "Hierarchical MSO → LCO access with granular role-based permissions",
            "Real-time operations dashboard (subscribers, complaints, revenue) over Socket.io",
            "Inventory for set-top boxes, routers and smart cards with QR / barcode tagging",
          ],
        },
        {
          title: "IPTV Platform — Android TV",
          slot: "Living-room app",
          genre: "Android TV, media",
          stack: ["Android", "Kotlin", "Jetpack Compose", "ExoPlayer"],
          synopsis:
            "A native Android TV app that delivers live TV and OTT content with a remote-friendly, leanback interface.",
          highlights: [
            "Live TV, video on demand and deep links into OTT apps",
            "Dynamic electronic programme guide (EPG) — yes, like this site",
            "Profiles, watch history and parental controls",
            "Auto-recovery from stream drops, retry logic and adaptive bitrate",
            "Multi-language subtitles and audio-track switching",
          ],
        },
        {
          title: "Broadcast Content Management System",
          slot: "Media operations",
          genre: "Media, real-time",
          stack: ["Node.js", "React", "Socket.io", "FFmpeg"],
          synopsis:
            "A modular CMS for broadcasting and OTT teams, built for real-time multi-user editing.",
          highlights: [
            "FFmpeg pipeline for encoding, compression, thumbnails and format conversion",
            "Scheduling, approval workflows and publishing queues",
            "Multi-language and region-specific publishing",
            "Viewership, completion-rate and content-performance analytics",
          ],
        },
        {
          title: "WhatsApp Campaign Manager",
          slot: "Customer messaging",
          genre: "Messaging, backend",
          stack: ["Node.js", "WhatsApp Cloud API", "PostgreSQL", "Queues"],
          synopsis:
            "An enterprise messaging platform on the WhatsApp Cloud API.",
          highlights: [
            "Bulk templated campaigns with multilingual content and scheduling",
            "Webhooks for delivery, read and reply tracking",
            "Multi-account isolation for departments and clients",
            "Rate limiting, queuing and failover under heavy load",
          ],
        },
        {
          title: "TravoHill — Travel & Ride Booking",
          slot: "Web + Android",
          genre: "Mobility, full-stack",
          stack: ["React", "Vite", "Node.js", "Android", "Google Maps API"],
          synopsis:
            "A ride-booking platform with separate customer and driver apps and live tracking.",
          highlights: [
            "Real-time bookings with live GPS tracking and push notifications",
            "Route planning, distance and fare estimation, plus peak-hour pricing",
            "Wallet, automated invoicing, cancellations and refunds",
            "Driver verification and rating system",
          ],
        },
        {
          title: "E-Commerce Portal",
          slot: "Online retail",
          genre: "E-commerce, full-stack",
          stack: ["React", "Node.js", "PostgreSQL", "Razorpay"],
          synopsis:
            "An online shop covering the full order lifecycle, with an admin back end.",
          highlights: [
            "Catalogue, cart, authentication and real-time order tracking",
            "Payment gateway checkout with refund APIs",
            "Admin for inventory, promotions and analytics",
          ],
        },
        {
          title: "Production Servers & Databases",
          slot: "Always on",
          genre: "DevOps",
          stack: ["PostgreSQL", "MySQL", "Redis", "Nginx", "PM2", "Grafana"],
          synopsis:
            "Kept real-time applications running in production for multiple client systems.",
          highlights: [
            "Deployed Node.js APIs on cloud VPS and on-prem servers",
            "Redis caching, load balancing, monitoring and alerting",
            "Backups, disaster-recovery drills and schema tuning for high-traffic portals",
            "SSL, firewalls and server hardening",
          ],
        },
      ],
    },
  ],

  stack: [
    { band: "Frontend", items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "MUI"] },
    { band: "Backend", items: ["Go", "Node.js", "Express", "Nest.js", "Socket.io", "REST APIs"] },
    { band: "Mobile & TV", items: ["Android (Java/Kotlin)", "Jetpack Compose", "ExoPlayer", "Android TV", "React Native", "Expo"] },
    { band: "Data", items: ["PostgreSQL", "MySQL", "Redis", "OpenSearch", "Kafka", "AWS SQS"] },
    { band: "Infra & Tools", items: ["Docker", "AWS", "Nginx", "Datadog", "Grafana", "Git"] },
    { band: "Also speaks", items: ["Python", "C# / .NET", "FFmpeg", "Playwright", "Vitest", "Jest"] },
  ],
};
