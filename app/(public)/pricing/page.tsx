import type { Metadata } from "next";
import Link from "next/link";
import CallToAction from "@/components/sections/CallToAction";
import PageHero from "@/components/sections/PageHero";
import AccentList from "@/components/ui/AccentList";
import Card from "@/components/ui/Card";
import FaqAccordion from "@/components/ui/FaqAccordion";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { pickFaqs } from "@/lib/content/faq";
import { planFeatures, plans } from "@/lib/content/plans";

export const metadata: Metadata = {
  title: "Pricing | Brāv",
  description: "Compare Personal, Group and Nonprofit plans for online conflict management with Brāv.",
};

const faqs = pickFaqs([
  "Are there Brāv packages for groups?",
  "Does Brāv help bring all parties to a session?",
  "How long does it take to schedule a Brāv session?",
  "My conflict wasn't settled. What happens now?",
]);

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple plans for people and groups"
        lead="Every plan includes the same features. Pay annually to save, or go month to month."
      />

      <Section tone="sand">
        <SectionHeader eyebrow="Plans" title="Choose your plan" />
        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {plans.map((plan) => (
            <Card key={plan.name} label={plan.audience} title={plan.name}>
              <p className="type-heading">{plan.price}</p>
              <p className="type-body">per user, per month, billed annually</p>
              <p className="type-body">or {plan.monthlyPrice} month to month</p>
              <p className="type-body my-6">{plan.description}</p>
              <div className="flex flex-col gap-3 mt-auto">
                {plan.actions.map((action, i) => (
                  <Link
                    key={action.label}
                    href={action.href}
                    className={`btn ${i === plan.actions.length - 1 ? "btn-primary" : "btn-outline"}`}
                  >
                    {action.label}
                  </Link>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <SectionHeader
            eyebrow="Included"
            title="What every plan includes"
            lead="No feature is held back for a higher price."
          />
          <AccentList items={planFeatures} />
        </div>
      </Section>

      <Section tone="sand" width="narrow">
        <SectionHeader eyebrow="Pricing questions" title="Good to know" />
        <div className="mt-10 mb-8">
          <FaqAccordion items={faqs} />
        </div>
        <Link href="/faq" className="type-link">See all questions <span aria-hidden>→</span></Link>
      </Section>

      <CallToAction
        eyebrow="Need a hand?"
        title="Not sure which plan fits?"
        lead="Tell us about your situation and we'll help you choose."
      >
        <Link href="/contact" className="btn btn-primary">Contact Us</Link>
      </CallToAction>
    </>
  );
}
