// Single source for personal details and headline numbers.
// Every figure here comes from the CV (public/Adham-ElGazoly-Resume.pdf).

export const profile = {
  name: "Adham El-Gazoly",
  role: "Senior Full-Stack Engineer",
  location: "Cairo, Egypt",
  email: "elgazoly11@gmail.com",
  github: "https://github.com/EL-Gazoly",
  githubHandle: "EL-Gazoly",
  linkedin: "https://www.linkedin.com/in/adham-elgazoly-075385190/",
  // Hosted on Google Drive so the CV can be updated without a redeploy.
  resume:
    "https://drive.google.com/file/d/1o3jWABUtAbPiCtCQQmoIOcRUrHrMMllY/view",
  website: "https://www.adhamelgazoly.com",
  yearsExperience: "5+",
  seeking:
    "Full-stack or frontend roles focused on performance and scalability",
} as const;

// Numbers from the CV (Shopify, Convex, Search Console).
export const turnStats = [
  { value: "47K+", label: "orders kept stable on turnnow.me (Redis, CDN)" },
  { value: "$3.8M", label: "in sales through turnnow.me, with a 300-order, $28K peak day" },
  { value: "91", label: "tables moved onto Convex with zero downtime" },
  { value: "$25", label: "a month for hosting, down from ~$220" },
] as const;

export const impactStats = [
  { value: "5+", label: "years shipping production web apps" },
  { value: "47K+", label: "orders kept stable on turnnow.me" },
  { value: "60%", label: "fewer “where is my order” tickets" },
  { value: "70", label: "staff on Turn Portal, replacing 100 tools and spreadsheets" },
] as const;
