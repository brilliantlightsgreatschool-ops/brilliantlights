import { Seo } from "../components/Seo";
import { Container } from "../components/Container";
import { CtaBand } from "../components/CtaBand";
import { PageBanner } from "../components/PageBanner";
import { Photo } from "../components/Photo";
import { cardHeadingClass, eyebrowClass, sectionHeadingClass } from "../lib/ui";
import { Reveal } from "../components/Reveal";
import { toneAt } from "../lib/tones";
import { leaders } from "../data/content";

const principles = [
  {
    title: "Our mission",
    text: "To provide quality, child-centred education in a safe, loving, and stimulating environment where children learn, explore, build good character, and grow happily into confident and responsible individuals.",
    cardClass: "bg-brand-aqua",
  },
  {
    title: "Our vision",
    text: "To be a leading school where every child shines brightly, grows happily, and develops the knowledge, skills, and values needed for a successful future.",
    cardClass: "bg-brand-butter",
  },
];

const welcomeLetter = [
  "It gives me immense joy to welcome you to Brilliant Lights School.",
  "The establishment of Brilliant Lights School is rooted in a deep passion for children and a strong belief that every child deserves an opportunity to discover their abilities, develop their talents and become the very best version of themselves.",
  "As a parent and educationist, I appreciate that entrusting your child to our care is one of the most important decisions you make as a parent, and this we do not take lightly.",
  "Our philosophy \u2013 \u2018where kids grow happy\u2019 \u2013 reflects our commitment to creating an environment where children feel safe, loved, confident and excited about learning. We believe a happy child learns better, grows stronger and develops the confidence to face the world with courage.",
  "Our dedicated team works tirelessly for every child. We believe that education is a partnership between the school and home, and as such we look forward to working closely with our parents and guardians to nurture, guide and inspire the next generation of leaders, innovators and nation builders.",
  "To our existing parents, thank you for allowing us to be a part of your child\u2019s journey of growth and discovery.",
  "Together, let us raise bright minds and strong character who will illuminate the world.",
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Brilliant Lights Great School, Agege"
        description="Founded in June 2016 as a creche, Brilliant Lights Great School in Agege, Lagos is where kids grow happy. Read our story, mission, vision and welcome message."
        path="/about"
      />
      <PageBanner
        crumb="About"
        title="About Brilliant Lights Great School"
        intro="A caring school in Agege where kids grow happy."
      />

      <section className="pb-12 pt-14 md:pt-20">
        <Container className="flex flex-wrap items-center gap-12">
          <div className="flex min-w-[280px] flex-[1_1_440px] flex-col gap-4">
            <div className={eyebrowClass}>OUR STORY</div>
            <h2 className={sectionHeadingClass}>How Brilliant Lights began</h2>
            <p className="text-brand-muted">
              Brilliant Lights began in June 2016 as a creche in Agege, a safe
              and loving place for the youngest children to learn, play and grow
              happy.
            </p>
            <p className="text-brand-muted">
              Today, Brilliant Lights Great School welcomes children from 3
              months to 10 years, from the creche through nursery to primary.
              Our promise is the same as ever: where kids grow happy. Parents
              are always welcome to visit, Monday to Friday, 7am to 6pm.
            </p>
            <p className="text-brand-muted">
              Safety comes first. The school premises are monitored by CCTV
              cameras, so parents can trust that their children are safe.
            </p>
          </div>
          <div className="min-w-[280px] flex-[1_1_440px]">
            <Photo
              label="Brilliant Lights pupils at morning assembly in the school compound"
              src="/photos/campus.jpg"
              ratio="4/3"
              shape="soft"
            />
          </div>
        </Container>
      </section>

      <section className="pb-16 pt-8 md:pb-20">
        <Container className="flex flex-wrap gap-6">
          {principles.map((principle, principleIndex) => (
            <Reveal
              key={principle.title}
              lift
              delayMs={principleIndex * 120}
              className={`min-w-[260px] flex-[1_1_300px] rounded-[28px] p-8 ${principle.cardClass}`}
            >
              <h3 className={`${cardHeadingClass} mb-2.5`}>
                {principle.title}
              </h3>
              <p className="text-brand-muted">{principle.text}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="bg-brand-cream py-16 md:py-20">
        <Container className="flex flex-wrap items-start gap-12">
          <div className="w-[300px] max-w-full flex-[0_1_300px]">
            <Photo
              label="Photo of Mrs Titilola Olufade, the proprietress"
              src="/leaders/proprietress.jpg"
              ratio="1/1"
              shape="circle"
              tone="yellow"
            />
          </div>
          <div className="flex min-w-[280px] max-w-[720px] flex-[1_1_440px] flex-col gap-3.5">
            <div className={eyebrowClass}>
              A WELCOME ADDRESS FROM THE PROPRIETRESS
            </div>
            <h2 className="font-display text-[30px] font-extrabold leading-[1.15] md:text-[34px]">
              Welcome to our school family
            </h2>
            <p className="font-bold">
              Dear Parents, Guardians and Prospective Families,
            </p>
            {welcomeLetter.map((paragraph) => (
              <p key={paragraph} className="text-brand-muted">
                {paragraph}
              </p>
            ))}
            <div className="mt-1">
              <div className="text-brand-muted">Thank you,</div>
              <div className="font-extrabold">Mrs Titilola Olufade</div>
              <div className="font-semibold text-brand-teal">Proprietress</div>
              <div className="font-semibold text-brand-muted">
                Brilliant Lights School
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16 pt-14 md:pt-[88px]">
        <Container>
          <div className={eyebrowClass}>LEADERSHIP</div>
          <h2 className={`${sectionHeadingClass} mb-7 mt-2`}>
            The people who lead us
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {leaders.map((leader, index) => (
              <Reveal
                as="article"
                key={leader.name}
                lift
                delayMs={index * 100}
                className="flex min-w-[220px] flex-[0_1_340px] flex-col gap-2 rounded-[28px] border border-brand-line bg-white p-6 shadow-[0_6px_24px_rgba(16,42,80,0.08)]"
              >
                <Photo
                  label={`Photo of ${leader.name}`}
                  src={leader.photo}
                  ratio="1/1"
                  tone={toneAt(index)}
                />
                <h3 className="mt-2 font-display text-[22px] font-bold">
                  {leader.name}
                </h3>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Come and meet us in person"
        primary={{ label: "Book a school visit", to: "/contact" }}
        secondary={{ label: "How to apply", to: "/admissions" }}
      />
    </>
  );
}
