# Product instance — Agentomatic

This repo is the public website for **Agentomatic** at https://www.agentomatic.in. Voice runtime and booking live in appointment-booker. This site calls them through env. Do not reimplement them here.

| Field | Value |
| --- | --- |
| company_name | Agentomatic |
| legal_entity | Agentomatic Innovation Labs Pvt. Ltd. |
| product_one_liner | your ai front desk. Phone-ready agents that answer, qualify, book, and hand off with context. |
| repo_role | Next.js marketing site, Sanity blog and studio, and the demo/lead API routes |
| github_owner | project-tequila |
| github_repo | agentomatic-website |
| default_branch | master |
| github_ci_workflow | unset |
| frontend_path | . |
| frontend_app | src/app |
| package_manager | npm |
| framework | Next.js 16 App Router, React 19, TypeScript, Tailwind 4 |
| ui | Tailwind, Framer Motion, Sanity. Pages live in `src/app`. Brand lock is `.cursor/docs/brand-guidelines.md`. |
| frontend_vercel_json | unset |
| deploy | Vercel for https://www.agentomatic.in. GitHub `project-tequila/agentomatic-website`, production branch `master`. Do not treat agentomatic.com as canonical. |
| backend_services | none in this repo. Voice and booking stay in appointment-booker. This site calls them with `API_GATEWAY_URL` and the demo routes. |
| api_routes | `src/app/api/demo/web-voice`, `src/app/api/demo/outbound-call`, `src/app/api/leads/hubspot` |
| upstream_gateway | `API_GATEWAY_URL` in env. Do not add FastAPI, LangGraph, Docker, or Railway config to this repo. |
| bash_rule | Windows PowerShell. Run npm from the repo root. No WSL. |
| tests | `npm run lint`, `npm test`, and `npm run build` |
| playwright_mcp_server | user-playwright |
| docker_compose_path | unset |
| railway_toml_glob | unset |
| railway_json_glob | unset |
| railway_project_id | unset |
| vercel_project_id | unset |
| vercel_team_id | unset |
| supabase_project_ref | unset |
| langfuse_host | unset |
| notion_ai_agents_id | unset |
| notion_backend_id | unset |
| notion_frontend_id | unset |
| notion_platform_id | unset |
| notion_pitfalls_id | unset |
| brand_guidelines_path | .cursor/docs/brand-guidelines.md |
| seo_module | `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` |
| public_routes | / · /about · /agents · /blog · /contact · /pricing · /privacy · /solutions · /studio · /terms · /vision |
| sanity_project_id | 1urzpjii |
| sanity_dataset | production |
| sanity_studio_path | /studio |
| canonical_host | www.agentomatic.in |
