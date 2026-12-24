import type { TranslationDictionary } from '../types.ts';

export const en: TranslationDictionary = {
  siteName: 'Swim Time Converter',
  nav: {
    calculator: 'Calculator',
    courses: 'Courses',
    methodology: 'Methodology',
    faq: 'FAQ',
    convert: 'Convert',
    skipToContent: 'Skip to main content',
    pageSectionsLabel: 'Page sections',
    languageLabel: 'Language',
    switchToDark: 'Switch to dark theme',
    switchToLight: 'Switch to light theme',
    backToCalculator: 'Back to Calculator',
    openCalculator: 'Open Calculator',
  },
  footer: {
    tagline: 'A simple and reliable way to compare swimming performances across SCY, SCM and LCM.',
    disclaimer:
      'Conversions are intended for performance comparison, seeding, and benchmarking—not official competition results.',
    exploreHeading: 'Explore',
    infoHeading: 'Information',
    about: 'About',
    howItWorks: 'How It Works',
    swimmingCourses: 'Swimming Courses',
    methodology: 'Methodology',
    faq: 'FAQ',
    contact: 'Contact',
    privacyPolicy: 'Privacy Policy',
    termsAndConditions: 'Terms & Conditions',
    copyright: '© {year} Swim Time Converter. All rights reserved.',
    builtFor: 'Built for swimmers.',
  },
  ctaBand: {
    heading: 'Ready to convert a swim time?',
    body: 'Convert between SCY, SCM, and LCM across all standard strokes and distances.',
    button: 'Open Calculator',
  },
  home: {
    metaTitle: 'Swim Time Converter – Convert SCY, SCM & LCM Times',
    metaDescription:
      'Convert swimming times between SCY, SCM and LCM with our swim time converter. Compare pool performances, course differences and standard formulas.',
    heroEyebrow: 'SCY · SCM · LCM',
    heroH1: 'Swim Time Converter',
    heroLead:
      'Use this swim time converter to translate race times between Short Course Yards (SCY), Short Course Meters (SCM), and Long Course Meters (LCM) using Colorado Time Systems / USA Swimming conversion standards.',
    calculatorH2: 'Convert Swimming Times Between SCY, SCM and LCM',
    howToEyebrow: 'Step by Step',
    howToH2: 'How to Use the Swim Time Converter',
    howToLead:
      'Follow four quick steps to convert a race time between yards and meters or between short-course and long-course pools.',
    steps: [
      {
        title: 'Enter Swimming Time',
        body: 'Type in mm:ss.hh format (e.g., 59.82 or 1:05.30) or switch to separate Min / Sec / .hh fields.',
      },
      {
        title: 'Pick Courses',
        body: 'Select Convert From and Convert To (SCY, SCM, or LCM). Click the swap button to reverse direction anytime.',
      },
      {
        title: 'Select Stroke & Event',
        body: 'Choose your stroke and distance. Compatible events update automatically, and unavailable mappings are clearly flagged.',
      },
      {
        title: 'Review & Copy',
        body: 'Inspect the converted time, pace per 100, turn difference, and formula. Copy the time or complete summary in one click.',
      },
    ],
    howToMoreLinkPrefix: 'Need worked examples for sprint and distance events? Read the full',
    howToMoreLinkText: 'How It Works guide',
    overviewEyebrow: 'Methodology',
    overviewH2: 'Understanding Swimming Course Conversions',
    overviewP1:
      'A swimming time converter translates a performance from one competition pool format into an equivalent time in another. Swimmers and coaches use course conversions to compare seasonal results, plan target splits, and estimate entry times when switching between winter yard meets and summer long-course meets.',
    overviewP2:
      'Because every wall push-off delivers a brief burst of underwater speed, converting strictly by physical distance (100 yards = 91.44 meters) underestimates how much turns influence race speed. This calculator uses the gender-neutral Colorado Time Systems / USA Swimming standard formula: a course multiplier (1.11 for standard 50/100/200/400 IM events, 0.8925 for 500y/400m and 1000y/800m Free, and 1.02 for 1650y/1500m Free) paired with stroke-specific turn increments when crossing between 25-unit and 50-meter pools.',
    overviewLinkPrefix: 'Inspect every coefficient, event mapping rule, and limitation in our',
    overviewLinkText: 'Conversion Methodology documentation',
    coursesEyebrow: 'Pool Standards',
    coursesH2: 'SCY vs SCM vs LCM: What’s the Difference?',
    coursesLead:
      'Both pool length and measurement unit determine how many turns you swim and how fast your final clock reads.',
    coursesCards: {
      SCY: {
        title: 'Short Course Yards',
        lengthLabel: '25 yards',
        body: 'Standard across U.S. high schools, NCAA collegiate meets, and winter club competition. Because 25 yards equals 22.86 meters, swimmers cover less distance per length and hit the wall more frequently.',
      },
      SCM: {
        title: 'Short Course Meters',
        lengthLabel: '25 meters',
        body: 'Used internationally for short-course championships and Masters meets. Same turn count as SCY for matching race numbers, but each length is roughly 9.4% longer than a yard pool.',
      },
      LCM: {
        title: 'Long Course Meters',
        lengthLabel: '50 meters',
        body: 'The Olympic-size pool used at World Championships, the Olympic Games, and summer meets. With half as many turns as short course, LCM times are typically the slowest of the three.',
      },
    },
    coursesLinkPrefix: 'Compare turn counts and yard-to-meter equivalents side by side in our',
    coursesLinkText: 'Swimming Courses guide',
    strokesEyebrow: 'Supported Events',
    strokesH2: 'Swimming Time Conversion Across Different Strokes',
    strokesLead:
      'Turns affect each stroke differently—breaststroke breakouts create larger speed swings between short and long course than backstroke. Each stroke applies its own turn increment per 50 units:',
    strokesTable: {
      stroke: 'Stroke',
      increment: 'Turn Increment / 50',
      distances: 'Supported Distances',
      example: 'SCY → LCM Example',
      distanceNotes: {
        FR: '50, 100, 200 (all); 500y ↔ 400m, 1000y ↔ 800m, 1650y ↔ 1500m',
        BK: '50, 100, 200 (all courses)',
        BR: '50, 100, 200 (all courses)',
        FL: '50, 100, 200 (all courses)',
        IM: '100 (SCY ↔ SCM only); 200 & 400 (all courses)',
      },
    },
    resultsEyebrow: 'Results Guide',
    resultsH2: 'Understanding Your Converted Swimming Time',
    resultsPaceTitle: 'Pace per 100 & Turn Count',
    resultsPaceBody:
      'Alongside your converted time, the breakdown panel reports average pace per 100 in the target course’s units (yards for SCY, meters for SCM/LCM) and compares total turns between pools. For events like the 500y Freestyle mapping to the 400m Freestyle, pace units reflect the actual competition distance.',
    resultsEquivTitle: 'Equivalencies, Not Guarantees',
    resultsEquivBody:
      'Converted times are statistical performance equivalencies—never guaranteed race results or official competition times. Athletes with strong flip turns and underwater kicks often swim relatively faster in short course, while sustained surface-speed specialists frequently perform closer to their marks in long course.',
  },
  calc: {
    inputEyebrow: 'Input',
    inputTitle: 'Race Time & Event Details',
    modeCombined: 'mm:ss.hh',
    modeSplit: 'Min / Sec / .hh',
    timeLabel: 'Swimming Time',
    timeExampleHint: 'e.g. 25.45, 1:05.30, 12:45.67',
    timeHelp:
      'Accepts seconds (25.45), minutes and seconds (1:05.30), or events over 59 minutes (62:10.40).',
    minutesLabel: 'Minutes',
    secondsLabel: 'Seconds (00–59)',
    hundredthsLabel: 'Hundredths (.00–.99)',
    fromCourseLabel: 'Convert From',
    toCourseLabel: 'Convert To',
    swapAriaLabel: 'Swap source and destination courses',
    swapLabel: 'Swap Courses',
    strokeLabel: 'Stroke',
    distanceLabel: 'Event Distance',
    convertBtn: 'Convert Time',
    resetBtn: 'Reset',
    autoUpdateHint: 'Updates automatically as you type',
    resultEyebrow: 'Converted Result',
    resultTitle: 'Performance Equivalency',
    copyTimeBtn: 'Copy Time',
    copySummaryBtn: 'Copy Summary',
    copiedLabel: 'Copied',
    detailOriginal: 'Original',
    detailMapping: 'Event Mapping',
    detailPace: 'Pace per 100',
    detailTurns: 'Turns',
    detailFormula: 'Formula',
    detailStandard: 'Standard',
    unavailableTitle: 'Conversion Unavailable',
    invalidTimeTitle: 'Enter a Valid Swimming Time',
    clipboardFallback: 'Clipboard unavailable in this browser context. Select and copy manually.',
    copiedTimeMsg: 'Copied {time} to clipboard.',
    copiedSummaryMsg: 'Copied full conversion summary to clipboard.',
    turnSingular: 'turn',
    turnPlural: 'turns',
    paceLabel: 'Pace',
    poolWord: 'pool',
    noTargetEquivalent: 'no {course} equivalent',
    sameCourseHint: 'Select a different destination course to convert.',
    mapsToHint: 'Maps to {dist}{unit} {stroke} in {course}.',
    standardMapsHint: 'Standard {fromDist}{fromUnit} {stroke} maps to {toDist}{toUnit} {stroke}.',
    sameCourseOptionSuffix: 'no equivalent',
    noteBenchmark:
      'Converted times are performance equivalencies for seeding and benchmarking, not guaranteed future race times.',
    noteDistanceMap: 'Maps {fromEvent} to its standard competition equivalent: {toEvent}.',
    noteTurnIncrement:
      'Applies a {inc}s {stroke} turn increment to reflect the difference in push-offs between 25-unit and 50-meter pools.',
    courses: {
      SCY: { name: 'Short Course Yards', poolLengthLabel: '25 yards' },
      SCM: { name: 'Short Course Meters', poolLengthLabel: '25 meters' },
      LCM: { name: 'Long Course Meters', poolLengthLabel: '50 meters' },
    },
    strokes: {
      FR: { name: 'Freestyle', pillLabel: 'Freestyle' },
      BK: { name: 'Backstroke', pillLabel: 'Backstroke' },
      BR: { name: 'Breaststroke', pillLabel: 'Breaststroke' },
      FL: { name: 'Butterfly', pillLabel: 'Butterfly' },
      IM: { name: 'Individual Medley', pillLabel: 'IM' },
    },
    errors: {
      EMPTY: 'Enter a swimming time (for example, 59.82 or 1:05.30).',
      INVALID_FORMAT: 'Use only digits, a colon, and a decimal point (for example, 1:05.30).',
      NEGATIVE_TIME: 'Swimming time cannot be negative. Enter a positive time.',
      ZERO_TIME: 'Enter a swimming time greater than 0.00.',
      INVALID_SECONDS: 'Seconds must be between 00 and 59 when minutes are included.',
      INVALID_HUNDREDTHS: 'Hundredths must be 1 or 2 digits between .00 and .99.',
      INVALID_MINUTES: 'Minutes must be a whole number (for example, 1:05.30).',
      TIME_TOO_LARGE: 'Time exceeds the maximum supported value (999:59.99).',
      CONVERSION_NEGATIVE:
        'The entered time is too fast to subtract the turn increment for this conversion. Check the entered time.',
      UNSUPPORTED_EVENT: 'This event distance is not a standard supported event in the selected course.',
      UNAVAILABLE_MAPPING: 'No standard conversion exists for this event and course combination.',
      UNAVAILABLE_100_IM_LCM:
        'The 100 Individual Medley requires four 25-unit lengths (one per stroke). It does not exist in a 50-meter Long Course Meters pool. Use the 200 IM for LCM conversions.',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Frequently Asked Questions',
    lead: 'Clear answers on pool courses, standard conversion formulas, accuracy limits, and supported events.',
    groups: [
      {
        title: 'General Swimming Time Conversion',
        items: [
          {
            q: 'What is a swim time converter?',
            a: 'A swim time converter is a calculator that translates a swimming race time from one standard pool format—such as Short Course Yards (SCY), Short Course Meters (SCM), or Long Course Meters (LCM)—into an estimated equivalent time in another pool format. It accounts for both measurement-unit differences (yards versus meters) and the competitive impact of turn frequency, helping swimmers, coaches, and parents compare performances across seasons.',
          },
          {
            q: 'How does a swimming time converter work?',
            a: 'This converter uses the Colorado Time Systems / USA Swimming standard formula rather than a simple distance ratio. First, it applies an event multiplier (1.11 for standard 50, 100, 200, and 400 IM events; 0.8925 for 500y/400m and 1000y/800m Freestyle; 1.02 for 1650y/1500m Freestyle). When converting between a 25-unit short-course pool and a 50-meter long-course pool, it also adds or subtracts a stroke-specific turn increment.',
          },
          {
            q: 'What is the difference between SCY, SCM and LCM?',
            a: 'SCY (Short Course Yards) uses a 25-yard pool, standard in U.S. high school, NCAA, and winter club meets. SCM (Short Course Meters) uses a 25-meter pool, common internationally and in Masters competition—identical turn counts to SCY for matching race numbers, but about 9.4% longer per length. LCM (Long Course Meters) uses an Olympic-size 50-meter pool with half as many turns, typically yielding the slowest times of the three.',
          },
          {
            q: 'Why are short-course swimming times generally different from long-course times?',
            a: 'Swimmers travel fastest right after diving in or pushing off a wall, thanks to momentum and low-drag underwater streamlining. Short-course pools provide a wall every 25 yards or 25 meters, giving twice as many push-offs as a 50-meter long-course pool. For example, a 100-meter freestyle in SCM has 3 turns, whereas the same race in LCM has only 1 turn, so LCM times are slower.',
          },
        ],
      },
      {
        title: 'Specific Course Conversions',
        items: [
          {
            q: 'How do I convert SCY to LCM?',
            a: 'Select SCY under Convert From, LCM under Convert To, pick your stroke and distance, and enter your yard time. For standard events (50, 100, 200, and 400 IM), the formula multiplies your time in seconds by 1.11 and adds the stroke’s turn increment. For example, a 50.00 100yd Freestyle becomes (50.00 × 1.11) + 1.60 = 57.10 in LCM.',
          },
          {
            q: 'Can I convert SCM to SCY?',
            a: 'Yes. Both SCM and SCY are 25-unit short-course pools with the same number of turns for matching distances, so converting SCM to SCY divides your time by the event multiplier without adding a turn increment. For example, a 55.50 100m Freestyle in SCM divides by 1.11 to equal 50.00 in SCY. Distance Freestyle events map back to 500y, 1000y, and 1650y using their specific factors.',
          },
          {
            q: 'How do I convert swimming times from meters to yards?',
            a: 'Choose either SCM or LCM as the source course and SCY as the destination course. From SCM to SCY, the calculator divides your time by the event multiplier (such as 1.11). From LCM to SCY, it first subtracts the stroke’s turn increment (for instance, 2.00s for 100m Breaststroke) and then divides by the multiplier to produce the equivalent yard time.',
          },
          {
            q: 'How do I convert long-course swimming times to short-course times?',
            a: 'Set Convert From to LCM and Convert To to either SCM or SCY. Going from LCM to SCM subtracts the stroke’s turn increment directly—for example, a 57.10 100m Freestyle in LCM subtracts 1.60s to equal 55.50 in SCM. Going from LCM to SCY subtracts the turn increment first and then divides by the event factor (1.11 for standard events, 0.8925 for 400m/800m Free, or 1.02 for 1500m Free).',
          },
        ],
      },
      {
        title: 'Conversion Accuracy and Standards',
        items: [
          {
            q: 'Are converted swimming times official competition results?',
            a: 'No. Converted times are mathematical performance equivalencies intended for benchmarking, training goals, and preliminary meet planning. They are never official competition results. Always confirm qualifying standards and whether converted entry times are accepted directly with the meet host or governing body.',
          },
          {
            q: 'Does the USA Swimming time conversion system use different factors for men and women?',
            a: 'No. The standard Colorado Time Systems / USA Swimming conversion formula implemented in this calculator is gender-neutral. It applies identical multipliers and stroke turn increments regardless of a swimmer’s gender, which is why this tool does not include a separate gender selector.',
          },
          {
            q: 'What is the difference between USA Swimming and ASA swimming time conversion?',
            a: 'USA Swimming / Colorado Time Systems conversions use fixed event multipliers and linear stroke turn increments to translate primarily between SCY, SCM, and LCM. ASA (now Swim England) conversion tables in the UK focus mainly on SCM and LCM using their own published turn-time tables. This calculator implements the Colorado Time Systems / USA Swimming formula only and does not claim compatibility with ASA or Swim England tables.',
          },
          {
            q: 'Why might my actual race time differ from a converted swimming time?',
            a: 'Conversion formulas reflect average relationships across large swimmer populations, not individual physiology. Swimmers with explosive flip turns, strong underwater dolphin kicks, or fast breaststroke pullouts often swim relatively faster in SCY than a formula predicts. Conversely, athletes with high sustained surface efficiency often post faster-than-expected LCM times relative to their short-course marks.',
          },
        ],
      },
      {
        title: 'Specialized Swimming Questions',
        items: [
          {
            q: 'Can I use a swim time converter for open-water swimming?',
            a: 'No. This calculator is designed exclusively for controlled pool formats (SCY, SCM, and LCM) and does not support open-water swimming. Open-water times are heavily affected by currents, waves, wind, water temperature, wetsuit use, navigation accuracy, and the complete absence of wall push-offs, making pool conversion formulas unreliable for open-water distances.',
          },
          {
            q: 'Can converted swimming times be used for training goals and competition qualification?',
            a: 'Converted times are very useful for setting realistic training paces, comparing progress across seasons, and previewing what a short-course swimmer might target in a long-course meet. For official competition qualification, however, rules vary by league and meet—some accept converted entry times for seeding, while championship meets typically require achieved times in the exact competition course.',
          },
        ],
      },
    ],
  },
  about: {
    title: 'About',
    description:
      'Learn how this swimming time converter tool works, who it is built for, which pool formats it supports, and its approach to transparent conversion standards.',
    eyebrow: 'About',
    heading: 'About Swim Time Converter',
    lead: 'A focused, client-side swimming time converter tool built for swimmers, coaches, and parents who need clear, transparent equivalents across pool formats.',
    sections: [
      {
        heading: 'What This Tool Does',
        paragraphs: [
          'Swim Time Converter translates competitive swimming times between Short Course Yards (SCY), Short Course Meters (SCM), and Long Course Meters (LCM). It supports Freestyle, Backstroke, Breaststroke, Butterfly, and Individual Medley events across all six directional course combinations.',
          'Every calculation runs directly in your browser without requiring an account, backend server, or external API request.',
        ],
      },
      {
        heading: 'Who It Is Designed For',
        paragraphs: [],
        bullets: [
          'Swimmers comparing seasonal performances across yard and meter pools or setting target race splits.',
          'Coaches estimating entry times for meets held in a different pool format and discussing pacing expectations.',
          'Parents and meet planners understanding why a 100-yard time looks faster than a 100-meter time.',
        ],
      },
      {
        heading: 'Why Transparent Methodology Matters',
        paragraphs: [
          'Many quick estimators multiply every race by a single flat number and ignore the difference between pool lengths, stroke turns, and non-matching distance events. Worse, some tools invent numbers for events that do not exist in a target course—such as 100 IM in Long Course Meters.',
          'This project documents every formula, multiplier, stroke turn increment, and event mapping on the Methodology page. When a standard mapping does not exist, the tool explains why instead of fabricating a result.',
        ],
      },
      {
        heading: 'Independent Reference Tool',
        paragraphs: [
          'Swim Time Converter is an independent utility and is not officially affiliated with, endorsed by, or sponsored by USA Swimming, World Aquatics, or Colorado Time Systems. Converted times should always be treated as performance equivalencies—not official competition results.',
        ],
      },
    ],
  },
  howItWorks: {
    title: 'How It Works',
    description:
      'Step-by-step guide to using the swim time converter calculator: enter times, choose SCY, SCM or LCM, select strokes, and review verified conversion examples.',
    eyebrow: 'Guide',
    heading: 'How It Works',
    lead: 'A practical walkthrough of the calculator inputs, verified example conversions, and how to interpret the breakdown panel.',
    stepsHeading: 'Step-by-Step Instructions',
    steps: [
      {
        title: '01 — Enter Your Swimming Time',
        body: 'Type directly in mm:ss.hh format (for example, 25.45, 1:05.30, or 12:45.67), or switch to the Min / Sec / .hh segmented inputs. Times above 59 minutes are supported.',
      },
      {
        title: '02 — Choose Source & Destination Courses',
        body: 'Pick your original pool format under Convert From and your target format under Convert To (SCY, SCM, or LCM). Use the swap button between the dropdowns to reverse direction immediately.',
      },
      {
        title: '03 — Select Stroke & Event Distance',
        body: 'Choose Freestyle, Backstroke, Breaststroke, Butterfly, or IM. The distance list updates automatically to show only valid events for your source course and clearly flags events with no standard target equivalent.',
      },
      {
        title: '04 — Review the Breakdown & Copy Results',
        body: 'Results update automatically as you type. Inspect the converted time, pace per 100, turn difference, and exact formula applied. Use Copy Time or Copy Summary to share or paste into a meet sheet.',
      },
    ],
    examplesHeading: 'Verified Conversion Examples',
    examplesLead: 'Every example below is computed directly by the same conversion engine used on the homepage calculator:',
    examplesColMapping: 'Event Mapping',
    examplesColOriginal: 'Original',
    examplesColConverted: 'Converted',
    examplesColFormula: 'Formula',
    paceHeading: 'Understanding Pace & Limitations',
    paceParagraphs: [
      'Pace per 100 is calculated from the full-precision time divided by the number of 100-unit segments in that course (per 100 yards in SCY, per 100 meters in SCM and LCM). Because distance events like 500y → 400m change unit length and total distance, pace figures reflect their respective units.',
      'Always treat converted times as informed estimates. Individual turn skill, underwater dolphin kick efficiency, race pacing, and pool conditions cause real competition times to vary from formula outputs.',
    ],
  },
  swimmingCourses: {
    title: 'Swimming Courses (SCY, SCM & LCM)',
    description:
      'Compare SCY, SCM and LCM pool lengths for long course, SCY to LCM, SCM to SCY, meters to yards, and yards to meters swimming time conversions.',
    eyebrow: 'Pool Standards',
    heading: 'Understanding Swimming Courses',
    lead: 'Competitive swimming takes place in three standard pool formats. Pool length and measurement unit both shape race speed, turn counts, and competitive strategy.',
    tableHeading: 'Course Comparison',
    colCourse: 'Course',
    colLength: 'Pool Length',
    colTurns100: 'Turns in 100',
    colTurns200: 'Turns in 200',
    colUse: 'Common Competition Use',
    rows: [
      { course: 'SCY', length: '25 yd (22.86 m)', turns100: '3', turns200: '7', use: 'U.S. high school, NCAA, winter club' },
      { course: 'SCM', length: '25 m', turns100: '3', turns200: '7', use: 'World Aquatics SC, Masters, Europe' },
      { course: 'LCM', length: '50 m', turns100: '1', turns200: '3', use: 'Olympics, World Championships, summer meets' },
    ],
    sections: [
      {
        heading: 'Short Course vs. Long Course',
        paragraphs: [
          'In short-course pools (25 yards or 25 meters), swimmers encounter a wall twice as often as in a long-course pool (50 meters). Every turn allows a forceful push-off and low-drag underwater streamline.',
          'As a result, short-course times are significantly faster than long-course times for the same metric distance. For example, a 100-meter freestyle in SCM has 3 turns, while a 100-meter freestyle in LCM has only 1 turn.',
        ],
      },
      {
        heading: 'Why Distance Math Alone Is Not Enough',
        paragraphs: [
          'Strictly speaking, 100 yards equals 91.44 meters, so multiplying a yard time by 1.0936 only converts physical distance. It ignores the competitive difference of starts, turns, breakouts, and underwater dolphin kicks.',
          'For SCY to SCM, the standard swimming conversion multiplier is 1.11. For SCY to LCM or SCM to LCM conversions, an additional stroke-specific turn increment accounts for having half as many walls. Going from meters to yards reverses those exact operations.',
        ],
      },
    ],
  },
  methodology: {
    title: 'Methodology & Standards',
    description:
      'Documentation of the Colorado Time Systems / USA Swimming formula, multipliers, turn increments, event mappings, and how it differs from ASA/UK tables.',
    eyebrow: 'Methodology',
    heading: 'Conversion Methodology',
    lead: 'Every figure on this page is generated directly from the conversion engine configuration used by the calculator.',
    standardHeading: 'Standard & Attribution',
    standardBody:
      'Colorado Time Systems / USA Swimming Standard. Based on the standard Colorado Time Systems conversion factors and stroke turn increments used across USA Swimming / Hy-Tek / SportsEngine meet entry systems.',
    genderBody:
      'These factors are gender-neutral: identical multipliers and turn increments apply regardless of swimmer gender, so the calculator does not include an arbitrary gender selector.',
    formulasHeading: 'Directional Formulas',
    formulasLead:
      'Internal calculations use full double-precision seconds (T), event multiplier (fFactor), and turn increment (fIncrement in seconds):',
    colDirection: 'Direction',
    colFormula: 'Formula',
    incrementsHeading: 'Base Stroke Turn Increments',
    incrementsLead:
      'Base increments represent the turn adjustment per 50 units when crossing between a 25-unit short-course pool and a 50-meter long-course pool:',
    colStroke: 'Stroke',
    colCode: 'Code',
    colBaseIncrement: 'Base Increment (per 50)',
    mappingHeading: 'Complete Event Mapping Table',
    colEventId: 'Event ID',
    unavailableLabel: 'Unavailable',
    otherStandardsHeading: 'Other National Standards (ASA / Swim England)',
    otherStandardsBody:
      'In the United Kingdom, ASA (now Swim England) publishes its own swimming time conversion tables focused primarily on Short Course Meters (SCM) and Long Course Meters (LCM). Because those tables rely on different underlying turn-time adjustments than the Colorado Time Systems / USA Swimming formula, this calculator does not implement ASA or UK Swim England conversion tables.',
    limitsHeading: 'Rounding, Precision & Limitations',
    limitsBullets: [
      'Internal precision: Full IEEE-754 floating-point seconds are preserved during intermediate math to avoid cumulative rounding drift.',
      'Rounding policy: Displayed times and pace per 100 are rounded to the nearest hundredth of a second with clean carry-over (59.999 renders as 1:00.00).',
      '100 IM exclusion: No standard Long Course Meters equivalent exists for the 100 Individual Medley because four 25-unit lengths cannot be swum in a 50-meter pool.',
      'Performance equivalency, not a guarantee: Formulas reflect historical population averages, not guaranteed individual race outcomes.',
    ],
  },
  contact: {
    title: 'Contact',
    description: 'How to reach Swim Time Converter for questions, bug reports, or conversion standard feedback.',
    eyebrow: 'Contact',
    heading: 'Contact',
    lead: 'Questions about a calculation, an event mapping, or a suggestion for improving the tool.',
    headingMain: 'Get in Touch',
    configuredPrefix: 'Send feedback, bug reports, or methodology questions to',
    unconfiguredTitle: 'Contact Email Not Yet Configured',
    unconfiguredBody:
      'This site runs purely as a static client-side application with no backend contact form. Before publishing to production, set CONTACT_EMAIL in src/lib/site.ts to a monitored inbox so visitors have a direct way to reach you.',
    tipsHeading: 'Helpful Details When Reporting an Issue',
    tips: [
      'The swimming time you entered (for example, 1:05.30).',
      'The source and destination courses (SCY, SCM, or LCM).',
      'The stroke and event distance selected.',
      'The browser and device where the issue occurred.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    description:
      'How Swim Time Converter handles browser storage, calculations, and external requests based on the actual static site implementation.',
    eyebrow: 'Legal',
    heading: 'Privacy Policy',
    lead: 'A straightforward summary of what data this website stores, transmits, and does not collect, based directly on its implementation.',
    sections: [
      {
        heading: '1. Swimming Time Calculations',
        body: 'All swimming time conversions are computed locally in your browser using JavaScript. The times, courses, strokes, and distances you enter into the calculator are never sent to a server and are not logged or stored by this site.',
      },
      {
        heading: '2. Local Storage Usage',
        body: 'This website uses a single localStorage entry named swim-converter-theme solely to remember your light or dark theme preference between visits. It contains only "light" or "dark" and includes no personal identifiers.',
      },
      {
        heading: '3. Cookies, Analytics & Advertising',
        body: 'This implementation sets no cookies, runs no analytics or tracking scripts, displays no third-party advertisements, and requires no user accounts or form submissions.',
      },
      {
        heading: '4. External Requests (Web Fonts)',
        body: 'To render the Geist and Geist Mono typefaces, your browser requests stylesheet and font files from Google Fonts (fonts.googleapis.com and fonts.gstatic.com). Google receives standard request metadata under Google’s own privacy policy.',
      },
      {
        heading: '5. Clipboard Access',
        body: 'When you click Copy Time or Copy Summary, the browser writes the selected text to your device clipboard only in response to your click. The site does not read your clipboard.',
      },
      {
        heading: '6. Hosting Logs & Updates',
        body: 'When deployed on a web host or CDN, that provider may collect standard server access logs (such as IP addresses and timestamps) for security and reliability. If analytics, advertising, or backend services are added later, this policy will be updated accordingly.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    description:
      'Terms of use, accuracy disclaimers, attribution notes, and limitations of liability for Swim Time Converter.',
    eyebrow: 'Legal',
    heading: 'Terms and Conditions',
    lead: 'Plain-language terms governing the use of Swim Time Converter. This document is provided as a practical notice and has not been formally reviewed by legal counsel.',
    sections: [
      {
        heading: '1. Use of the Website',
        body: 'Swim Time Converter is provided as a free informational utility for estimating swimming time equivalents across SCY, SCM, and LCM. By using this website, you agree to use it responsibly and lawfully.',
      },
      {
        heading: '2. Conversion Accuracy & No Guarantee',
        body: 'Converted times are mathematical performance equivalencies, not guaranteed race results and not official competition times. Always verify official qualifying cuts and entry procedures directly with your meet host or governing body.',
      },
      {
        heading: '3. Data Attribution',
        body: 'Conversion formulas and turn increments follow the standard Colorado Time Systems / USA Swimming conversion methodology. Swim Time Converter is an independent project and claims no official affiliation with USA Swimming, World Aquatics, or Colorado Time Systems.',
      },
      {
        heading: '4. Intellectual Property',
        body: 'The website design, layout, written explanations, and original source code belong to the Swim Time Converter project. Standard mathematical conversion factors and event names remain part of the competitive swimming public domain.',
      },
      {
        heading: '5. Limitation of Liability',
        body: 'This website is provided “as is” without warranties of any kind. To the fullest extent permitted by law, the maintainers are not liable for any damages, missed qualifying standards, incorrect meet entries, or losses arising from reliance on converted times.',
      },
      {
        heading: '6. Changes to These Terms',
        body: 'These terms may be updated as features, conversion methodologies, or hosting configurations evolve. Continued use of the website after updates are published indicates acceptance of the revised terms.',
      },
    ],
  },
  notFound: {
    metaTitle: '404 — Page Not Found | Swim Time Converter',
    metaDescription: 'The requested page could not be found. Return to the Swim Time Converter calculator.',
    eyebrow: 'Error 404',
    heading: 'Looks like this page missed the turn.',
    body: 'Sorry, we couldn’t find the page you’re looking for. Let’s get you back to the pool.',
    homeBtn: 'Back to Homepage',
    calcBtn: 'Open Calculator',
  },
};
