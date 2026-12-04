import type { Metadata } from "next";
import {
  Activity,
  BarChart3,
  Bone,
  Brain,
  ClipboardCheck,
  FileText,
  HeartPulse,
  Stethoscope,
  Users,
} from "lucide-react";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Medical Billing Specialties",
  description:
    "Explore medical billing and revenue cycle support for family practice, internal medicine, cardiology, orthopedics, dermatology, behavioral health, physical therapy, and pain management.",
};

const specialties = [
  {
    name: "Family Practice",
    category: "Primary care",
    description:
      "Billing support for the broad mix of visits and services commonly managed by family medicine practices.",
    icon: Users,
  },
  {
    name: "Internal Medicine",
    category: "Primary care",
    description:
      "Organized billing and coding workflows for internal medicine teams caring for adults with varied health needs.",
    icon: Stethoscope,
  },
  {
    name: "Cardiology",
    category: "Specialty care",
    description:
      "Practice-focused claim and coding support shaped around cardiology services and payer requirements.",
    icon: HeartPulse,
  },
  {
    name: "Orthopedics",
    category: "Specialty care",
    description:
      "Billing workflows for orthopedic visits, procedures, and the documentation that supports each claim.",
    icon: Bone,
  },
  {
    name: "Dermatology",
    category: "Specialty care",
    description:
      "Billing and coding coordination for dermatology evaluations, treatments, and procedural services.",
    icon: ClipboardCheck,
  },
  {
    name: "Behavioral Health",
    category: "Behavioral care",
    description:
      "Revenue cycle support that considers behavioral health documentation and applicable payer requirements.",
    icon: Brain,
  },
  {
    name: "Physical Therapy",
    category: "Rehabilitation",
    description:
      "Billing support for therapy visits and ongoing treatment workflows, with attention to authorization details.",
    icon: Activity,
  },
  {
    name: "Pain Management",
    category: "Specialty care",
    description:
      "Claim, coding, and follow-up support for pain management services and their related documentation.",
    icon: FileText,
  },
];

const supportAreas = [
  {
    title: "Medical billing and coding",
    description:
      "Coordinate charge information, coding review, and claim preparation around the workflow agreed with your practice.",
    icon: ClipboardCheck,
  },
  {
    title: "Eligibility and authorizations",
    description:
      "Discuss benefit verification and prior authorization steps that may be part of your specialty's process.",
    icon: FileText,
  },
  {
    title: "Denial and A/R follow-up",
    description:
      "Keep unpaid claims and denials visible, with next steps coordinated against the agreed responsibilities.",
    icon: Activity,
  },
  {
    title: "Reporting and communication",
    description:
      "Review useful billing updates and open items with a clear point of contact for your practice.",
    icon: BarChart3,
  },
];

export default function SpecialtiesPage() {
  return (
    <main id="main-content">
      <PageHero
        breadcrumb="Specialties"
        eyebrow="Specialty-focused practice support"
        title="Billing support shaped around your specialty."
        description="Every practice has its own services, documentation, and payer workflows. CareSource helps you discuss the right mix of medical billing, coding, and revenue cycle support for the way your team works."
        imageSrc="/heroes/services-hero.jpg"
        imageAlt="A healthcare team collaborating around a laptop in a bright clinic"
        primaryAction={{ label: "Discuss Your Practice", href: "/contact" }}
        secondaryAction={{ label: "Explore specialties", href: "#specialty-list" }}
        facts={[
          {
            title: "Specialty-aware",
            detail: "Workflows shaped around your practice",
          },
          {
            title: "Connected support",
            detail: "Billing, coding, and follow-up",
          },
          {
            title: "Clear coordination",
            detail: "Scope agreed with your team",
          },
        ]}
      />

      <section id="specialty-list" className="scroll-mt-24 py-10 sm:py-12 lg:py-16">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Specialties we support"
              title="Support for the care you provide."
              description="Explore the specialties currently featured by CareSource. We can discuss your practice's needs and confirm a suitable scope before any work begins."
            />
          </ScrollReveal>

          <div className="mt-8 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {specialties.map(({ name, category, description, icon: Icon }, index) => (
              <ScrollReveal key={name} delay={index * 0.04} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[18px] border border-brand-border bg-brand-background p-6 shadow-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-brand-accent/50 hover:shadow-card-hover motion-reduce:transition-none before:absolute before:inset-x-0 before:top-0 before:h-1 before:origin-left before:scale-x-0 before:bg-brand-accent before:transition-transform before:duration-500 group-hover:before:scale-x-100">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-12 place-items-center rounded-xl border border-brand-accent/15 bg-brand-peach/65 text-brand-accent-ink shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                      <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="font-display text-2xl font-semibold leading-none text-brand-accent/35">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-5 text-[0.68rem] font-extrabold uppercase tracking-[0.15em] text-brand-accent-ink">
                    {category}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-brand-dark">
                    {name}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-slate sm:text-[0.94rem]">
                    {description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-brand-border/75 bg-brand-background-wash/45 py-10 sm:py-12 lg:py-16">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Support across the revenue cycle"
              title="The work behind each claim matters."
              description="Your specialty informs the details. The services included, handoffs, and review points are discussed with your team and confirmed before support begins."
            />
          </ScrollReveal>

          <div className="mt-8 grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-4">
            {supportAreas.map(({ title, description, icon: Icon }, index) => (
              <ScrollReveal key={title} delay={index * 0.05} className="h-full">
                <article className="card-accent-line h-full rounded-2xl border border-brand-border bg-brand-background p-6 shadow-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-card-hover motion-reduce:transition-none">
                  <span className="grid size-11 place-items-center rounded-xl border border-brand-accent/15 bg-brand-peach/65 text-brand-accent-ink shadow-sm">
                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-xl font-semibold leading-tight text-brand-dark sm:text-2xl">
                    {title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-brand-slate">
                    {description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-background-wash py-10 text-brand-dark sm:py-12 lg:py-16">
        <Container>
          <ScrollReveal>
            <div className="flex flex-col gap-7 rounded-3xl border border-brand-border bg-brand-background p-6 shadow-card sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:p-10">
              <div className="max-w-3xl">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-accent">
                  Your practice, your workflow
                </p>
                <h2 className="text-balance font-display text-3xl font-semibold leading-[1.04] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                  Do not see your specialty listed?
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-slate sm:text-lg">
                  Tell us about your practice and the support you are exploring. We can review your needs together and confirm whether the right scope is a fit.
                </p>
              </div>
              <Button href="/contact" size="lg" showArrow className="shrink-0 self-start">
                Talk to CareSource
              </Button>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </main>
  );
}
