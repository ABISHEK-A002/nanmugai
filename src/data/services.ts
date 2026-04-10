import type { ServiceData } from "@/components/ServiceCard";

export const services: ServiceData[] = [
  {
    title: "Early Pregnancy",
    description: "Navigate the first trimester with confidence. Learn about prenatal nutrition, body changes, and emotional wellness.",
    icon: "🌱",
    category: "Pregnancy",
    details: {
      whoFor: "Newly expecting parents in their first trimester",
      whatYouLearn: ["Understanding early pregnancy changes", "Nutrition and supplement guidance", "Managing morning sickness", "Emotional wellness strategies"],
      benefits: ["Feel calm and informed from the start", "Build healthy habits early", "Reduce anxiety about the unknown"],
      format: "1:1 private session or group workshop (90 min)",
    },
  },
  {
    title: "Labor Pain Management",
    description: "Discover natural and medical pain relief options to help you feel prepared and empowered during labor.",
    icon: "💪",
    category: "Birth Preparation",
    details: {
      whoFor: "Expecting parents preparing for labor and delivery",
      whatYouLearn: ["Breathing and relaxation techniques", "Positions for comfort during labor", "Understanding epidural and pain relief options", "Partner support techniques"],
      benefits: ["Approach labor with confidence", "Know your options inside and out", "Effective partner involvement"],
      format: "1:1 or couples workshop (2 hours)",
    },
  },
  {
    title: "Postpartum Recovery & Newborn Care",
    description: "Prepare for the fourth trimester with guidance on recovery, breastfeeding, and newborn care essentials.",
    icon: "🤱",
    category: "Postpartum",
    details: {
      whoFor: "Expecting and new parents in the postpartum period",
      whatYouLearn: ["Physical recovery after birth", "Breastfeeding basics and troubleshooting", "Newborn care essentials", "Emotional health and postpartum support"],
      benefits: ["Smooth transition into parenthood", "Confidence in caring for your newborn", "Prioritize your recovery"],
      format: "1:1 coaching or group class (90 min)",
    },
  },
  {
    title: "C-Section Prep & Recovery",
    description: "Everything you need to know about cesarean birth — preparation, what to expect, and healing after.",
    icon: "🏥",
    category: "Birth Preparation",
    details: {
      whoFor: "Parents planning or expecting a cesarean birth",
      whatYouLearn: ["What to expect before, during, and after", "Preparing your birth preferences", "Recovery timeline and self-care", "Bonding after cesarean birth"],
      benefits: ["Feel in control of your birth experience", "Faster, informed recovery", "Emotional preparedness"],
      format: "1:1 private session (90 min)",
    },
  },
  {
    title: "Path to Successful VBAC",
    description: "Evidence-based guidance for vaginal birth after cesarean. Understand your options and build a supportive plan.",
    icon: "🌟",
    category: "Birth Preparation",
    details: {
      whoFor: "Parents considering VBAC after a previous cesarean",
      whatYouLearn: ["VBAC eligibility and success factors", "Building a supportive care team", "Creating a flexible birth plan", "Mental and physical preparation"],
      benefits: ["Make informed decisions about your birth", "Increased confidence in VBAC journey", "Personalized planning support"],
      format: "1:1 private coaching (2 hours)",
    },
  },
  {
    title: "Peaceful Nights: Baby Sleep",
    description: "Understand infant sleep patterns and create gentle routines for better rest — for baby and you.",
    icon: "🌙",
    category: "Parenting",
    details: {
      whoFor: "Parents of newborns and infants struggling with sleep",
      whatYouLearn: ["Understanding infant sleep cycles", "Creating a calming bedtime routine", "Safe sleep practices", "Gentle sleep training approaches"],
      benefits: ["More restful nights for the whole family", "Confidence in sleep decisions", "Reduced parental exhaustion"],
      format: "1:1 consultation or workshop (60 min)",
    },
  },
  {
    title: "Starting Solids Made Simple",
    description: "A step-by-step guide to introducing solid foods safely and joyfully to your baby.",
    icon: "🥑",
    category: "Parenting",
    details: {
      whoFor: "Parents of babies 4-8 months ready for solid foods",
      whatYouLearn: ["Signs of readiness for solids", "First foods and meal planning", "Allergy awareness and safety", "Baby-led weaning vs. traditional approaches"],
      benefits: ["Stress-free mealtime introduction", "Nutritional confidence", "Fun and safe feeding journey"],
      format: "Group workshop or 1:1 session (60 min)",
    },
  },
];
