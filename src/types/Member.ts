export interface Member {
  id: string;
  name: string;
  membershipNumber: string;
  joinDate: string;
  totalAmount: number;
  yearsOfMembership: number;
  lastFiveYearsPayments: {
    year: string;
    amount: number;
    status: 'paid' | 'pending' | 'partial';
  }[];
  contactNumber?: string;
  address?: string;
}