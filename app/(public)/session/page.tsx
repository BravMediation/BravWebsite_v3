import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/sections/CallToAction";
import PageHero from "@/components/sections/PageHero";
import AccentList from "@/components/ui/AccentList";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import YouTubePlayer from "@/components/ui/YouTubePlayer";
import { plans } from "@/lib/content/plans";

export const metadata: Metadata = {
  title: "Schedule a Session | Brāv",
  description:
    "Match with a Brāv One and get guided to successful conflict management. Choose a session type that fits your needs.",
};

const expectations = [
  "Start as soon as a Brāv One is available and everyone is present",
  "Join by video from wherever you're comfortable",
  "Bring everyone involved. The person who schedules is responsible for making sure they attend",
  "Need help getting someone to join? We can assist at an additional cost",
];

export default function SessionPage() {
  return (
    <>
      <PageHero
        eyebrow="Schedule a session"
        title={<>Match with a <span className="text-brav-teal">Brāv One</span></>}
        lead="Get guided to successful conflict management, face to face and online, with a trained and neutral third party."
        image={
          <Image
            src="/img/glasses.png"
            alt=""
            width={320}
            height={260}
            className="hidden md:block object-contain shrink-0"
            priority
          />
        }
      >
        <Link href="/pricing" className="btn btn-primary">Choose a Plan</Link>
        <Link href="/how-it-works" className="btn btn-outline">How It Works</Link>
      </PageHero>

      <Section tone="white">
        <SectionHeader eyebrow="Before you start" title="What to expect" />
        <div className="grid lg:grid-cols-2 gap-14 items-center mt-14">
          <AccentList items={expectations} />
          <YouTubePlayer videoId="7KXM1TbuBqc" />
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeader eyebrow="Plans" title="Choose a plan" />
        <div className="grid md:grid-cols-3 gap-5 mt-14 mb-10">
          {plans.map((plan) => (
            <Card key={plan.name} label={plan.audience} title={plan.name}>
              <p className="type-body mb-4">{plan.description}</p>
              <p className="type-label mt-auto">From {plan.price} a month per user</p>
            </Card>
          ))}
        </div>
        <Link href="/pricing" className="btn btn-primary">See Pricing</Link>
      </Section>

      <CallToAction
        eyebrow="Need a hand?"
        title="Not sure where to start?"
        lead="Tell us about your situation and we'll help you choose."
      >
        <Link href="/contact" className="btn btn-primary">Contact Us</Link>
      </CallToAction>
    </>
  );
}
