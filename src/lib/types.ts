export type BusinessDetails = {
  industry: string;
  targetAudience: string;
  brandVoice: string;
};

export type MarketingIdea = {
  title: string;
  description: string;
  hashtags: string[];
};

export type DailyPlan = {
  day: number;
  postIdea: string;
  formatType: 'Text' | 'Image' | 'Video' | 'Reel';
  engagementGoal: string;
};

export type CampaignPlan = {
  days: DailyPlan[];
};

export type AdCopy = {
  adHeadline: string;
  adCopy: string;
  emailSubject: string;
  emailBody: string;
};
