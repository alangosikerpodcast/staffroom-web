// The agents that a job search can have. The first four start with it; the others are added when the person wants them. The same list on the server and on every screen.
export const KIT = [
  { k: 'job-finder', name: 'Job finder', role: 'research', trade: 'openings', job: 'Finds open roles that fit and leaves out the rest' },
  { k: 'applications', name: 'Applications', role: 'operations', trade: 'applying', job: 'Prepares the CV and the letter for each role you choose' },
  { k: 'introductions', name: 'Introductions', role: 'sales', trade: 'intro', job: 'Finds who is hiring and prepares a message for them' },
  { k: 'interview-prep', name: 'Interview prep', role: 'support', trade: 'interviews', job: 'Prepares each interview and follows up after it' },
  { k: 'second-search', name: 'Second job finder', role: 'research', trade: 'openings', job: 'Runs another search next to the main one', focus: 'Part-time roles in Madrid' },
  { k: 'recruiters', name: 'Recruiters', role: 'recruiting', trade: 'network', job: 'Finds recruiters who fill this role and prepares your introduction' },
  { k: 'freelance-projects', name: 'Freelance projects', role: 'sales', trade: 'gigs', job: 'Finds paid projects while you search and prepares each proposal' },
  { k: 'public-profile', name: 'Public profile', role: 'marketing', trade: 'presence', job: 'Improves what employers see when they look you up' },
  { k: 'skills-plan', name: 'Skills plan', role: 'operations', trade: 'learning', job: 'Turns what these roles ask for into short weekly practice' },
  { k: 'offers-and-pay', name: 'Offers and pay', role: 'collections', trade: 'offers', job: 'Compares offers with the market and prepares your answer' }];
export const FIRST = KIT.slice(0, 4).map(x => x.k), kit = k => KIT.find(x => x.k === k);
