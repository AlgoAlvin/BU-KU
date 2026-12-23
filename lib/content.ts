// Edit this file to change the site's text. Replace anything marked "Replace" with your own story.
export const site = {
  title: "A Bearcat's Guide to Studying Abroad in South Korea",
  author: "Alvin Lai",
  email: "alai2@binghamton.edu",
  hostUniversity: "Korea University",
  tagline: "How I studied abroad in South Korea as a Binghamton student, and how you can too.",
};

export type Page = { slug: string; title: string; summary: string; body: string[] };
export type Section = { slug: string; title: string; blurb: string; pages: Page[] };

export const sections: Section[] = [
  {
    slug: "apply",
    title: "Apply",
    blurb: "From first email to plane ticket, in the order it happens.",
    pages: [
      { slug: "timeline", title: "Timeline", summary: "What to do and when, starting a year out.",
        body: [
          "Start about 8 months before you want to leave to be conservative. Confirm with the study abroad office first, because they have their own deadlines for their programs.",
          "To preface, I studied abroad in the Spring 2026 semester, so I thought about applying in the summer of 2025 and started it around mid-July. Check when the program's application opens and closes, it might vary per semester/year.",
        ] },
      { slug: "essays", title: "Essays", summary: "How I approached the application essays.",
        body: [
          "Replace this with what you wrote about, how many drafts it took, and who read them. Concrete stories beat general statements about wanting to experience a new culture.",
        ] },
      { slug: "visa", title: "Visa", summary: "The student visa steps and paperwork.",
        body: [
          "Most students need a Korean student visa before arriving. Always confirm current requirements with the Korean consulate and your host university, since rules change.",
          "Replace this with the documents you gathered and how long each step took you.",
        ] },
      { slug: "gilman", title: "Gilman Scholarship", summary: "Applying for the Gilman and planning a service project.",
        body: [
          "The Gilman Scholarship helps students who might not otherwise study abroad. Read the official requirements at gilmanscholarship.org before you plan anything.",
          "Replace this with your Gilman application story, including your service project idea, which is this website.",
        ] },
    ],
  },
  {
    slug: "financials",
    title: "Financials",
    blurb: "What it really costs, and how I paid for it.",
    pages: [
      { slug: "budget", title: "Budget calculator", summary: "Estimate your costs and see what is left to cover.",
        body: ["Use the calculator below with your own numbers. The defaults are examples only, so replace them with real quotes for flights, housing, and food."] },
      { slug: "scholarships", title: "Scholarships", summary: "Funding sources to look into.",
        body: [
          "Look at the Gilman Scholarship, scholarships offered through Binghamton, and any your host university offers to exchange students.",
          "Replace this with the awards you applied for, the ones you won, and what you would do differently.",
        ] },
      { slug: "saving-tips", title: "Saving tips", summary: "Ways to stretch your money in Korea.",
        body: [
          "Replace this with your real tips: cheap campus meals, transit cards, phone plans, and what you wish you had skipped buying.",
        ] },
    ],
  },
  {
    slug: "student-life",
    title: "Student Life",
    blurb: "Classes, housing, and clubs at a Korean university.",
    pages: [
      { slug: "classes", title: "Classes", summary: "Course registration, credit transfer, and workload.",
        body: [
          "Meet with your Binghamton advisor before you leave so you know which courses will transfer for credit.",
          "Replace this with how registration worked, what classes you took, and how grading felt different.",
        ] },
      { slug: "housing", title: "Housing", summary: "Dorms, goshiwon, and apartments.",
        body: ["Replace this with where you lived, what it cost per month, and how you found it."] },
      { slug: "clubs", title: "Clubs and friends", summary: "Meeting people outside the exchange bubble.",
        body: ["Replace this with the clubs you joined and how you made Korean friends."] },
    ],
  },
  {
    slug: "korea",
    title: "Korea",
    blurb: "Everyday life outside the classroom.",
    pages: [
      { slug: "food", title: "Food", summary: "What to eat and how to order.", body: ["Replace this with your favorite spots, what you cooked, and dietary tips."] },
      { slug: "transit", title: "Transit", summary: "Subways, buses, and getting around.", body: ["Replace this with how you paid for transit, the apps you used, and tips for first-timers."] },
      { slug: "culture", title: "Culture", summary: "Customs, etiquette, and culture shock.", body: ["Replace this with the things that surprised you and how you adjusted."] },
      { slug: "travel", title: "Travel", summary: "Weekend trips and longer breaks.", body: ["Replace this with the places you visited, how you got there, and what it cost."] },
    ],
  },
];

export const faq = [
  { q: "Can I afford it?", a: "Often more than you think. Study abroad costs can be close to a normal semester, and scholarships like the Gilman exist for exactly this reason. Use the budget calculator to see your own numbers." },
  { q: "Do I need to speak Korean?", a: "Not to apply. Many programs teach in English, but learning basic Korean makes daily life much easier. Replace this with your own experience." },
  { q: "Will I fall behind on credits?", a: "Plan with your advisor before you go and get course approvals in writing. Replace this with how your credits transferred." },
  { q: "What if I am nervous about going alone?", a: "Most exchange students feel this way. Replace this with how you handled the first week." },
];

export const checklist = [
  "Meet with the Binghamton study abroad office",
  "Meet with your academic advisor about credit transfer",
  "Check your passport expiration date",
  "Draft and revise application essays",
  "Request recommendation letters",
  "Apply for the Gilman Scholarship and other funding",
  "Gather visa documents and apply",
  "Arrange housing and insurance",
  "Book flights",
  "Tell your bank and phone carrier you are leaving",
];
