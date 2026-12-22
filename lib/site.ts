/** Working name. Change it here and it changes everywhere. */
export const siteName = "Warwickshire Dementia Guide";
export const lastUpdated = "December 2026";

/** Turn on when the guide is ready to be found on Google. */
export const allowSearchEngines = false;

export type PhoneEntry = {
  name: string;
  number: string;
  what: string;
  hours?: string[];
};

export const keyPhones: PhoneEntry[] = [
  {
    name: "Dementia Connect",
    number: "0333 150 3456",
    what: "Advice for anyone affected by dementia",
    hours: [
      "Monday to Wednesday, 9am to 8pm",
      "Thursday and Friday, 9am to 5pm",
      "Saturday and Sunday, 10am to 4pm",
    ],
  },
  {
    name: "Caring Together Warwickshire",
    number: "0800 197 5544",
    what: "Free support for carers",
    hours: [
      "Monday, Wednesday and Friday, 9am to 5pm",
      "Tuesday and Thursday, 9am to 8pm",
      "Saturday, 9am to 2pm",
    ],
  },
];

export const otherPhones: PhoneEntry[] = [
  {
    name: "Admiral Nurse Dementia Helpline",
    number: "0800 888 6678",
    what: "Free helpline staffed by specialist dementia nurses",
  },
  {
    name: "NHS",
    number: "111",
    what: "Medical help when it is not an emergency",
  },
  {
    name: "Age UK",
    number: "0800 678 1602",
    what: "Advice on care and benefits",
  },
  {
    name: "Age UK Coventry & Warwickshire",
    number: "024 7623 1999",
    what: "Day services and local help",
  },
  {
    name: "Warwickshire County Council",
    number: "01926 410410",
    what: "Shire Hall switchboard",
  },
  {
    name: "Office of the Public Guardian",
    number: "0300 456 0300",
    what: "Help with Lasting Power of Attorney",
  },
  {
    name: "Lifeline personal alarms",
    number: "0300 303 5573",
    what: "Warwick District Council. Fits alarms across Warwickshire",
  },
  {
    name: "HEART",
    number: "024 7637 6294",
    what: "Grab rails, stairlifts and other changes to the home",
  },
  {
    name: "Community Food Fleet",
    number: "01926 800915",
    what: "Hot meals delivered to the door",
  },
];

/** The main topics, in the order people are led through them. */
export const topicSlugs = [
  "first-steps",
  "money",
  "legal",
  "safety",
  "help",
  "carers",
  "groups",
  "everyday",
  "websites",
] as const;

export const firstSteps = [
  {
    id: "attendance-allowance",
    title: "Claim Attendance Allowance",
    text: "A weekly payment of £76.70 or £114.60. Income and savings do not affect it.",
    href: "/money#attendance-allowance",
    linkText: "How to claim Attendance Allowance",
  },
  {
    id: "council-tax",
    title: "Apply for the Council Tax reduction",
    text: "Often a 25% discount, or no bill at all if the person lives alone.",
    href: "/money#council-tax-reduction",
    linkText: "How to get the Council Tax reduction",
  },
  {
    id: "will",
    title: "Make or update a will",
    text: "Do this while the person can still make decisions.",
    href: "/legal#making-a-will",
    linkText: "About making a will",
  },
  {
    id: "lpa",
    title: "Set up Lasting Powers of Attorney",
    text: "One for money and one for health. This must be done while the person still has mental capacity.",
    href: "/legal#lasting-power-of-attorney",
    linkText: "How to set up a Lasting Power of Attorney",
  },
];
