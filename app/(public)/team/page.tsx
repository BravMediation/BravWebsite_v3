import type { Metadata } from "next";
import { LINKEDIN_JOBS_URL } from "@/lib/content/links";
import CallToAction from "@/components/sections/CallToAction";
import PageHero from "@/components/sections/PageHero";
import Card from "@/components/ui/Card";
import PersonGrid from "@/components/ui/PersonGrid";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import SocialIcon from "@/components/ui/SocialIcon";
import { consultants, contributors, leadership, seniorTeam } from "@/lib/content/team";

export const metadata: Metadata = {
  title: "Team | Brāv",
  description: "Meet the leadership, consultants, ambassadors, interns and contributors behind Brāv.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Team"
        title="The people behind Brāv"
        lead="Leaders, consultants, ambassadors, interns and contributors who build the platform and keep it running."
      />

      <Section tone="white">
        <SectionHeader eyebrow="Leadership" title="Meet our team" />
        <div className="grid md:grid-cols-2 gap-5 mt-14">
          {leadership.map((person) => (
            <Card
              key={person.name}
              label={person.title}
              title={person.name}
              action={
                person.linkedin && (
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${person.name} on LinkedIn`}
                    className="shrink-0 size-10 rounded-full flex items-center justify-center bg-brav-navy text-white hover:bg-brav-teal hover:text-brav-on-teal transition-colors"
                  >
                    <SocialIcon name="linkedin" />
                  </a>
                )
              }
            >
              <p className="type-body">{person.bio}</p>
            </Card>
          ))}
        </div>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 mt-12">
          {seniorTeam.map((person) => (
            <li key={person.name} className="border-l-4 border-brav-teal pl-4">
              <h3 className="type-title">{person.name}</h3>
              <p className="type-body">{person.title}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sand">
        <SectionHeader eyebrow="Extended team" title="Consultants & ambassadors" />
        <div className="mt-14">
          <PersonGrid people={consultants} />
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow="Our people" title="Interns & contributors" />
        <div className="mt-14">
          <PersonGrid people={contributors} perRow={5} />
        </div>
      </Section>

      <CallToAction
        eyebrow="Careers"
        title="Join our team"
        lead="See our open roles on LinkedIn."
      >
        <a href={LINKEDIN_JOBS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Explore Careers</a>
      </CallToAction>
    </>
  );
}
