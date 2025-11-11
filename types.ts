
export interface Participant {
  id: string;
  username: string;
  phone: string;
  email: string;
  accountNumber: string;
  platform: 'MT4' | 'MT5';
  investorPassword: string;
  isPaid: boolean;
  registrationDate: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  gain: number;
}

export interface User extends Omit<Participant, 'isPaid' | 'registrationDate'> {
  // We might extend this later if user-specific profile data is needed
}
