// Single source for personal details and headline numbers.
// Every figure here comes from the CV (public/Adham-ElGazoly-Resume.pdf).

export const profile = {
  name: "Adham El-Gazoly",
  role: "Full-Stack Developer",
  location: "Cairo, Egypt",
  email: "elgazoly11@gmail.com",
  github: "https://github.com/EL-Gazoly",
  githubHandle: "EL-Gazoly",
  linkedin: "https://www.linkedin.com/in/adham-elgazoly-075385190/",
  // Hosted on Google Drive so the CV can be updated without a redeploy.
  resume:
    "https://drive.google.com/file/d/1o3jWABUtAbPiCtCQQmoIOcRUrHrMMllY/view",
  website: "https://www.adhamelgazoly.com",
  yearsExperience: "4+",
  seeking:
    "Full-stack or frontend roles focused on performance and scalability",
} as const;

export const impactStats = [
  { value: "4+", label: "years shipping production web apps" },
  { value: "30%", label: "faster loads on Next.js storefronts" },
  { value: "40%", label: "less time spent resolving bugs" },
  { value: "500+", label: "orders a day after scaling the stack nationwide" },
] as const;
