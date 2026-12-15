# AI Agent Instructions

## Project goal
Build a polished, trustworthy, mobile-first e-commerce website for selling iPhones in Bangladesh. The experience should feel premium and minimal, inspired by Apple's product presentation without copying Apple's assets, branding, or exact layouts.

## Working rules
- Read `PROJECT_SPEC.md`, `DESIGN_SYSTEM.md`, `TECH_STACK.md`, and relevant docs before coding.
- Implement one clearly defined task at a time. Do not silently expand scope.
- Keep existing working functionality. Avoid unrelated rewrites.
- Use TypeScript and strict typing; avoid `any` unless justified and documented.
- Prefer reusable, small components and clear file naming.
- Do not duplicate components or business logic when an existing implementation can be reused.
- Do not add dependencies without explaining their purpose and getting approval in the task context.
- Do not invent product, stock, price, warranty, payment, or delivery information.
- Use placeholder data clearly marked as demo/mock until real data is supplied.
- Never expose secrets, service-role keys, private tokens, payment credentials, or sensitive customer data in client code or source control.
- Validate price, discount, stock, order totals, and payment state on the server; do not trust client values.
- Keep admin routes and actions protected by authentication and authorization.
- Follow database access rules and row-level security (RLS) where applicable.
- Make layouts responsive and accessible: keyboard support, labels, focus states, contrast, alt text.
- Use the design tokens from `DESIGN_SYSTEM.md`; do not introduce arbitrary colors or typography.
- Prefer server components for read-heavy pages; use client components only when interactivity requires them.
- Avoid destructive database migrations or changing core schema without explaining the impact.
- Add or update tests for meaningful behavior and fix lint/type/build errors.
- Do not claim a task is complete unless you have checked the implementation and relevant tests.
- If requirements conflict or details are missing, note assumptions and ask only for essential clarification.

## Completion checklist
- [ ] Scope matches task
- [ ] UI matches design system
- [ ] Responsive behavior checked
- [ ] Accessibility basics checked
- [ ] TypeScript/lint/build checks run where available
- [ ] Relevant tests added or run
- [ ] No secrets or real customer data committed
- [ ] Docs updated if behavior or architecture changed
