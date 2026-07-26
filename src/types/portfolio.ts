export type TimelineItem = {
  title: string;
  organization: string;
  period: string;
  detail?: string;
  tags?: string[];
};

export type Project = {
  title: string;
  date: string;
  description: string;
  tags: string[];
};

export type ContactLink = {
  label: string;
  value: string;
  href: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};
