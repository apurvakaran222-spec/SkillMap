export interface Career {
  id: string;
  title: string;
  description: string;
  salaryMin: string;
  salaryMax: string;
  difficulty: "Easy" | "Medium" | "Hard";
  whatIsIt: string; // What does this person actually do day to day? Conversational English.
  roadmap: string[]; // Step 1 -> Step 2 -> Step 3 -> Step 4
  timeNeeded: string; // Time to get started / learn
  fresherSalary: string; // Fresher salary range in INR
  threeYearsSalary: string; // 3 years experience salary range in INR
  fiveYearsSalary: string; // 5+ years experience salary range in INR
  freelancePotential: string; // Yes/No + range details
  freeResourceName: string; // Real, free resource name
  freeResourceUrl: string; // Real, free resource URL link
  indianExample: string; // Real Indian personality with brief journey line
  parentModeText: string; // Custom highly reassuring translation text
  associatedSkills: string[]; // Skill IDs for combinations
}

export interface Skill {
  id: string;
  name: string;
  emoji: string;
  careers: Career[];
}
