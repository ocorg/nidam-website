'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

/* ── ProjectScreenshot ───────────────────────────────────────────── */
interface ProjectScreenshotProps {
  src?: string;
  alt: string;
}

function ProjectScreenshot({ src, alt }: ProjectScreenshotProps) {
  if (src) {
    return (
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl">
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl
                 bg-nidam-navy flex items-center justify-center"
      style={{
        backgroundImage:
          'radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
      role="img"
      aria-label={alt}
    >
      <span className="text-white/30 text-sm text-center px-6">{alt}</span>
    </div>
  );
}

/* ── Tech tag ────────────────────────────────────────────────────── */
const TECH_TAGS = ['Next.js', 'TypeScript', 'Supabase', 'Vercel'];

function TechTags() {
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {TECH_TAGS.map((tag) => (
        <span
          key={tag}
          className="text-xs font-medium border border-nidam-line text-nidam-muted rounded-full px-3 py-1"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

/* ── Status badge ────────────────────────────────────────────────── */
function StatusBadge({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="w-2 h-2 rounded-full bg-nidam-green-dark animate-pulse flex-shrink-0"
        aria-hidden="true"
      />
      <span className="text-sm text-green-700 font-medium">{label}</span>
    </div>
  );
}

/* ── Projects section ────────────────────────────────────────────── */
export default function Projects() {
  const t = useTranslations('projects');

  return (
    <section
      id="projects"
      className="py-24 bg-nidam-surface"
      aria-labelledby="projects-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 id="projects-title" className="text-4xl font-bold text-nidam-navy">
            {t('title')}
          </h2>
          <p className="text-xl font-semibold text-nidam-navy mt-2">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="flex flex-col gap-20">

          {/* ── Card 1: BZG Group Terminal ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Screenshot left */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <ProjectScreenshot alt="BZG Group Terminal" />
            </motion.div>

            {/* Content right */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge variant="default">{t('project1_sector')}</Badge>
                <StatusBadge label={t('project1_status')} />
              </div>
              <h3 className="text-2xl font-bold text-nidam-navy mb-3">
                {t('project1_title')}
              </h3>
              <p className="text-nidam-muted leading-relaxed">
                {t('project1_desc')}
              </p>
              <TechTags />
            </motion.div>
          </div>

          {/* ── Card 2: Solident Terminal ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Content left (reversed on desktop) */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="order-2 md:order-1"
            >
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge variant="navy">{t('project2_sector')}</Badge>
                <StatusBadge label={t('project2_status')} />
              </div>
              <h3 className="text-2xl font-bold text-nidam-navy mb-3">
                {t('project2_title')}
              </h3>
              <p className="text-nidam-muted leading-relaxed">
                {t('project2_desc')}
              </p>
              <TechTags />
            </motion.div>

            {/* Screenshot right */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="order-1 md:order-2"
            >
              <ProjectScreenshot alt="Solident Terminal" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
