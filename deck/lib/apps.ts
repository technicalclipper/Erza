/** Fictional apps, the same set the demo video uses. */
export type AppId = 'chatly' | 'cartly' | 'munch' | 'loop' | 'teamly' | 'northstar' | 'newsly';

export const APPS: Record<AppId, {name: string; color: string}> = {
  chatly: {name: 'Chatly', color: '#4F8BFF'},
  cartly: {name: 'Cartly', color: '#F5A524'},
  munch: {name: 'Munch', color: '#4FB548'},
  loop: {name: 'Loop', color: '#E0459B'},
  teamly: {name: 'Teamly', color: '#14A89A'},
  northstar: {name: 'Northstar Bank', color: '#2647A8'},
  newsly: {name: 'Newsly', color: '#6B7489'},
};

export type Outcome = 'priority' | 'silent' | 'muted';

export const OUTCOME_LABEL: Record<Outcome, string> = {
  priority: 'Priority alert',
  silent: 'Delivered silently',
  muted: 'Muted',
};
