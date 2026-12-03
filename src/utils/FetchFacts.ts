import { sanityClient } from "./SanityClient";

export type Facts = {
  /** ISO date that years of experience are counted from. */
  careerStartDate: string;
  headline: string;
  currentRole: string;
  basedIn: string;
  email: string;
  githubUsername: string;
  linkedinUsername: string;
  xUsername: string;
  mediumUsername: string;
};

const FACTS_QUERY = `*[_id == "factSheet"][0] {
  careerStartDate,
  headline,
  currentRole,
  basedIn,
  email,
  githubUsername,
  linkedinUsername,
  xUsername,
  mediumUsername
}`;

const fetchFacts = async () => {
  const facts = await sanityClient.fetch<Facts | null>(FACTS_QUERY);
  if (!facts) {
    throw new Error("[sanity] the factSheet document is not published");
  }
  return {
    ...facts,
    emailUrl: `mailto:${facts.email}`,
    githubUrl: `https://github.com/${facts.githubUsername}`,
    linkedinUrl: `https://www.linkedin.com/in/${facts.linkedinUsername}/`,
    xUrl: `https://x.com/${facts.xUsername}`,
    mediumUrl: `https://medium.com/@${facts.mediumUsername}`,
  };
};

export default fetchFacts;
