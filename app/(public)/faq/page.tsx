import type { Metadata } from "next";
import FaqAccordion from "./FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ | Brāv",
};

const categories = [
  {
    id: "why-brav",
    heading: "Why Brāv",
    items: [
      {
        q: "Why be Brāv?",
        a: "Why would you not be? Brāv users represent the top percent of people in this world who dare to shut down a huge source of the world's ills. We at Brāv can't help but notice that unnecessary conflicts, violence, even murders and suicides are huge problems around the world. We also took notice that everyone was talking about it but no one found any real way to help reduce them. That's where Brāv comes in — and that's you! You are Brāv for simply coming on our site to explore, consider, scheduling to manage issues, voting on solutions for public conflicts and/or training to become a Brāv One!",
      },
      {
        q: "Why use Brāv if we have already spoken beforehand and were unable to compromise?",
        a: "A Brāv One can bring a new perspective to a conflict. Through the Brāv One's own knowledge of the subject matter, he or she can assist parties in exploring alternatives that they might not have previously considered.",
      },
      {
        q: "How does Brāv differ from mediation?",
        a: "Mediation is a term of art in the legal field, where sometimes the Court legally mandates parties to meet and devise a settlement that all parties can live with. Brāv, although the intent is often similar, is completely voluntary and community driven.",
      },
      {
        q: "How does Brāv differ from counseling?",
        a: "While counseling attempts to understand the underlying reasons for an individual's behavior, Brāv helps each disagreeing party reach a realistic compromise. We hope to include a counseling feature in the near future.",
      },
      {
        q: "Which types of disagreements are suitable for Brāv?",
        a: "Virtually any disagreement is suitable for Brāv.",
      },
      {
        q: "Are there Brāv packages for groups?",
        a: "Brāv has packages for those who wish to bring Brāv into their school, work place, community, sports teams, religious groups, family or wherever else. What's best about encouraging your group to buy a package is the higher likelihood that an agreement will be reached as they are more enforceable with more accountability.",
      },
      {
        q: "I have questions about abuse; can Brāv help?",
        a: "At this time, Brāv does not handle any issues of abuse — physical, mental, emotional, etc — or suicide or homicide. We encourage you to seek help through the National Suicide Hotline at 1-800-273-8255.",
      },
      {
        q: "Does Brāv have conferences?",
        a: "Brāv is in the process of putting together conferences. Contact us if you are interested.",
      },
      {
        q: "What are some advantages of Brāv?",
        a: "1. Learn better conflict management skills through training, even if you choose not to become a Brāv One.\n2. The Brāv One, as a neutral third party, can view the dispute without bias.\n3. Settlements can be reached much more quickly than going to authorities.\n4. Parties generally save money through reduced legal costs.\n5. Brāv Ones can be chosen for their specific knowledge and experience.\n6. Parties greatly enhance the likelihood of continuing their relationship.\n7. Creative solutions can become part of the agreement.\n8. Information disclosed at a Brāv session may not be divulged as evidence in other proceedings.\n9. Brāv supports those accused of instigating conflicts to train as a Brāv One to learn conflict management skills.",
      },
    ],
  },
  {
    id: "brav-ones",
    heading: "Brāv Ones",
    items: [
      {
        q: "Why become a Brāv One?",
        a: "There are endless incentives, including acquiring or honing skill-sets for daily life, a great asset for school, work and volunteer applications and resumes, learning conflict management skills necessary in every day life, and access to upcoming Brāv conferences.",
      },
      {
        q: "How old must you be to become a Brāv One?",
        a: "Anyone of any age can train to gain insight and learn better conflict management skills. A Brāv One must be at least 14 years old to get certified and help settle conflicts. Generally, 14–21 year olds can settle conflicts for parties up to 21 years of age, and 21 and up can settle conflicts for adults.",
      },
      {
        q: "How long does training take to become a Brāv One?",
        a: "It's up to you — depending on how quickly you successfully reach each level, ability to complete the simulated compromises, and go through the swearing-in process, which consists of a signed consent to keep the mission of Brāv in focus, that you have independently completed training, and that you will keep the privacy of parties as the utmost concern.",
      },
      {
        q: "What if I don't want to be a Brāv One?",
        a: "That's okay! Many users find it beneficial to still go through training to learn conflict management skills. Or if you find that yours are up to par, Brāv also offers chances to learn from the conflicts of other users by watching their video uploads or responding to their questions on personal situations.",
      },
    ],
  },
  {
    id: "conflict-management",
    heading: "Conflict Management",
    items: [
      {
        q: "How long does it take to schedule a Brāv session?",
        a: "Brāv is completely self-sustained; so long as there is an available Brāv One ready to hold a session and all necessary parties are present, you can have one right then and there!",
      },
      {
        q: "Can parties choose the Brāv One for their private session?",
        a: "No party can know, have met, or have any affiliation with the Brāv One helping work out their issue. That ensures the compromisor will remain unbiased. Parties can, however, request the age range of compromisors they wish for: 14–17, 18–21, or 21 and up.",
      },
      {
        q: "How private is a Brāv session?",
        a: "Brāv takes privacy very seriously. Brāv Ones are trained and selected to enter the database upon a swearing-in on this privacy. Any Brāv One that violates this policy is immediately removed from the database.",
      },
      {
        q: "Where can a Brāv session take place?",
        a: "The great part about Brāv is that you may attend a session from the convenience of your own home — or whatever setting is most comfortable for you.",
      },
      {
        q: "What is the dress code for a session?",
        a: "Parties can wear anything so long as it is acceptable and not offensive to the other parties and the Brāv One. The Brāv One, however, must wear a Brāv shirt to ensure distinction as the compromisor.",
      },
      {
        q: "Does Brāv help bring all parties to a session?",
        a: "Ensuring that all parties attend is the sole responsibility of the party who scheduled the session. Brāv can facilitate this process at an additional cost. Contact Brāv — we can help bring incentives to encourage unwilling parties to attend.",
      },
      {
        q: "I'm worried about seeing something I don't want to during a session.",
        a: "We are too. That's why we have a Panic Button to address this. It's an unfortunate necessity.",
      },
      {
        q: "I have a conflict I'd like resolved online by the Brāv public; what can I do?",
        a: "So long as you provide written consent from all parties involved and leave out revealing personal information, you can type or upload a short video (no more than 2 minutes), add realistic options for the Brāv public to vote on, and the Brāv public will have a week to vote and respond. Note: Brāv and the Brāv public cannot advise on legal, medical, tax or investment issues.",
      },
      {
        q: "My conflict wasn't settled. What happens now?",
        a: "As with any issue, there are no guarantees, but our Brāv Ones are interested in helping all parties reach an agreement.",
      },
      {
        q: "Even though we already signed an agreement, I don't feel like every issue was resolved.",
        a: "No problem — Brāv encourages bringing every party to a new session to resolve all remaining issues. Meeting with a new Brāv One might help with a fresh perspective that was not yet discussed.",
      },
      {
        q: "A party violated a term of the agreement we reached. What now?",
        a: "Contact Brāv to work out the best way to go forth. Options include bringing authorities to look over the agreement and issue consequences, having another Brāv session, or revoking the existing agreement and denying future Brāv functions.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brav-navy py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block text-brav-teal text-xs font-bold tracking-widest uppercase mb-4">Support</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-wide mb-4 leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-brav-on-dark text-lg max-w-xl leading-relaxed">
            Find answers to common questions about Brāv, becoming a Brāv One, and managing conflicts on our platform.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-brav-sand py-16 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-10">
          {categories.map((cat) => (
            <FaqAccordion key={cat.id} heading={cat.heading} items={cat.items} />
          ))}
        </div>
      </section>
    </>
  );
}
