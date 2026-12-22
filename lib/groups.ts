export type Group = {
  name: string;
  what: string;
  when: string;
  where: string;
  cost?: string;
  contact: string;
  url?: string;
  linkText?: string;
};

export type Area = {
  slug: string;
  name: string;
  /** Towns covered, shown under the name so people can find theirs. */
  covers?: string;
  /** Shown at the top of the area page. */
  intro?: string;
  groups: Group[];
  /** Shown after the groups. Markdown. */
  more?: string;
  directoryUrl?: string;
};

const directory = "https://dementia.warwickshire.gov.uk";
const record = (path: string) => `${directory}/directory-record/${path}`;

const southIntro =
  "These groups are taken from the council’s directory in December 2026. Some listings have not been updated by the organisers for a while.";

export const areas: Area[] = [
  {
    slug: "nuneaton-and-bedworth",
    name: "Nuneaton and Bedworth",
    covers: "Including Bulkington",
    intro: "Checked against the council’s directory in December 2026.",
    directoryUrl: `${directory}/locations/nuneaton-and-bedworth/`,
    groups: [
      {
        name: "SWANS, Vicarage Street",
        what: "Singing for carers and the people they care for, with light refreshments.",
        when: "Tuesdays, 10am to 11.30am",
        where: "St Nicholas Church Centre, Vicarage Street, Nuneaton CV11 4AZ",
        cost: "£2.50 each",
        contact: "Sally-Ann Veasey or Rev Kelly Betteridge, 024 7634 4553",
        url: record("598/swans-nuneaton-vicarage-street-"),
      },
      {
        name: "SWANS, Weddington",
        what: "Singing for carers and the people they care for, with light refreshments.",
        when: "Tuesdays, 1.30pm to 3pm",
        where: "St James Church Hall, Church Lane, Weddington CV10 0EY",
        cost: "£2.50 each",
        contact: "024 7634 4553",
        url: record("599/swans-nuneaton-weddington-"),
      },
      {
        name: "The Phoenix Group",
        what: "Large, friendly group with activities, advice, outings and speakers.",
        when: "Tuesdays, 11am to 3pm",
        where: "Ambleside Sports Club, Ambleside Way, Nuneaton CV11 6AT",
        cost: "£4",
        contact:
          "Ask your GP, consultant or another health professional to refer you",
        url: record("608/the-phoenix-group"),
      },
      {
        name: "The Alz Lunch Time Club",
        what: "Support from others in the same position, for people with dementia, carers and ex-carers.",
        when: "3rd Monday of the month, 12pm to 2pm",
        where:
          "Now at Horeston Grange Church, off Camborne Drive, Nuneaton CV11 6GU",
        cost: "£2",
        contact: "024 7632 9692",
        url: record("601/alz-lunch-time-club"),
      },
      {
        name: "Happy Days Community Group",
        what: "Monthly get-together with buffet, activities and entertainment. Bring a friend.",
        when: "3rd Wednesday of the month, 11.30am to 1.30pm",
        where:
          "Johnson Memorial Pavilion, Miners Welfare Park, Bedworth CV12 8JH",
        cost: "£3.50, including buffet",
        contact: "Pat Spacey, 07733 060585 or 19pat49@talktalk.net",
        url: record("635/happy-days-community-group"),
      },
      {
        name: "Singing with Dementia",
        what: "The Nuneaton and Bedworth Dementia Choir. Open to anyone affected by dementia. Run by Volunteer Friends.",
        when: "Thursdays, 11am to 1pm",
        where:
          "Our Lady of the Sacred Heart Parish Hall, Weston Lane, Bulkington CV12 9RU",
        cost: "Small charge",
        contact: "024 7631 5151 or info@volunteerfriends.org.uk",
        url: record("634/singing-with-dementia"),
      },
      {
        name: "Dementia Day Opportunities (Nuneaton)",
        what: "Age UK day service with reminiscence, music and movement, and crafts.",
        when: "Monday to Thursday, 9am to 3pm",
        where: "United Reformed Church, 2 Chapel Street, Nuneaton CV11 5QH",
        cost: "There is a charge",
        contact: "024 7623 1999 or info@ageukcovwarks.org.uk",
        url: record("675/dementia-day-opportunities-nuneaton-age-uk"),
      },
      {
        name: "Memory Café at The Makery",
        what: "Relaxed café with memory games and books.",
        when: "Thursdays, 11am to 1pm",
        where: "The Makery, Abbeygate Shopping Centre, Nuneaton CV11 4EL",
        cost: "Ask when you ring",
        contact: "07894 675947",
        url: record("655/memory-caf-the-makery"),
      },
      {
        name: "Carers Café Group at The Makery",
        what: "Time out for carers. The person you care for can come too.",
        when: "Wednesdays, 11am to 1pm",
        where: "The Makery, Abbeygate Shopping Centre, Nuneaton CV11 4EL",
        cost: "Ask when you ring",
        contact: "07894 675947",
        url: record("654/carers-caf-group-the-makery"),
      },
      {
        name: "Mindful Moments Dementia Café",
        what: "Games and activities, with tea and biscuits.",
        when: "Thursdays, 2pm to 3.30pm",
        where: "Stockingford Community Centre, Haunchwood Road CV10 8DY",
        cost: "Free",
        contact: "Ruth Chauhan, 07974 727223",
        url: record("656/mindful-moments-dementia-caf-"),
      },
      {
        name: "Wembrook Dementia Café",
        what: "Weekend dementia café.",
        when: "Saturdays, 10am to 12pm",
        where:
          "Wembrook Community Centre, Donnithorne Avenue, Nuneaton CV11 4QL",
        cost: "Ask when you ring",
        contact: "Julie, 07835 352582",
        url: record("670/wembrook-dementia-cafe"),
      },
    ],
    more: `The council’s directory also lists day care in Bulkington (The Rainbow Care Group), Oldbury Cottage Care Farm and Making Memories with Dementia.

### No longer listed

- The Memory Lane Café at All Saints Church, Bedworth (closed)
- Dementia Day Opportunities in Bedworth on Tuesdays
- The Friday Dementia Carers Group

Ring Age UK Coventry & Warwickshire on 024 7623 1999 to check what now runs in Bedworth.`,
  },
  {
    slug: "warwick-and-leamington",
    name: "Warwick and Leamington Spa",
    covers: "Including Whitnash",
    intro: southIntro,
    directoryUrl: `${directory}/locations/warwickshire-district/`,
    groups: [
      {
        name: "Warwick Memory Singers",
        what: "Singing led by professional musicians (Armonico Consort), with refreshments. A carer needs to come too.",
        when: "Wednesdays, 1pm to 2.30pm",
        where: "All Saints Church, Vicarage Fields, Warwick CV34 5NL",
        cost: "£5. Carers free",
        contact: "07722 632242 or sriddell@armonico.org.uk",
        url: record("639/warwick-memory-singers"),
      },
      {
        name: "Forget-Me-Not Dementia Drop In",
        what: "Afternoon tea and optional activities.",
        when: "1st and 3rd Tuesday of the month, 1.15pm to 3.15pm",
        where: "Chase Meadow Community Centre, Warwick CV34 6BT",
        cost: "Free. No booking needed",
        contact: "Judy Baker, 07853 374388",
        url: record("603/forget-me-not-dementia-drop-in"),
      },
      {
        name: "The Memory Café Plus",
        what: "Volunteer-run café for people in the early to middle stages of dementia.",
        when: "1st and 3rd Monday of the month, 2pm to 4pm",
        where: "All Saints Church (Emscote), Warwick CV34 5NJ",
        contact: "07507 646030. They will ring you back",
        url: record("606/the-memory-caf-plus-warwick-"),
      },
      {
        name: "Dementia Day Opportunities (Warwick)",
        what: "Age UK day service with reminiscence, music and movement, and crafts.",
        when: "Wednesdays and Fridays, 9am to 3pm",
        where: "St James Court, Weston Close, Warwick CV34 4PD",
        cost: "There is a charge",
        contact: "024 7623 1999",
        url: record("520/dementia-day-opportunities-warwick-age-uk"),
      },
      {
        name: "The Triple Link",
        what: "Dementia café, with help with paperwork.",
        when: "Wednesdays, 11am to 1pm",
        where: "Brunswick Hub, 98–100 Shrubland Street, Leamington CV31 3BD",
        cost: "Free",
        contact: "01926 422123 to book",
        url: record("611/the-triple-link"),
      },
      {
        name: "Memory Lane Café",
        what: "Café and chat for people with memory loss and carers.",
        when: "Wednesdays, 1pm to 3pm",
        where: "The Syndi Centre, Leamington CV31 1PT",
        cost: "Free refreshments",
        contact: "memorycafe@warwick.ac.uk",
        url: record("665/memory-lane-cafe"),
      },
      {
        name: "Rainbow Care Group day care",
        what: "Day club with gentle exercise, quizzes, reminiscence and trips.",
        when: "Monday to Friday",
        where: "Whitnash Sports and Social Club, Heathcote Road CV31 2NF",
        cost: "Ask when you ring",
        contact: "01926 967228",
        url: record(
          "684/dementia-day-care-in-leamington-spa-the-rainbow-care-group-",
        ),
      },
      {
        name: "The Pam Britton Trust for Dementia",
        what: "Local charity supporting people with dementia and carers across south Warwickshire. It runs groups and awareness sessions.",
        when: "Ring to ask what is on",
        where: "53 Cubbington Road, Leamington CV32 7AA",
        contact: "01926 424419",
        url: "https://www.pbrittontrustfordementia.org.uk/",
        linkText: "Visit the Pam Britton Trust website",
      },
    ],
  },
  {
    slug: "kenilworth",
    name: "Kenilworth",
    intro: southIntro,
    directoryUrl: `${directory}/locations/warwickshire-district/`,
    groups: [
      {
        name: "Kenilworth Memory Café",
        what: "Activities and information, run by care professionals.",
        when: "Wednesdays, 10.30am to 12.30pm",
        where: "The Kenilworth Centre, Abbey End CV8 1QJ",
        cost: "£3, with refreshments",
        contact: "01789 204040",
        url: record("680/kenilworth-memory-cafe"),
      },
      {
        name: "The Little Ray of Sunshine",
        what: "Volunteer-run dementia café.",
        when: "3rd Monday of the month, 10.30am to 12pm",
        where: "Kenilworth Youth and Community Centre, Abbey End",
        cost: "Free. Donations welcome",
        contact: "07467 948738",
        url: record("605/the-little-ray-of-sunshine"),
      },
      {
        name: "The Carers Group",
        what: "For carers only. Run by the Pam Britton Trust.",
        when: "1st Saturday of the month, 10.30am to 12pm",
        where: "Waverley Centre, Waverley Road CV8 1JL",
        contact: "07867 698073",
        url: record("621/the-carers-group"),
      },
    ],
  },
  {
    slug: "stratford",
    name: "Stratford-upon-Avon and district",
    covers: "Including Henley-in-Arden, Southam and Kineton",
    intro: southIntro,
    directoryUrl: `${directory}/locations/stratford-district/`,
    groups: [
      {
        name: "Stratford Sporting Memories Club",
        what: "Remembering and chatting about sport.",
        when: "Mondays, 10am to 12pm",
        where: "Stratford Sports Club, Swan’s Nest Lane CV37 7LS",
        cost: "Free",
        contact: "01789 296629",
        url: record("638/stratford-sporting-memories-club"),
      },
      {
        name: "Stratford Café Muse",
        what: "Music café with the Orchestra of the Swan, and a light lunch.",
        when: "2nd Thursday of the month, 11am to 2pm",
        where: "Stratford Methodist Church Hall, Old Town CV37 6BG",
        cost: "Free. You need to book",
        contact: "01926 350028",
        url: record("645/stratford-caf-muse"),
      },
      {
        name: "Café WRAP",
        what: "Reminiscence café with games, seated Tai Chi, music and speakers.",
        when: "Fridays, 2pm to 4pm",
        where: "Swan House, 11 Guild Street CV37 6RE",
        cost: "Ask when you ring",
        contact: "Clare, 01789 261061",
        url: "https://www.reminiscence.org.uk/friday-activity-cafe",
        linkText: "Visit the Café WRAP website",
      },
      {
        name: "Scholars Mews Memory Café",
        what: "Monthly café at a care home.",
        when: "1st Friday of the month, 10.15am to 12.15pm",
        where: "Scholars Lane CV37 6HE",
        cost: "Free refreshments. No booking needed",
        contact: "01789 297589",
        url: record("678/scholars-mews-memory-cafe"),
      },
      {
        name: "Memory Lane Café (Henley)",
        what: "Tea, games, entertainment and speakers.",
        when: "2nd and 4th Tuesday of the month, 2pm to 4pm",
        where: "St Nicholas Church Hall, Henley-in-Arden B95 5JY",
        cost: "Free",
        contact: "Malcolm Aldridge, 07767 354456",
        url: record("633/memory-lane-cafe"),
      },
      {
        name: "Dementia Day Opportunities (Henley)",
        what: "Age UK day service.",
        when: "Tuesdays and Thursdays, 9am to 3pm",
        where: "Dell Court, Cherry Orchard, Henley B95 5FW",
        cost: "There is a charge",
        contact: "024 7623 1999",
        url: record("522/dementia-day-opportunities-henley-in-arden-age-uk"),
      },
      {
        name: "Galanos House Dementia Café",
        what: "Themed afternoons with music, memory and games.",
        when: "Fridays, 2.30pm to 4pm",
        where: "Galanos House, Banbury Road, Southam CV47 2BL",
        cost: "Ask first",
        contact: "Galanos House",
        url: record("677/galanos-house-dementia-cafe"),
      },
      {
        name: "Carers4Carers",
        what: "Support for carers, with a companionship group alongside.",
        when: "4th Friday of the month, 10.30am to 12pm",
        where: "Kineton Village Hall CV35 0LB",
        cost: "Ask when you ring",
        contact: "01926 640203",
        url: record("505/carers4carers"),
      },
    ],
    more: "There are also dementia cafés in Alcester, Bidford, Shipston-on-Stour, Studley, Tysoe, Wellesbourne and at Compton Verney.",
  },
  {
    slug: "coventry",
    name: "Coventry",
    groups: [
      {
        name: "Coventry Dementia Partnership Hub",
        what: "The city’s drop-in centre for people living with dementia and their carers. There are activities such as singing and dancing, and Admiral Nurse sessions. Run by Coventry City Council with Admiral Nurses, Age UK, Alzheimer’s Society, Carers Trust and others.",
        when: "Coffee morning every Wednesday, 10.30am to 12.30pm. Ring to ask about other activities",
        where: "Everdon Road, Holbrooks, Coventry CV6 4FB",
        contact: "07957 429324 or CDPH@coventry.gov.uk",
        url: "https://www.coventry.gov.uk/cdph",
        linkText: "Visit the Hub’s website",
      },
    ],
    more: `### Coventry City Council adult social care

Ring 024 7683 3003 or [visit the council’s care and support pages](https://www.coventry.gov.uk/care-support).

### If someone might go missing

Coventry is covered by West Midlands Police, which has its own [Herbert Protocol form](https://www.westmidlands.police.uk/advice/advice-and-information/missing-person/missing-persons/vulnerable-people-at-risk-of-going-missing/). [Read about the Herbert Protocol](/safety#the-herbert-protocol).`,
  },
  {
    slug: "rugby",
    name: "Rugby",
    directoryUrl: `${directory}/locations/rugby-borough/`,
    groups: [],
  },
  {
    slug: "north-warwickshire",
    name: "North Warwickshire",
    directoryUrl: `${directory}/locations/north-warwickshire/`,
    groups: [],
  },
];
