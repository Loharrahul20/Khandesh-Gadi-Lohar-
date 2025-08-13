import { Member } from '../types/Member';

// Sample data - replace this with your actual Excel data
export const members: Member[] = [
  {
    id: '1',
    name: 'राजेश कुमार लोहार',
    membershipNumber: 'KGL001',
    joinDate: '2015-04-15',
    totalAmount: 25000,
    yearsOfMembership: 9,
    lastFiveYearsPayments: [
      { year: '2024', amount: 3000, status: 'paid' },
      { year: '2023', amount: 2800, status: 'paid' },
      { year: '2022', amount: 2500, status: 'paid' },
      { year: '2021', amount: 2200, status: 'paid' },
      { year: '2020', amount: 2000, status: 'paid' },
    ],
    contactNumber: '+91 9876543210',
    address: 'पुणे, महाराष्ट्र'
  },
  {
    id: '2',
    name: 'सुनील विष्णू लोहार',
    membershipNumber: 'KGL002',
    joinDate: '2018-08-22',
    totalAmount: 18500,
    yearsOfMembership: 6,
    lastFiveYearsPayments: [
      { year: '2024', amount: 3200, status: 'pending' },
      { year: '2023', amount: 3000, status: 'paid' },
      { year: '2022', amount: 2800, status: 'paid' },
      { year: '2021', amount: 2500, status: 'paid' },
      { year: '2020', amount: 2300, status: 'paid' },
    ],
    contactNumber: '+91 9876543211',
    address: 'पुणे, महाराष्ट्र'
  },
  {
    id: '3',
    name: 'अनिल रामचंद्र लोहार',
    membershipNumber: 'KGL003',
    joinDate: '2012-01-10',
    totalAmount: 35000,
    yearsOfMembership: 12,
    lastFiveYearsPayments: [
      { year: '2024', amount: 3500, status: 'paid' },
      { year: '2023', amount: 3200, status: 'paid' },
      { year: '2022', amount: 3000, status: 'paid' },
      { year: '2021', amount: 2800, status: 'partial' },
      { year: '2020', amount: 2500, status: 'paid' },
    ],
    contactNumber: '+91 9876543212',
    address: 'पुणे, महाराष्ट्र'
  },
  {
    id: '4',
    name: 'प्रकाश गणेश लोहार',
    membershipNumber: 'KGL004',
    joinDate: '2020-03-05',
    totalAmount: 12000,
    yearsOfMembership: 4,
    lastFiveYearsPayments: [
      { year: '2024', amount: 3000, status: 'paid' },
      { year: '2023', amount: 2800, status: 'paid' },
      { year: '2022', amount: 2500, status: 'paid' },
      { year: '2021', amount: 2200, status: 'paid' },
      { year: '2020', amount: 1500, status: 'paid' },
    ],
    contactNumber: '+91 9876543213',
    address: 'पुणे, महाराष्ट्र'
  },
  {
    id: '5',
    name: 'विकास संजय लोहार',
    membershipNumber: 'KGL005',
    joinDate: '2016-11-18',
    totalAmount: 22000,
    yearsOfMembership: 8,
    lastFiveYearsPayments: [
      { year: '2024', amount: 3100, status: 'pending' },
      { year: '2023', amount: 2900, status: 'paid' },
      { year: '2022', amount: 2700, status: 'paid' },
      { year: '2021', amount: 2400, status: 'paid' },
      { year: '2020', amount: 2100, status: 'paid' },
    ],
    contactNumber: '+91 9876543214',
    address: 'पुणे, महाराष्ट्र'
  }
];