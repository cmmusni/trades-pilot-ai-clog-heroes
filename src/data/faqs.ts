/**
 * FAQ Data for AEO/Voice Search Optimization
 * Structured Q&A content targeting "People Also Ask" and featured snippets
 * Each FAQ set is designed for specific intent clusters
 */

export interface FAQ {
  question: string;
  answer: string;
  /** Keywords this FAQ targets */
  keywords?: string[];
  /** Voice search intent */
  voiceIntent?: 'informational' | 'transactional' | 'navigational';
}

/**
 * General Plumbing FAQs - Homepage & Service Landing
 * Targets broad informational queries
 */
export const generalFAQs: FAQ[] = [
  {
    question: 'How much does a plumber cost in Fredericksburg, VA?',
    answer:
      'Plumbing service costs in Fredericksburg typically range from $125 to $600 depending on the service. Drain cleaning starts at $125, while more complex services like hydro jetting range from $350-$600. We provide free estimates and upfront pricing before any work begins.',
    keywords: ['plumber cost', 'Fredericksburg plumber price', 'plumbing rates VA'],
    voiceIntent: 'informational',
  },
  {
    question: 'Do you offer 24/7 emergency plumbing services?',
    answer:
      'Yes, Clog Heroes offers 24/7 emergency plumbing services in Fredericksburg and surrounding areas. Our emergency line is staffed around the clock, and we can typically respond within 1-2 hours for urgent issues like burst pipes, sewage backups, or major leaks.',
    keywords: ['emergency plumber', '24/7 plumber', 'after hours plumber'],
    voiceIntent: 'transactional',
  },
  {
    question: 'What areas do you serve near Fredericksburg?',
    answer:
      'We serve Fredericksburg and the surrounding region including Spotsylvania, Stafford, Prince William County, Louisa County, King George, Caroline County, Southern Fauquier, Culpeper County, and Orange County in Virginia.',
    keywords: ['plumber near me', 'service area', 'Fredericksburg area plumber'],
    voiceIntent: 'navigational',
  },
  {
    question: 'Are your plumbers licensed and insured?',
    answer:
      'Yes, all Clog Heroes technicians are fully licensed, bonded, and insured in the state of Virginia. [License # — pending verification.] We carry comprehensive liability insurance for your protection and peace of mind.',
    keywords: ['licensed plumber', 'insured plumber'],
    voiceIntent: 'informational',
  },
  {
    question: 'How do I know if I need a plumber or can fix it myself?',
    answer:
      "Simple clogs in sinks can often be cleared with a plunger or drain snake. However, you should call a professional plumber if you have: recurring clogs, multiple drains backing up simultaneously, sewage odors, visible water damage, no hot water, or any issue involving your main sewer line. These situations require professional equipment and expertise.",
    keywords: ['DIY plumbing', 'when to call plumber', 'plumbing emergency signs'],
    voiceIntent: 'informational',
  },
];

/**
 * Drain Cleaning FAQs
 * Targets service-specific queries and featured snippets
 */
export const drainCleaningFAQs: FAQ[] = [
  {
    question: 'How much does drain cleaning cost?',
    answer:
      'Professional drain cleaning in Fredericksburg typically costs between $125 and $275. Simple clogs in accessible drains are on the lower end, while complex blockages or main line issues cost more. We provide exact pricing after a free inspection.',
    keywords: ['drain cleaning cost', 'unclog drain price', 'drain service cost'],
    voiceIntent: 'informational',
  },
  {
    question: 'What causes drains to clog?',
    answer:
      'Common causes of clogged drains include: hair and soap buildup in bathroom drains, grease and food particles in kitchen drains, foreign objects, tree root intrusion in main lines, and mineral buildup in older pipes. Regular maintenance can prevent most clogs.',
    keywords: ['clogged drain causes', 'why drain clogged', 'drain blockage'],
    voiceIntent: 'informational',
  },
  {
    question: 'How often should drains be professionally cleaned?',
    answer:
      'We recommend professional drain cleaning every 12-18 months for residential properties. Homes with older plumbing, large families, or frequent kitchen use may benefit from more frequent service. Regular cleaning prevents emergency backups and extends pipe life.',
    keywords: ['drain cleaning frequency', 'drain maintenance', 'preventive drain cleaning'],
    voiceIntent: 'informational',
  },
  {
    question: 'Is drain cleaner bad for pipes?',
    answer:
      'Yes, chemical drain cleaners can damage pipes over time. They contain harsh caustic chemicals that can corrode metal pipes and weaken PVC joints. Professional mechanical cleaning or hydro jetting is safer and more effective for recurring clogs.',
    keywords: ['drain cleaner safe', 'chemical drain cleaner', 'drain cleaner damage'],
    voiceIntent: 'informational',
  },
  {
    question: 'Why is my drain still slow after using drain cleaner?',
    answer:
      "Chemical drain cleaners often only partially clear blockages, leaving residue that quickly rebuilds. The clog may also be deeper in your plumbing system than the cleaner can reach. A professional plumber can use a camera to locate the exact blockage and clear it completely.",
    keywords: ['slow drain', 'drain still clogged', 'drain cleaner not working'],
    voiceIntent: 'informational',
  },
];

/**
 * Hydro Jetting FAQs
 */
export const hydroJettingFAQs: FAQ[] = [
  {
    question: 'What is hydro jetting and how does it work?',
    answer:
      'Hydro jetting uses high-pressure water (typically 3,000-8,000 PSI) to blast away blockages, grease, scale, and tree roots from pipes. A specialized nozzle is inserted into the drain and propelled through the line, scouring pipe walls clean. It\'s the most thorough drain cleaning method available.',
    keywords: ['hydro jetting', 'water jetting drains', 'high pressure drain cleaning'],
    voiceIntent: 'informational',
  },
  {
    question: 'How much does hydro jetting cost?',
    answer:
      'Hydro jetting services in Fredericksburg range from $350 to $600 depending on the pipe size, blockage severity, and access difficulty. While more expensive than snaking, hydro jetting provides a more complete clean and longer-lasting results.',
    keywords: ['hydro jetting cost', 'hydro jetting price', 'water jetting cost'],
    voiceIntent: 'informational',
  },
  {
    question: 'Is hydro jetting safe for old pipes?',
    answer:
      'Hydro jetting is safe for most pipes, but a camera inspection should be performed first to assess pipe condition. Severely corroded, damaged, or fragile pipes may not be suitable candidates. Our technicians always inspect before recommending hydro jetting.',
    keywords: ['hydro jetting safe', 'hydro jetting old pipes', 'pipe damage hydro jetting'],
    voiceIntent: 'informational',
  },
];

/**
 * Water Heater FAQs
 */
export const waterHeaterFAQs: FAQ[] = [
  {
    question: 'Why is my water heater not producing hot water?',
    answer:
      'Common causes include: a tripped circuit breaker or blown fuse (electric heaters), a pilot light that has gone out (gas heaters), a faulty thermostat, sediment buildup in the tank, or a failing heating element. A professional can diagnose the exact issue quickly.',
    keywords: ['no hot water', 'water heater not working', 'cold water heater'],
    voiceIntent: 'informational',
  },
  {
    question: 'How long do water heaters last?',
    answer:
      'Traditional tank water heaters typically last 8-12 years, while tankless models can last 15-20 years with proper maintenance. Signs your water heater needs replacement include: rusty water, rumbling noises, leaks around the base, and inconsistent water temperature.',
    keywords: ['water heater lifespan', 'water heater replacement', 'how long water heater'],
    voiceIntent: 'informational',
  },
  {
    question: 'Should I repair or replace my water heater?',
    answer:
      "Consider replacement if your water heater is over 10 years old, requires frequent repairs, shows signs of corrosion, or your energy bills have increased significantly. Minor issues like thermostat problems or element replacement are usually worth repairing on newer units.",
    keywords: ['repair water heater', 'replace water heater', 'water heater decision'],
    voiceIntent: 'informational',
  },
];

/**
 * Emergency Plumbing FAQs
 */
export const emergencyFAQs: FAQ[] = [
  {
    question: 'What should I do in a plumbing emergency?',
    answer:
      "First, locate and turn off your main water shut-off valve to prevent further damage. Then, turn off your water heater to prevent damage to the unit. If safe, clean up standing water to prevent mold growth. Finally, call an emergency plumber immediately. Don't attempt DIY repairs on major issues.",
    keywords: ['plumbing emergency', 'burst pipe what to do', 'emergency plumber steps'],
    voiceIntent: 'informational',
  },
  {
    question: 'Where is my main water shut-off valve?',
    answer:
      "Your main water shut-off valve is typically located where the water line enters your home. Common locations include: near the water meter, in the basement or crawl space near the front foundation wall, in a utility closet, or near the water heater. It's important to know this location before an emergency occurs.",
    keywords: ['water shut off valve location', 'main water valve', 'turn off water'],
    voiceIntent: 'informational',
  },
  {
    question: 'Is a running toilet an emergency?',
    answer:
      "While not an immediate emergency, a running toilet can waste 200+ gallons of water per day, significantly increasing your water bill. It should be repaired promptly. Turn off the toilet's water supply valve (behind the toilet) until repairs can be made.",
    keywords: ['running toilet', 'toilet emergency', 'toilet wont stop running'],
    voiceIntent: 'informational',
  },
];

/**
 * Get FAQs by category
 */
export function getFAQsByCategory(
  category: 'general' | 'drain-cleaning' | 'hydro-jetting' | 'water-heater' | 'emergency'
): FAQ[] {
  const categoryMap: Record<string, FAQ[]> = {
    general: generalFAQs,
    'drain-cleaning': drainCleaningFAQs,
    'hydro-jetting': hydroJettingFAQs,
    'water-heater': waterHeaterFAQs,
    emergency: emergencyFAQs,
  };
  return categoryMap[category] || generalFAQs;
}

/**
 * Get all FAQs formatted for schema
 */
export function getAllFAQsForSchema(): Array<{ question: string; answer: string }> {
  const allFAQs = [
    ...generalFAQs,
    ...drainCleaningFAQs,
    ...hydroJettingFAQs,
    ...waterHeaterFAQs,
    ...emergencyFAQs,
  ];
  return allFAQs.map(({ question, answer }) => ({ question, answer }));
}
