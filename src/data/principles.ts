export interface Principle {
  title: string;
  body: string;
}

export const principles: Principle[] = [
  {
    title: 'I start from the goal.',
    body: 'I run working sessions with business teams to turn “we want more engagement” into features that can actually be built.',
  },
  {
    title: 'I measure every change.',
    body: 'Each release ships with numbers attached, so the business can see whether it worked.',
  },
  {
    title: 'I stay after launch.',
    body: 'I watch crashes and slow spots, and I coordinate rollouts with vendors and internal teams until things run smoothly.',
  },
];
