const mediaBase = process.env.NEXT_PUBLIC_MEDIA_URL ?? "";

function image(path: string) {
  return `${mediaBase}${path}`;
}

export const IMAGES = {
  hero: {
    background: image("/images/ultra-wide-dental-whiteboard.webp"),
    width: 1600,
    height: 400,
  },
  categoryShift: {
    diagram: image("/images/category-evolution.webp"),
    width: 1600,
    height: 900,
  },
  beforeAfter: {
    before: image("/images/before-auradent.webp"),
    after: image("/images/afetr-auradent.webp"),
    width: 1000,
    height: 1000,
  },
  triggerWorkflows: {
    background: image("/images/dentist-planning.webp"),
    width: 1000,
    height: 1000,
  },
  pilot: {
    background: image("/images/two-dentists-in-front-of-whiteboard-ultra-wide.webp"),
    width: 1600,
    height: 539,
  },
  pilotDetail: {
    background: image("/images/older-dentist-confering-with-younger-dentists.webp"),
    width: 1600,
    height: 350,
  },
  finalCta: {
    background: image("/images/group-of-dentists-ultra-wide.webp"),
    width: 1600,
    height: 422,
  },
  solution: {
    context: image("/images/dentist-monitor.webp"),
    width: 1500,
    height: 1200,
  },
  howItWorks: {
    review: image("/images/looging-at-wall.webp"),
    reviewWidth: 1200,
    reviewHeight: 1200,
    assistant: image("/images/dental-assistant-looking-at-tablet.webp"),
    assistantWidth: 935,
    assistantHeight: 1000,
  },
  about: {
    hero: image("/images/dental-clinic-outside-view.webp"),
    heroWidth: 900,
    heroHeight: 900,
    collaboration: image("/images/dentist-and-patient.webp"),
    collaborationWidth: 1000,
    collaborationHeight: 1000,
  },
} as const;
