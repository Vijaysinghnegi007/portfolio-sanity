import { SITE_EMAIL, SITE_URL } from "@/lib/site";

const body = `# Vijay Singh Negi | Frontend Developer & Web Designer

> Vijay Singh Negi is a Frontend Developer & Web Designer based in Dehradun, India, building fast, responsive websites and web applications with Next.js, React, TypeScript and Sanity CMS.

Vijay Singh Negi is a freelance frontend developer and web designer based in Dehradun, India. This is a single-page portfolio: primary sections are server-rendered and reachable at the anchors listed below.

## Sections

- [About Me](${SITE_URL}/#about): Background, professional focus and experience.
- [Skills & Tools](${SITE_URL}/#skills): HTML, CSS, JavaScript, React, Next.js, TypeScript, Tailwind CSS, Git, GitHub, Framer Motion, GSAP, Sanity CMS.
- [Featured Projects](${SITE_URL}/#projects): Selected work including Personal Portfolio (Next.js + Sanity CMS), Axel Web Technologies (Next.js agency website), Learnora learning management system (Next.js, Prisma, Better Auth, Neon PostgreSQL) and Slide Swap Button (open-source Magic UI component).
- [FAQ](${SITE_URL}/#faq): Frequently asked questions about services, process, pricing, timelines and remote work.
- [Certifications](${SITE_URL}/#certifications): Employee of the Quarter, Claude AI Fluency, Claude 101 and OpenAI Learning Badge.
- [Contact](${SITE_URL}/#contact): Contact form (name, email, phone, company, service and project details) and direct email.

## Optional

- [Email Vijay Singh Negi](mailto:${SITE_EMAIL})
- [LinkedIn](https://www.linkedin.com/in/vijaysinghnegi672/)
- [GitHub](https://github.com/Vijaysinghnegi007)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;

export function GET() {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
