---
name: social-model-of-disability
description: Apply the social model of disability to write, review, or rewrite content, UI copy, documentation, policies, job descriptions, and design decisions so they name societal barriers and practical fixes, remove ableist or pity-based language, and honour how disabled people identify themselves. Use when asked about the social model of disability, disability inclusion, inclusive language review, or barrier-focused design. Do not use for general grammar or style copyediting unrelated to disability or inclusion, Easy Read conversions (use make-easy-to-read), or automated website audits (use locate-access-violations).
license: AGPL-3.0-or-later
metadata:
  author: designerzen
  version: "1.2"
---

# Social Model of Disability

This skill applies the **social model of disability** — articulated by Mike Oliver in 1983 and rooted in the 1970s work of the Union of the Physically Impaired Against Segregation (UPIAS) — which holds that **disability is created by societal barriers**, not by a person's impairment. Use it to write, review, and rewrite content so that language, design, and decisions remove barriers and centre disabled people's expertise.

For full background, history, criticisms, and the extended terminology guide, see [REFERENCE.md](./REFERENCE.md). For worked rewrites and behavioural checks, see [EXAMPLES.md](./EXAMPLES.md).

## Core Distinction

- **Impairment**: a physical, sensory, cognitive, intellectual, neurological, or psychological variation (e.g. cannot climb stairs, processes information differently).
- **Disability**: the exclusion, restriction, or disadvantage imposed by an inaccessible environment, attitudes, policies, or systems (e.g. a building with only stairs).

The social model contrasts with the **medical model**, which locates the "problem" inside the individual and seeks to cure or fix them. The social model locates the problem in society and seeks to remove barriers.

## When to Use This Skill

- Writing or editing content about disability, accessibility, health, or inclusion
- Reviewing copy, UI text, documentation, or marketing for ableist or pity-based language
- Designing products, services, classrooms, buildings, or policies
- Drafting job descriptions, HR policies, or accommodation procedures
- Advocating for disability rights or explaining the social model to others

## Guardrails and When Not to Rewrite

- **Do not invent accommodations or facts.** Never rewrite a barrier into a promise of access that does not exist (for example, do not claim a venue has step-free access when it only has stairs). Name the current barrier accurately, and present proposed fixes separately as actions to confirm before promising them to readers.
- **Do not swap a negative statement for a positive one.** Change the framing, not the facts. If the source says someone lost a job, do not write that they work in a supported programme. If a claim is a harmful generalisation (*"schizophrenics are dangerous"*), recommend removing it rather than replacing it with a new claim.
- **Check legal, medical, and safety claims.** Do not turn *"cannot drive"* into *"can drive safely"*. Say what depends on circumstances, and point to the official rules.
- **Preserve verbatim quotes, legal/clinical text, and self-identification.** Do not silently alter direct quotations, historical primary sources, statutory or diagnostic codes, or an individual's own self-description — including reclaimed identity language (such as *Deaf*, *autistic*, *crip*, or *Mad*). Flag context or ask before editing.
- **Distinguish ableist metaphors from literal technical terms.** Flag metaphors that equate disability with failure or ignorance (*"crazy idea"*, *"tone-deaf response"*, *"lame excuse"*, *"blind to the facts"*), but do not over-flag standard technical or literal terms (such as *"double-blind trial"* or a vehicle *"blind spot"*). The avoid list covers words used about people, so leave *"invalid input"*, *"normal distribution"*, *"burden of proof"*, and *"slow connection"* alone.
- **Do not claim lived-experience review.** Applying this skill improves framing and wording; it does not replace involving disabled people in decisions (*"Nothing About Us Without Us"*).

## Workflow

When asked to apply this skill to a piece of text or a decision:

1. **Read for framing.** Does the text locate the problem in the person (medical model) or in the environment/system (social model)?
2. **Scan for terms in the Avoid list** below and note each instance, checking whether any term appears inside a direct quote, clinical/legal code, or self-description.
3. **Rewrite** using specific, respectful alternatives, keeping the person's agency, factual accuracy, and the societal barrier visible.
4. **Check for ableist metaphors** that use disability as a stand-in for weakness or failure (*"blind to"*, *"tone-deaf"*, *"lame"*, *"crazy idea"*) and replace them with literal, concrete wording.
5. **Name the barrier and the proposed fix separately**, without promising unverified changes. (*"Wheelchair users cannot attend because they cannot use the stairs."* → *"The venue has stairs and no step-free entrance, so wheelchair users cannot access the event. Proposed fix: move the event to a venue with step-free access."*)
6. **Honour self-identification.** If a person or community uses identity-first language (*"Deaf person"*, *"autistic person"*, *"disabled person"*), use it. If they use person-first (*"person with epilepsy"*), use that. When unknown, follow the preference of the relevant community and avoid overriding how someone describes themselves.

## Avoid Terms List

Replace these terms with empowering, specific alternatives unless preserved in a direct quote, clinical/legal code, or personal self-identification. The extended list with rationale lives in [REFERENCE.md](./REFERENCE.md#avoid-terms-list).

- **Handicapped** → Disabled person / person with a disability
- **Wheelchair-bound / confined to a wheelchair** → Wheelchair user
- **Suffers from / afflicted with** → Has [condition] / lives with [condition]
- **Victim of** → Person who experienced [event]
- **Special needs** → Support needs / access needs
- **Invalid** → Person with a disability
- **Confined to [bed/home] / housebound** → Stays in bed / cannot leave home (and name the barrier, if the source gives it)
- **Normal / normal person** → Non-disabled person
- **Able-bodied** → Non-disabled person
- **Challenged / differently abled** → Disabled person
- **High-functioning / low-functioning** → Person with [condition] who uses [specific] support
- **Crippled / lame** → Person with a physical or mobility impairment
- **Retarded / imbecile / idiot / moron / feeble-minded / subnormal / backward / simple / slow** → Person with an intellectual, cognitive, or learning disability
- **Deaf and dumb / deaf-mute** → Deaf person / non-speaking Deaf person
- **Mongoloid** → Person with Down syndrome
- **Spastic** → Person with cerebral palsy
- **Crazy / insane / mad / lunatic / psycho** → Person with a mental health condition (note: respect *Mad* when self-claimed in Mad Pride / Mad Studies contexts)
- **Vegetable / vegetative (as label)** → Person with a severe brain injury / person in a persistent vegetative state (clinical contexts only)
- **Midget / dwarf (as derogatory label)** → Person of short stature / person with dwarfism (note: some people identify as *dwarf* or *Little Person*)
- **Hunchback** → Person with kyphosis
- **Quadriplegic / paraplegic (as noun)** → Person with tetraplegia / paraplegia
- **Defective** → Person with a congenital condition
- **Incapacitated** → Say what the person cannot do, and what support they need, if the source gives it
- **Burden** → Remove, or state the actual cost or support needed

## Rewriting Examples

Each rewrite keeps what the source says and adds nothing. Put questions and suggested fixes in a separate note.

| Original | Rewrite | Note for the author |
|---|---|---|
| "He is wheelchair-bound and can't take part in normal activities." | "He uses a wheelchair. The activities are not accessible to him." | Which activities, and what blocks him? Name the barrier. |
| "She suffers from autism and struggles in social situations." | "She is autistic and finds social situations difficult." | Keep the difficulty. Ask what makes these situations hard, such as noise or unclear plans. |
| "Victims of cerebral palsy are often institutionalised." | "People with cerebral palsy are often placed in institutions." | The claim stays, and now names something done to people. Ask for a source and a date. |
| "He's retarded and can't hold down a job." | "He has a learning disability and has not been able to stay in a job." | Do not say he now has work or support. Ask what the employers did or did not provide. |
| "The disabled are a burden on society." | Recommend removing it. | If the point is cost, state the amount, what it pays for, and the source. |
| "Epileptics can't drive." | "Some people with epilepsy are not allowed to drive. The rules depend on the country and on their seizures." | This is a safety and legal claim. Link to the official licensing rules. |
| "Schizophrenics are dangerous." | Recommend removing it. | This is a harmful generalisation. Do not replace it with a new claim unless the author has a source. |
| "The website is broken for blind users." | "The website does not work with screen readers." | Once confirmed, name the cause, such as missing alt text or unlabelled buttons. |

More worked examples and behavioural checks are in [EXAMPLES.md](./EXAMPLES.md).

## Dos and Don'ts

### Dos

- **Do ask people how they identify** and honour their preferred language.
- **Do describe environments and systems**, not the people inside them.
- **Do focus on barriers and realistic solutions** — accessible design, reasonable adjustments, training — clearly distinguishing existing access from proposed changes.
- **Do use clear, specific language** (*"wheelchair user"*, *"screen-reader user"*, *"Deaf person"*).
- **Do centre disabled voices** in policy, design, research, and culture.
- **Do use descriptive cues** (e.g. clock positions, plain language, captions, alt text).

### Don'ts

- **Don't use euphemisms** like *"differently abled"* or *"special"* to avoid the word *disability*.
- **Don't say** people are *"bound"*, *"confined"*, *"trapped"*, or *"stuck"* because of an assistive device — devices enable freedom.
- **Don't assume inability** based on a diagnosis, label, or appearance.
- **Don't use disability as a metaphor** for weakness, ignorance, or failure (*"blind to the facts"*, *"tone-deaf"*, *"lame excuse"*, *"crazy idea"*).
- **Don't use pity-based language** (*"suffers from"*, *"victim of"*, *"brave despite"*).
- **Don't promise unverified adjustments** as if they are already in place.
- **Don't speak for disabled people** — amplify their expertise instead.

## Applications in Practice

- **Design and Architecture**: Universal design — ramps, lifts, step-free routes, wide doorways, tactile paving, sensory-friendly spaces. Remember the *curb-cut effect*: access features benefit everyone.
- **Digital and Technology**: WCAG-compliant interfaces, semantic HTML, captions, transcripts, alt text, keyboard navigation, reduced-motion options.
- **Education**: Inclusive classrooms, Universal Design for Learning (UDL), reasonable adjustments, accessible materials.
- **Law and Policy**: Reasonable adjustments under the UK Equality Act 2010 and the US Americans with Disabilities Act (ADA); the UN Convention on the Rights of Persons with Disabilities (CRPD).
- **Employment**: Flexible working, accessible recruitment, workplace adjustments, neuroinclusive practices.
- **Sport and Recreation**: Paralympic and adaptive sport, inclusive community programmes.
- **Culture and Media**: Disabled creators, authentic representation, challenging stereotypes and inspiration tropes.

## Best Practices

- **"Nothing About Us Without Us"** — involve disabled people in every decision that affects them.
- Focus on **barriers, not impairments**.
- Use **strength-based, specific language**.
- Treat accessibility as a **default**, not an add-on.
- Educate others on the social model to reduce stigma.

## Related Documents

- [REFERENCE.md](./REFERENCE.md) — extended reference, history, principles, criticisms, reclaimed-language guidance, and full term list.
- [EXAMPLES.md](./EXAMPLES.md) — worked rewrite examples and behavioural checks.
