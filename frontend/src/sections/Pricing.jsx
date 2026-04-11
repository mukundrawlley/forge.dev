import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Button from '../components/Button'
import { AnimatePresence, motion } from 'framer-motion'
import { containerReveal, itemReveal, revealViewport } from '../utils/motionVariants'

const plans = [
  {
    name: 'Basic',
    timeline: '2 weeks',
    price: 'Launch-ready landing page',
    features: ['Hero + sections', 'Responsive build', 'Contact form'],
    details:
      'A focused launch package for startups that need a crisp web presence with zero unnecessary complexity.',
  },
  {
    name: 'Standard',
    timeline: '4 weeks',
    price: 'Most chosen for agency sites',
    features: ['Multi-section site', 'Motion polish', 'Backend integration'],
    details:
      'Balanced scope for brands that want richer storytelling, stronger interactions, and production-ready integration.',
  },
  {
    name: 'Premium',
    timeline: '6+ weeks',
    price: 'Custom product experience',
    features: ['Advanced UI system', 'Fullstack build', 'Post-launch support'],
    details:
      'A full product-grade engagement built around custom UI architecture, scalable backend flows, and iterative refinements.',
  },
]

const overlayContent = {
  Basic: {
    pricingType: 'discount',
    originalPrice: '₹10000',
    finalPrice: '₹8000',
    description:
      'Best for early-stage businesses that need a clean, credible website launched quickly with clear conversion paths.',
    detailedFeatures: [
      'Optimized for fast loading so visitors stay engaged and explore more',
      'Structured to communicate your offer clearly and reduce drop-off',
      'Built mobile-first to ensure a polished experience on all screen sizes',
      'Focused call-to-action flow to turn visitors into direct inquiries',
    ],
    deliverables: [
      'Up to 4 pages with modern section-based layout',
      'Contact form with direct email notification setup',
      'Content placement and visual hierarchy optimization',
      'Basic SEO essentials and deployment support',
    ],
    timeline: '7-10 business days',
    revisions: '2 revision rounds',
    support: '7 days of post-delivery support for minor fixes and guidance',
    ctaLine: 'Start building your professional web presence today.',
  },
  Standard: {
    pricingType: 'discount',
    originalPrice: '₹20000',
    finalPrice: '₹18000',
    description:
      'Best value for growing brands that want stronger positioning, deeper functionality, and a website designed to scale.',
    detailedFeatures: [
      'Conversion-focused page flow that guides users from interest to action',
      'Premium motion and interaction polish for a stronger brand impression',
      'Integration-ready architecture to streamline lead handling and follow-ups',
      'Performance and SEO tuning for better visibility and long-term growth',
    ],
    deliverables: [
      'Up to 8 pages with advanced custom sections',
      'Lead capture workflow with CRM or sheet integration',
      'Analytics setup and event tracking for decision-making',
      'On-page SEO setup, speed optimization, and production deployment',
    ],
    timeline: '2-3 weeks',
    revisions: '4 revision rounds',
    support: '14 days of priority post-delivery support',
    ctaLine: 'Choose the best-value plan to scale with confidence.',
    badge: 'Best Value',
  },
  Premium: {
    pricingType: 'custom',
    finalPrice: 'Custom Pricing',
    description:
      'Built for businesses with unique workflows, advanced product goals, or multi-step requirements that need tailored execution.',
    detailedFeatures: [
      'Solution architecture tailored to your exact business requirements',
      'Scalable fullstack foundation for long-term product growth',
      'Custom integrations and automation to reduce manual operations',
      'Strategic UX planning to support complex user journeys',
    ],
    deliverables: [
      'Custom page and module scope based on discovery',
      'Advanced integrations, dashboards, or API workflows as needed',
      'Production deployment strategy with handover documentation',
      'Optional phased roadmap for iterative product enhancement',
    ],
    timeline: 'Timeline based on scope and milestones',
    revisions: 'Milestone-based revisions during each phase',
    support: 'Flexible post-launch support and ongoing enhancement options',
    ctaLine: 'Book a discovery call to get a tailored execution plan.',
  },
}

export default function Pricing() {
  const [expandedPlan, setExpandedPlan] = useState(null)
  const expandedContent = expandedPlan ? overlayContent[expandedPlan.name] : null

  const openPlan = (plan) => {
    setExpandedPlan(plan)
  }

  const closePlan = () => setExpandedPlan(null)

  useEffect(() => {
    if (!expandedPlan) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [expandedPlan])

  const overlayModal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {expandedPlan ? (
              <>
                <motion.div
                  className="fixed inset-0 z-[10000] bg-black/75 backdrop-blur-xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  onClick={closePlan}
                />

                <motion.article
                  data-cursor-surface="light"
                  className="fixed left-1/2 top-1/2 z-[10010] max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[2rem] border border-white/35 bg-white/90 p-7 text-black shadow-[0_30px_90px_-38px_rgba(255,255,255,0.65)] backdrop-blur-2xl md:max-h-[calc(100vh-3rem)] md:p-9"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    opacity: { duration: 0.2, ease: 'easeOut' },
                    scale: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                  }}
                  onClick={(event) => event.stopPropagation()}
                  style={{ willChange: 'transform' }}
                >
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs uppercase tracking-[0.24em] text-black/55">{expandedPlan.name}</p>
                        {expandedPlan.name === 'Standard' ? (
                          <span className="rounded-full border border-black/20 bg-black/[0.04] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/70">
                            Best Value
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-3 font-title text-3xl text-black">{expandedContent?.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={closePlan}
                      className="rounded-full border border-black/20 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-black/70 transition duration-200 hover:border-black hover:text-black"
                    >
                      Close
                    </button>
                  </div>

                  <div className="mt-6 rounded-2xl border border-black/12 bg-black/[0.03] px-5 py-4">
                    {expandedContent?.pricingType === 'discount' ? (
                      <p className="text-base text-black/72">
                        <span className="line-through">{expandedContent.originalPrice}</span>
                        <span className="mx-2">-&gt;</span>
                        <span className="font-semibold text-black">{expandedContent.finalPrice}</span>
                      </p>
                    ) : (
                      <p className="text-base font-semibold text-black">{expandedContent?.finalPrice || 'Custom Pricing'}</p>
                    )}
                  </div>

                  <p className="mt-5 max-w-3xl text-sm leading-relaxed text-black/72">{expandedContent?.description}</p>

                  <section className="mt-6">
                    <p className="text-xs uppercase tracking-[0.2em] text-black/55">Detailed Features</p>
                    <ul className="mt-3 space-y-2.5 text-sm text-black/78">
                      {expandedContent?.detailedFeatures?.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black/70" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="mt-6">
                    <p className="text-xs uppercase tracking-[0.2em] text-black/55">Deliverables</p>
                    <ul className="mt-3 space-y-2.5 text-sm text-black/78">
                      {expandedContent?.deliverables?.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black/70" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <div className="mt-7 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl border border-black/10 bg-black/[0.03] px-4 py-3">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-black/55">Timeline</p>
                      <p className="mt-1.5 text-sm text-black/78">{expandedContent?.timeline}</p>
                    </div>
                    <div className="rounded-2xl border border-black/10 bg-black/[0.03] px-4 py-3">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-black/55">Revisions</p>
                      <p className="mt-1.5 text-sm text-black/78">{expandedContent?.revisions}</p>
                    </div>
                    <div className="rounded-2xl border border-black/10 bg-black/[0.03] px-4 py-3">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-black/55">Support</p>
                      <p className="mt-1.5 text-sm text-black/78">{expandedContent?.support}</p>
                    </div>
                  </div>

                  <p className="mt-6 text-sm font-medium text-black/82">{expandedContent?.ctaLine}</p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button href="#contact" variant="primary" onClick={closePlan}>
                      Start This Plan
                    </Button>
                  </div>
                </motion.article>
              </>
            ) : null}
          </AnimatePresence>,
          document.body,
        )
      : null

  return (
    <>
      <motion.section
      id="pricing"
      className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14"
      variants={containerReveal(0.2)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <motion.div variants={itemReveal} className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45 transition duration-300 hover:-translate-y-0.5 hover:text-white/60">Pricing</p>
        <h2 className="mt-3 font-title text-3xl text-white transition duration-300 hover:-translate-y-0.5 hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.1)] md:text-4xl">Clear packages for a streamlined start.</h2>
      </motion.div>

      <motion.div variants={containerReveal(0.18)} className="mt-8 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <motion.article
            key={plan.name}
            variants={itemReveal}
            className="group rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 text-white backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-white/95 hover:!bg-white/85 hover:!text-black hover:shadow-[0_0_0_1px_rgba(255,255,255,0.55),0_0_64px_-16px_rgba(255,255,255,0.88),0_18px_40px_-22px_rgba(255,255,255,0.42)]"
            style={{ willChange: 'transform' }}
          >
            <p className="text-xs uppercase tracking-[0.24em] text-white/45 transition duration-300 group-hover:text-black/55">{plan.name}</p>
            <h3 className="mt-4 font-title text-2xl text-white transition duration-300 group-hover:translate-x-0.5 group-hover:text-black">{plan.price}</h3>
            <p className="mt-2 text-sm text-white/58 transition duration-300 group-hover:text-black/70">{plan.timeline}</p>

            <ul className="mt-5 space-y-3 text-sm text-white/68 transition duration-300 group-hover:text-black/78">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/70 transition duration-300 group-hover:scale-125 group-hover:bg-black" />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              variant="secondary"
              onClick={() => openPlan(plan)}
              className="mt-6 w-full group-hover:!border-black group-hover:!bg-black group-hover:!text-white"
            >
              View Details
            </Button>
          </motion.article>
        ))}
      </motion.div>

      </motion.section>
      {overlayModal}
    </>
  )
}
