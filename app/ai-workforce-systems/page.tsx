import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { Container } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'AI Workforce Systems | OrangeRank',
  description:
    'One assistant you talk to. Specialized AI bots do the work behind the scenes. Nothing goes out without your OK.',
  alternates: { canonical: '/ai-workforce-systems' },
}

const promptSteps = [
  {
    title: 'You say:',
    body: '"Find 20 mid-size healthcare CFOs in the Midwest and draft a short intro email for each."',
  },
  {
    title: 'Behind the scenes:',
    body: 'Your bots research the companies, pull verified contacts, write tailored drafts in your voice, and drop them in your Drafts folder.',
  },
  {
    title: 'You do:',
    body: 'Review the drafts and hit Send on the ones you like. You stay in control of every message. Nothing goes out without your OK.',
  },
]

const bots = [
  { title: 'Finding', body: 'prospects' },
  { title: 'Researching', body: 'accounts' },
  { title: 'Drafting', body: 'outreach' },
  { title: 'Marketing', body: '& social' },
  { title: 'Ops', body: '& reporting' },
]

const work = [
  { title: 'Sales', body: 'Prospects & outreach' },
  { title: 'Marketing', body: 'Content & campaigns' },
  { title: 'Research', body: 'Market & competitors' },
  { title: 'Customer Service', body: 'Triage & answers' },
  { title: 'Recruiting', body: 'Sourcing & screening' },
  { title: 'Custom', body: 'Your own workflow' },
]

const stages = [
  {
    title: 'Discovery',
    body: 'We learn your business and find the repetitive work worth handing off.',
  },
  {
    title: 'Setup',
    body: 'We build your assistant and bots around your tools, voice, and approval rules.',
  },
  {
    title: 'Testing',
    body: 'We test everything with you before it touches real prospects or customers.',
  },
  {
    title: 'Ongoing support',
    body: "We keep it tuned and add more as you're ready.",
  },
]

const trust = [
  { lead: 'You approve', rest: 'before anything goes out.' },
  { lead: 'Your data stays separate', rest: 'with limited access.' },
  { lead: 'Quality checks built in,', rest: 'and tested before launch.' },
  { lead: 'Clear documentation', rest: 'of what it does and who signs off.' },
]

// Approved client wording. Do not edit, shorten, or add results he did not say.
const brettQuote =
  "Working with OrangeRank has been great for our company and our team. They're responsive, bring great ideas, and take complicated things and make them easy. Their advice has already helped us add client meetings and added to our pipeline. The team of bots they built for us handles work that would take me hours. Setting them up on my own felt way too complicated, but OrangeRank made the whole thing smooth. I was up and running before our meeting was even over and using it right away. It's kind of incredible that this was out there and I didn't know about it. I'm so glad I found OrangeRank...highly recommend."

const brettAttribution = 'Brett Kiley, Founder & CEO, EIP'

const discoveryBookingUrl =
  'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3mlLOcRhGEcE9dza0AlNpMdzBfRxmTcWaq2Kc3kiuaZ1BjmeJdFnzyswfnzAqGXZ9UxzQtLcKM'

function DiscoveryLink({ className = '' }: { className?: string }) {
  return (
    <a
      href={discoveryBookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-12 w-full items-center justify-center rounded-full bg-brand px-6 text-[15px] font-semibold text-black hover:bg-brand-light sm:w-auto ${className}`}
    >
      Book a discovery call
    </a>
  )
}

export default function AiWorkforceSystemsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section aria-labelledby="workforce-title" className="border-b border-white/[0.08] bg-black">
          <Container className="py-16 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">AI Workforce Systems</p>
            <h1 id="workforce-title" className="mt-4 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">
              One assistant you talk to. Specialized AI bots do the work behind the scenes.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#C8C8C8]">
              Tell your assistant what you need in plain English. Behind it, specialized bots handle the repeatable work: finding prospects, researching accounts, drafting outreach, marketing, and reporting. Nothing goes out without your OK.
            </p>
            <div className="mt-8">
              <DiscoveryLink />
            </div>
            <p className="mt-4 text-sm text-[#C8C8C8]">
              Or email <a className="font-semibold text-white underline decoration-brand/70 underline-offset-4" href="mailto:hello@getorangerank.com">hello@getorangerank.com</a>
            </p>
          </Container>
        </section>

        {/* Sample prompt from the approved one-pager. It shows cause and effect. It is not a published industry or region focus. */}
        <section aria-labelledby="prompt-title" className="border-b border-white/[0.08] py-16 sm:py-24">
          <Container>
            <h2 id="prompt-title" className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Give it a prompt. Here&apos;s what happens.
            </h2>
            <ol className="mt-8 grid gap-4 lg:grid-cols-3">
              {promptSteps.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-white/[0.08] bg-[#111111] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">0{index + 1}</p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8C8C8]">{step.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section aria-labelledby="surface-title" className="border-b border-white/[0.08] py-16 sm:py-24">
          <Container>
            <h2 id="surface-title" className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Simple on the surface. A whole team underneath.
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#C8C8C8] sm:text-lg">
              One place to ask, approve, and check on the work. Specialized bots working behind the scenes.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {bots.map((bot) => (
                <li key={bot.title} className="rounded-2xl border border-white/[0.08] bg-[#111111] p-5">
                  <h3 className="text-lg font-semibold text-white">{bot.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8C8C8]">{bot.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-3xl text-base leading-relaxed text-[#C8C8C8] sm:text-lg">
              Built around the tools you already use: Gmail or Outlook, Google Sheets, LinkedIn, and your CRM. You&apos;re up and running quickly.
            </p>
          </Container>
        </section>

        <section aria-labelledby="work-title" className="border-b border-white/[0.08] py-16 sm:py-24">
          <Container>
            <h2 id="work-title" className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What your assistant can take on
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {work.map((item) => (
                <li key={item.title} className="rounded-2xl border border-white/[0.08] bg-[#111111] p-5">
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8C8C8]">{item.body}</p>
                </li>
              ))}
            </ul>
            <figure className="mt-8 rounded-2xl border border-white/[0.08] bg-[#111111] p-5">
              <blockquote>
                <p className="text-base leading-relaxed text-[#C8C8C8] sm:text-lg">{brettQuote}</p>
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-brand">— {brettAttribution}</figcaption>
            </figure>
          </Container>
        </section>

        {/* TODO(chris): Do not publish timelines until Chris confirms them. */}
        <section aria-labelledby="stages-title" className="border-b border-white/[0.08] py-16 sm:py-24">
          <Container>
            <h2 id="stages-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">How we work with you</h2>
            <ol className="mt-8 grid gap-4 lg:grid-cols-4">
              {stages.map((stage, index) => (
                <li key={stage.title} className="rounded-2xl border border-white/[0.08] bg-[#111111] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">0{index + 1}</p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8C8C8]">{stage.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section aria-labelledby="trust-title" className="border-b border-white/[0.08] py-16 sm:py-24">
          <Container>
            <h2 id="trust-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Built to be trusted</h2>
            <ul className="mt-8 max-w-3xl space-y-3 text-sm leading-relaxed text-[#C8C8C8] sm:text-base">
              {trust.map((item) => (
                <li key={item.lead}>
                  <span className="font-semibold text-white">{item.lead}</span> {item.rest}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section aria-labelledby="pricing-title" className="py-16 sm:py-24">
          <Container>
            <div className="rounded-3xl border border-brand/40 bg-black p-6 sm:p-10">
              {/* TODO(chris): Pricing is not approved for publication. No dollar figures. Interim wording only. */}
              <h2 id="pricing-title" className="text-3xl font-bold tracking-tight text-white">See it work on your business.</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8C8C8]">
                Book a discovery conversation. We&apos;ll show you what you&apos;d ask for and what happens next.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8C8C8]">
                Scoped after discovery: one-time build plus monthly management.
              </p>
              <div className="mt-8">
                <DiscoveryLink />
              </div>
              <p className="mt-6 text-sm text-[#C8C8C8]">
                <span className="font-semibold text-white">Chris Demko · OrangeRank</span>
              </p>
              <p className="mt-1 text-sm text-[#C8C8C8]">
                <span className="font-semibold text-white">Connor McClanahan · OrangeRank</span>
              </p>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
