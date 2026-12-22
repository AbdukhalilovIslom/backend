import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { PortfolioContentEntity } from './portfolio.entity.js';

const defaults: Record<string, unknown> = {
  profile: {
    name: 'Islom Abdukhalilov', role: 'Software Engineer',
    resumeLabel: 'Download Resume 📄', resumeUrl: '/resume.pdf',
    about: "I'm Islom, a Full Stack Developer specializing in React, Next.js, TypeScript, and Node.js. I enjoy building modern, responsive, and scalable web applications with clean, maintainable code and intuitive user experiences.",
  },
  experiences: [
    { period: 'July 2025 – April 2026', company: 'Full Stack Developer (Node.js + React) — Twistly | Apps Do Wonders', href: null, description: 'Built features for an AI-powered Microsoft Office add-in for PowerPoint, Excel, and Word, used by hundreds of thousands of users. Shipped UI from design, developed backend APIs, and integrated LLM providers with Zod schemas and prompt engineering for reliable structured outputs.', stack: 'Node.js • React • LLMs • Zod • Prompt Engineering' },
    { period: 'July 2024 – June 2025', company: 'Frontend Web Developer — Carplus', href: 'https://carplus.co.uk/', description: 'Rebuilt the public website from a new Figma design, including the car search experience and a 10–12 step application form that collects applicant information for credit decisions.', stack: 'Next.js • React • CRM • SEO • Zustand • Ant Design' },
    { period: 'Jan 2024 – July 2024', company: 'Frontend Web Developer — The Agency Marketing', href: 'https://theagency.uz/', description: 'Worked on client websites and admin dashboards, independently delivering multiple sites and their CMS dashboards end-to-end, including Yapon Do’kon, MSK Steel, MSK Buro, EnterSolar, IQwatt, Woodline, and theagency.uz.', stack: 'Next.js • Strapi • CSS • Framer Motion' },
    { period: 'May 2022 – May 2023', company: 'Frontend Web Developer — DigitalGov Innovation Hub', href: 'https://digitalgov.uz/', description: 'Worked in a cross-functional team of about 10 people to deliver web products and admin dashboards. Contributed to GetTutor, which connects students with tutors, and Fonoteka, a music-streaming web app.', stack: 'React • Redux • Framer Motion • Context' },
    { period: 'Dec 2021 – May 2022', company: 'Frontend Web Developer — The Rolling Scopes School', href: '/8hw1wzd9.pdf', description: 'Completed the RS School frontend program and built individual projects with JavaScript, TypeScript, React, Next.js, Node.js, CSS/SCSS, algorithms, unit testing, and CI/CD.', stack: 'JavaScript • TypeScript • React • Next.js • Node.js • SCSS • Testing' },
  ],
  education: [
    { school: 'ILMZ.UZ', degree: 'Network Administration', completion: 'Completion: Sept 2026', details: 'Studying networking fundamentals, OSI and TCP/IP, IPv4/IPv6, subnetting, VLSM, network protocols, and Cisco IOS. Built and configured VLANs, routing, DHCP, ACL, NAT/PAT, VPN, and network redundancy using Cisco equipment.' },
    { school: 'Inha University in Tashkent', degree: 'Bachelor of Science in Computer Science', completion: 'Completion: June 2027', details: 'Relevant coursework: Software Engineering Principles, Cloud Computing, Data Structures and Algorithms (C++), Artificial Intelligence (Python), and Web Development (JavaScript).' },
  ],
  projects: [
    { period: '2025', name: 'Globalexpedited', href: 'http://globalexpedited.net/', description: 'Logistic company', stack: 'NextJs • SCSS', image: '/projects/globalexpedited.png' },
    { period: 'Support', name: 'Carplus UK', href: 'https://carplus.co.uk/', description: 'Carfinance', stack: 'NextJs • CSS • MUI', image: '/projects/carplus.png' },
    { period: '2024', name: 'Ledart', href: 'https://ledart.uz/', description: 'Shop of variety screens', stack: 'NextJs • CSS • MUI', image: '/projects/ledart.svg' },
    { period: '2024', name: 'MSK Steel', href: 'https://msk-steel.uz/', description: 'Production of lifting steel cables and fasteners.', stack: 'NextJs • Strapi • CSS • Framer Motion • MUI', image: '/projects/steel.svg' },
    { period: '2024', name: 'Entersolar', href: 'https://enter-solar.uz/', description: 'Manufacturer of solar panels in Uzbekistan.', stack: 'NextJs • Strapi • CSS • Framer Motion • MUI', image: '/projects/solar.png' },
    { period: '2024', name: 'MSK Buro', href: 'https://msk-buro.uz/', description: 'Bureau of design and architecture in Tashkent.', stack: 'NextJs • Strapi • CSS • Framer Motion • MUI', image: '/projects/buro.svg' },
    { period: '2024', name: 'IQwatt', href: 'https://iqwatt.uz/', description: 'Canadian manufacturer of electric underfloor heating.', stack: 'NextJs • Strapi • CSS • Framer Motion • MUI', image: '/projects/iqwatt.svg' },
    { period: 'Support', name: 'TheAgency', href: 'https://theagency.uz/', description: 'Marketing agency The Agency', stack: 'NextJs • CSS • Framer Motion • MUI', image: '/projects/agency.svg' },
    { period: 'Support', name: 'Yapon Do’kon', href: 'https://yapondokon.uz/', description: 'A chain of stores selling Japanese home care and personal care products.', stack: 'NextJs • CSS • Framer Motion • MUI', image: '/projects/yapon.png' },
    { period: 'Support', name: 'Woodline', href: 'https://woodlinepro.uz/', description: 'A network of furniture stores of own production in Uzbekistan.', stack: 'NextJs • CSS • MUI', image: '/projects/woodline.svg' },
  ],
  miniProjects: [
    { period: '2023', name: 'Collector (Itransition)', href: 'https://itransition-course-project-islom.netlify.app/', description: 'Collections and Items saver', stack: 'React • NodeJs • SCSS' },
    { period: '2021', name: 'Movie App (Rsschool)', href: 'https://movieapp070.netlify.app/', description: 'Newest Movies', stack: 'html • css • javascript' },
    { period: '2021', name: 'Memory Game (Rsschool)', href: 'https://memory-game-rsschool.netlify.app/', description: 'memory related game', stack: 'html • css • javascript' },
    { period: '2021', name: 'Vertual Keybord (Rsschool)', href: 'https://abdukhalilovislom.github.io/vertual-keyboard/', description: 'Newest Movies', stack: 'html • css • javascript' },
  ],
  socialLinks: [
    { label: 'Telegram', name: 'islom_tg', href: 'https://t.me/abduxalilov_i' },
    { label: 'Github', name: 'islom_github', href: 'https://github.com/AbdukhalilovIslom' },
    { label: 'Linkedin', name: 'abdukhalilov', href: 'https://www.linkedin.com/in/abdukhalilov/' },
    { label: 'Email', name: 'abdukhalilovislom2021@gmail.com', href: 'mailto:abdukhalilovislom2021@gmail.com' },
    { label: 'Phone', name: '+998 93 102 21 29', href: 'tel:+998931022129' },
  ],
};

@Injectable()
export class PortfolioService implements OnModuleInit {
  constructor(
    @InjectRepository(PortfolioContentEntity) private readonly repo: Repository<PortfolioContentEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async onModuleInit() {
    for (const [key, value] of Object.entries(defaults)) {
      if (key === 'experiences') continue;
      if (!(await this.repo.exists({ where: { key } }))) await this.repo.save({ key, value });
    }
    if (!(await this.repo.exists({ where: { key: 'experiences' } }))) {
      const queryRunner = this.dataSource.createQueryRunner();
      await queryRunner.connect();
      let legacyExperiences: unknown[] = [];
      try {
        if (await queryRunner.hasTable('experiences')) {
          legacyExperiences = await queryRunner.query(
            'SELECT period, company, href, description, stack FROM experiences ORDER BY id ASC',
          );
        }
      } finally {
        await queryRunner.release();
      }
      const value = legacyExperiences.length
        ? legacyExperiences
        : defaults.experiences;
      await this.repo.save({ key: 'experiences', value });
    }
  }

  async getAll() {
    const rows = await this.repo.find();
    return Object.fromEntries(rows.map(({ key, value }) => [key, value]));
  }

  async saveAll(data: Record<string, unknown>) {
    for (const key of ['profile', 'education', 'experiences', 'projects', 'miniProjects', 'socialLinks']) {
      if (!(key in data)) throw new Error(`Missing portfolio field: ${key}`);
      await this.repo.save({ key, value: data[key] });
    }
    return this.getAll();
  }
}
