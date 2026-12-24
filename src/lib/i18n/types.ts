import type { Course, Stroke } from '../conversion/types.ts';

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

export interface PageMeta {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
}

export interface TranslationDictionary {
  siteName: string;
  nav: {
    calculator: string;
    courses: string;
    methodology: string;
    faq: string;
    convert: string;
    skipToContent: string;
    pageSectionsLabel: string;
    languageLabel: string;
    switchToDark: string;
    switchToLight: string;
    backToCalculator: string;
    openCalculator: string;
  };
  footer: {
    tagline: string;
    disclaimer: string;
    exploreHeading: string;
    infoHeading: string;
    about: string;
    howItWorks: string;
    swimmingCourses: string;
    methodology: string;
    faq: string;
    contact: string;
    privacyPolicy: string;
    termsAndConditions: string;
    copyright: string;
    builtFor: string;
  };
  ctaBand: {
    heading: string;
    body: string;
    button: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    heroEyebrow: string;
    heroH1: string;
    heroLead: string;
    calculatorH2: string;
    howToEyebrow: string;
    howToH2: string;
    howToLead: string;
    steps: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
    ];
    howToMoreLinkPrefix: string;
    howToMoreLinkText: string;
    overviewEyebrow: string;
    overviewH2: string;
    overviewP1: string;
    overviewP2: string;
    overviewLinkPrefix: string;
    overviewLinkText: string;
    coursesEyebrow: string;
    coursesH2: string;
    coursesLead: string;
    coursesCards: Record<Course, { title: string; lengthLabel: string; body: string }>;
    coursesLinkPrefix: string;
    coursesLinkText: string;
    strokesEyebrow: string;
    strokesH2: string;
    strokesLead: string;
    strokesTable: {
      stroke: string;
      increment: string;
      distances: string;
      example: string;
      distanceNotes: Record<Stroke, string>;
    };
    resultsEyebrow: string;
    resultsH2: string;
    resultsPaceTitle: string;
    resultsPaceBody: string;
    resultsEquivTitle: string;
    resultsEquivBody: string;
  };
  calc: {
    inputEyebrow: string;
    inputTitle: string;
    modeCombined: string;
    modeSplit: string;
    timeLabel: string;
    timeExampleHint: string;
    timeHelp: string;
    minutesLabel: string;
    secondsLabel: string;
    hundredthsLabel: string;
    fromCourseLabel: string;
    toCourseLabel: string;
    swapAriaLabel: string;
    swapLabel: string;
    strokeLabel: string;
    distanceLabel: string;
    convertBtn: string;
    resetBtn: string;
    autoUpdateHint: string;
    resultEyebrow: string;
    resultTitle: string;
    copyTimeBtn: string;
    copySummaryBtn: string;
    copiedLabel: string;
    detailOriginal: string;
    detailMapping: string;
    detailPace: string;
    detailTurns: string;
    detailFormula: string;
    detailStandard: string;
    unavailableTitle: string;
    invalidTimeTitle: string;
    clipboardFallback: string;
    copiedTimeMsg: string;
    copiedSummaryMsg: string;
    turnSingular: string;
    turnPlural: string;
    paceLabel: string;
    poolWord: string;
    noTargetEquivalent: string;
    sameCourseHint: string;
    mapsToHint: string;
    standardMapsHint: string;
    sameCourseOptionSuffix: string;
    noteBenchmark: string;
    noteDistanceMap: string;
    noteTurnIncrement: string;
    courses: Record<Course, { name: string; poolLengthLabel: string }>;
    strokes: Record<Stroke, { name: string; pillLabel: string }>;
    errors: {
      EMPTY: string;
      INVALID_FORMAT: string;
      NEGATIVE_TIME: string;
      ZERO_TIME: string;
      INVALID_SECONDS: string;
      INVALID_HUNDREDTHS: string;
      INVALID_MINUTES: string;
      TIME_TOO_LARGE: string;
      CONVERSION_NEGATIVE: string;
      UNSUPPORTED_EVENT: string;
      UNAVAILABLE_MAPPING: string;
      UNAVAILABLE_100_IM_LCM: string;
    };
  };
  faq: {
    eyebrow: string;
    heading: string;
    lead: string;
    groups: FaqGroup[];
  };
  about: PageMeta & {
    sections: Array<{ heading: string; paragraphs: string[]; bullets?: string[] }>;
  };
  howItWorks: PageMeta & {
    stepsHeading: string;
    steps: Array<{ title: string; body: string }>;
    examplesHeading: string;
    examplesLead: string;
    examplesColMapping: string;
    examplesColOriginal: string;
    examplesColConverted: string;
    examplesColFormula: string;
    paceHeading: string;
    paceParagraphs: string[];
  };
  swimmingCourses: PageMeta & {
    tableHeading: string;
    colCourse: string;
    colLength: string;
    colTurns100: string;
    colTurns200: string;
    colUse: string;
    rows: Array<{ course: string; length: string; turns100: string; turns200: string; use: string }>;
    sections: Array<{ heading: string; paragraphs: string[] }>;
  };
  methodology: PageMeta & {
    standardHeading: string;
    standardBody: string;
    genderBody: string;
    formulasHeading: string;
    formulasLead: string;
    colDirection: string;
    colFormula: string;
    incrementsHeading: string;
    incrementsLead: string;
    colStroke: string;
    colCode: string;
    colBaseIncrement: string;
    mappingHeading: string;
    colEventId: string;
    unavailableLabel: string;
    otherStandardsHeading: string;
    otherStandardsBody: string;
    limitsHeading: string;
    limitsBullets: string[];
  };
  contact: PageMeta & {
    headingMain: string;
    configuredPrefix: string;
    unconfiguredTitle: string;
    unconfiguredBody: string;
    tipsHeading: string;
    tips: string[];
  };
  privacy: PageMeta & {
    sections: Array<{ heading: string; body: string }>;
  };
  terms: PageMeta & {
    sections: Array<{ heading: string; body: string }>;
  };
  notFound: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heading: string;
    body: string;
    homeBtn: string;
    calcBtn: string;
  };
}
