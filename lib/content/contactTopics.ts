/** Topics people can pick on the contact form. */
export const contactTopics = {
  general: "General Inquiry",
  partnerships: "Partnerships",
  media: "Media & Press",
  support: "Support",
} as const;

export type ContactTopic = keyof typeof contactTopics;
export const contactTopicKeys = Object.keys(contactTopics) as [ContactTopic, ...ContactTopic[]];
