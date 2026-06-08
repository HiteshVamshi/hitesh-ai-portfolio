# Hitesh Vamshi Portfolio

Modern recruiter-facing portfolio for Hitesh Vamshi, a Senior Data Scientist / AI Engineer focused on production AI systems for personalized learning platforms.

## Highlights

- Built with Next.js, TypeScript, and Tailwind CSS
- Focused pages for experience, case studies, projects, skills, resume, and contact
- MDX content files for long-form case studies and project writeups
- Responsive dark-mode design optimized for recruiter and hiring-manager scanning
- SEO metadata, OpenGraph image, sitemap, and robots routes

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

If port `3000` is busy:

```bash
npm run dev -- -p 3001
```

## Production Build

```bash
npm run lint
npm run typecheck
npm run build
```

## Content

- Case studies: `content/case-studies`
- Projects: `content/projects`
- Profile data: `data/profile.ts`
- Project links: `data/projects.ts`
- Skills and experience: `data/skills.ts`, `data/experience.ts`

## Deployment

This site is deployable on Vercel. The default Next.js build command is:

```bash
npm run build
```
