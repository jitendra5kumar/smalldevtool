export type ResumeEntry = { title: string; place: string; dates: string; details: string };
export type Resume = {
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  links: string;
  summary: string;
  experience: ResumeEntry[];
  education: ResumeEntry[];
  skills: string;
  extraTitle: string;
  extra: string;
  paper: "A4" | "Letter";
};

export const emptyEntry: ResumeEntry = { title: "", place: "", dates: "", details: "" };
export const emptyResume: Resume = {
  name: "", headline: "", email: "", phone: "", location: "", links: "", summary: "",
  experience: [emptyEntry], education: [emptyEntry], skills: "", extraTitle: "Projects", extra: "", paper: "A4"
};
