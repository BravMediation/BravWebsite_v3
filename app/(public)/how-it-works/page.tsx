import type { Metadata } from "next";
import Link from "next/link";
import CallToAction from "@/components/sections/CallToAction";
import PageHero from "@/components/sections/PageHero";
import AccentList from "@/components/ui/AccentList";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import StepList from "@/components/ui/StepList";
import YouTubePlayer from "@/components/ui/YouTubePlayer";
import { SCHEDULE_URL } from "@/lib/content/links";
import { CRISIS_HELP } from "@/lib/content/safety";
import { steps } from "@/lib/content/steps";

export const metadata: Metadata = {
  title: "How It Works | Brāv",
  description:
    "See how a Brāv session works, what a Brāv One does, and how Brāv differs from mediation and counseling.",
};

const sessionMoments = [
  {
    title: "Bring everyone involved",
    body: "Whoever schedules makes sure everyone attends. We can help get someone to join, at an additional cost.",
  },
  {
    title: "Join from anywhere",
    body: "Take part by video from home, or wherever you feel most comfortable.",
  },
  {
    title: "Know who's who",
    body: "Your Brāv One wears a Brāv shirt, so you can always tell who is guiding the session.",
  },
  {
    title: "Look at new options",
    body: "Your Brāv One helps everyone explore alternatives they may not have considered.",
  },
  {
    title: "Stay in control",
    body: "A Panic Button is there if you see something you shouldn't.",
  },
  {
    title: "Leave with a next step",
    body: "Sign an agreement everyone accepts, or book another session to work on what's left.",
  },
];

const bravOneDoes = [
  "Has no connection to anyone in the session",
  "Brings a fresh perspective to the conflict",
  "Helps each side work toward a realistic compromise",
  "Keeps what you share private",
];

const comparisons = [
  {
    title: "Mediation",
    body: "A legal term. Courts sometimes require people to meet and agree on a settlement.",
  },
  {
    title: "Counseling",
    body: "Tries to understand the underlying reasons for a person's behavior.",
  },
  {
    title: "Brāv",
    body: "Completely voluntary and community driven. A trained person helps each side reach a realistic compromise.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="A guided conversation, not a courtroom"
        lead="Brāv brings everyone in a conflict together online, with a trained person to guide the way."
      >
        <Link href={SCHEDULE_URL} className="btn btn-primary">Schedule a Session</Link>
      </PageHero>

      <Section tone="white">
        <div className="grid lg:grid-cols-2 gap-14">
          <SectionHeader
            eyebrow="For people in conflict"
            title="Three steps to an agreement"
            lead="If a Brāv One is available and everyone is present, you can start right away."
          />
          <StepList steps={steps} />
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <SectionHeader eyebrow="The session" title="What to expect" />
          <YouTubePlayer videoId="7KXM1TbuBqc" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {sessionMoments.map((moment) => (
            <Card key={moment.title} title={moment.title}>
              <p className="type-body">{moment.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <SectionHeader
            eyebrow="The Brāv One's role"
            title="A guide, not a judge"
            lead="Brāv Ones are trained in conflict management and sworn in to protect your privacy. You can ask for one aged 14–17, 18–21, or 21 and up."
          />
          <div>
            <AccentList items={bravOneDoes} />
            <Link href="/brav-ones" className="type-link mt-8">
              Become a Brāv One <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow="How Brāv is different" title="Not mediation. Not counseling." />
        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {comparisons.map((item) => (
            <Card key={item.title} title={item.title}>
              <p className="type-body">{item.body}</p>
            </Card>
          ))}
        </div>
        <p className="type-body mt-10 max-w-3xl">
          Brāv does not handle abuse, suicide or homicide. {CRISIS_HELP}
        </p>
      </Section>

      <CallToAction
        eyebrow="Start today"
        title="Ready to talk it out?"
        lead="Schedule a session and bring everyone to the same table."
      >
        <Link href={SCHEDULE_URL} className="btn btn-primary">Schedule a Session</Link>
      </CallToAction>
    </>
  );
}
