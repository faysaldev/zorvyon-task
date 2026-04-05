import { Transaction } from '../lib/types';

export const mockTransactions: Transaction[] = [
  // October 2025
  { id: 'txn_001', date: '2025-10-01', description: 'Monthly Salary', amount: 8500, category: 'Salary', type: 'income' },
  { id: 'txn_002', date: '2025-10-03', description: 'Grocery Store', amount: 156, category: 'Food & Dining', type: 'expense' },
  { id: 'txn_003', date: '2025-10-05', description: 'Electric Bill', amount: 120, category: 'Bills & Utilities', type: 'expense' },
  { id: 'txn_004', date: '2025-10-07', description: 'Gas Station', amount: 65, category: 'Transportation', type: 'expense' },
  { id: 'txn_005', date: '2025-10-08', description: 'Freelance Web Project', amount: 2200, category: 'Freelance', type: 'income' },
  { id: 'txn_006', date: '2025-10-10', description: 'Netflix Subscription', amount: 15, category: 'Subscriptions', type: 'expense' },
  { id: 'txn_007', date: '2025-10-12', description: 'Rent Payment', amount: 1800, category: 'Rent', type: 'expense' },
  { id: 'txn_008', date: '2025-10-14', description: 'Restaurant Dinner', amount: 85, category: 'Food & Dining', type: 'expense' },
  { id: 'txn_009', date: '2025-10-16', description: 'Online Course', amount: 49, category: 'Education', type: 'expense' },
  { id: 'txn_010', date: '2025-10-20', description: 'Movie Tickets', amount: 32, category: 'Entertainment', type: 'expense' },

  // November 2025
  { id: 'txn_011', date: '2025-11-01', description: 'Monthly Salary', amount: 8500, category: 'Salary', type: 'income' },
  { id: 'txn_012', date: '2025-11-02', description: 'Grocery Store', amount: 178, category: 'Food & Dining', type: 'expense' },
  { id: 'txn_013', date: '2025-11-04', description: 'Internet Bill', amount: 75, category: 'Bills & Utilities', type: 'expense' },
  { id: 'txn_014', date: '2025-11-06', description: 'Uber Rides', amount: 48, category: 'Transportation', type: 'expense' },
  { id: 'txn_015', date: '2025-11-08', description: 'Spotify Premium', amount: 12, category: 'Subscriptions', type: 'expense' },
  { id: 'txn_016', date: '2025-11-10', description: 'Stock Dividend', amount: 340, category: 'Investments', type: 'income' },
  { id: 'txn_017', date: '2025-11-12', description: 'Rent Payment', amount: 1800, category: 'Rent', type: 'expense' },
  { id: 'txn_018', date: '2025-11-15', description: 'New Jacket', amount: 189, category: 'Shopping', type: 'expense' },
  { id: 'txn_019', date: '2025-11-18', description: 'Dentist Visit', amount: 250, category: 'Healthcare', type: 'expense' },
  { id: 'txn_020', date: '2025-11-22', description: 'Concert Tickets', amount: 95, category: 'Entertainment', type: 'expense' },

  // December 2025
  { id: 'txn_021', date: '2025-12-01', description: 'Monthly Salary', amount: 8500, category: 'Salary', type: 'income' },
  { id: 'txn_022', date: '2025-12-03', description: 'Freelance Design Work', amount: 1500, category: 'Freelance', type: 'income' },
  { id: 'txn_023', date: '2025-12-05', description: 'Grocery Store', amount: 210, category: 'Food & Dining', type: 'expense' },
  { id: 'txn_024', date: '2025-12-07', description: 'Electric Bill', amount: 145, category: 'Bills & Utilities', type: 'expense' },
  { id: 'txn_025', date: '2025-12-08', description: 'Holiday Shopping', amount: 520, category: 'Shopping', type: 'expense' },
  { id: 'txn_026', date: '2025-12-10', description: 'Rent Payment', amount: 1800, category: 'Rent', type: 'expense' },
  { id: 'txn_027', date: '2025-12-12', description: 'Car Insurance', amount: 180, category: 'Transportation', type: 'expense' },
  { id: 'txn_028', date: '2025-12-15', description: 'Christmas Dinner', amount: 135, category: 'Food & Dining', type: 'expense' },
  { id: 'txn_029', date: '2025-12-20', description: 'Year-end Bonus', amount: 3000, category: 'Salary', type: 'income' },
  { id: 'txn_030', date: '2025-12-25', description: 'Gift for Family', amount: 310, category: 'Shopping', type: 'expense' },

  // January 2026
  { id: 'txn_031', date: '2026-01-01', description: 'Monthly Salary', amount: 9000, category: 'Salary', type: 'income' },
  { id: 'txn_032', date: '2026-01-03', description: 'Grocery Store', amount: 165, category: 'Food & Dining', type: 'expense' },
  { id: 'txn_033', date: '2026-01-05', description: 'Gym Membership', amount: 50, category: 'Healthcare', type: 'expense' },
  { id: 'txn_034', date: '2026-01-07', description: 'Gas Station', amount: 55, category: 'Transportation', type: 'expense' },
  { id: 'txn_035', date: '2026-01-10', description: 'Rent Payment', amount: 1800, category: 'Rent', type: 'expense' },
  { id: 'txn_036', date: '2026-01-12', description: 'AWS Hosting', amount: 35, category: 'Subscriptions', type: 'expense' },
  { id: 'txn_037', date: '2026-01-15', description: 'Freelance Consulting', amount: 1800, category: 'Freelance', type: 'income' },
  { id: 'txn_038', date: '2026-01-18', description: 'Winter Coat', amount: 275, category: 'Shopping', type: 'expense' },
  { id: 'txn_039', date: '2026-01-20', description: 'Book Purchase', amount: 28, category: 'Education', type: 'expense' },
  { id: 'txn_040', date: '2026-01-25', description: 'Water Bill', amount: 45, category: 'Bills & Utilities', type: 'expense' },

  // February 2026
  { id: 'txn_041', date: '2026-02-01', description: 'Monthly Salary', amount: 9000, category: 'Salary', type: 'income' },
  { id: 'txn_042', date: '2026-02-03', description: 'Valentine Dinner', amount: 120, category: 'Food & Dining', type: 'expense' },
  { id: 'txn_043', date: '2026-02-05', description: 'Phone Bill', amount: 65, category: 'Bills & Utilities', type: 'expense' },
  { id: 'txn_044', date: '2026-02-07', description: 'Uber Rides', amount: 38, category: 'Transportation', type: 'expense' },
  { id: 'txn_045', date: '2026-02-10', description: 'Rent Payment', amount: 1800, category: 'Rent', type: 'expense' },
  { id: 'txn_046', date: '2026-02-12', description: 'Stock Dividend', amount: 425, category: 'Investments', type: 'income' },
  { id: 'txn_047', date: '2026-02-15', description: 'Grocery Store', amount: 195, category: 'Food & Dining', type: 'expense' },
  { id: 'txn_048', date: '2026-02-18', description: 'Eye Exam', amount: 150, category: 'Healthcare', type: 'expense' },
  { id: 'txn_049', date: '2026-02-20', description: 'Gaming Console', amount: 499, category: 'Entertainment', type: 'expense' },
  { id: 'txn_050', date: '2026-02-25', description: 'Cloud Storage', amount: 10, category: 'Subscriptions', type: 'expense' },

  // March 2026
  { id: 'txn_051', date: '2026-03-01', description: 'Monthly Salary', amount: 9000, category: 'Salary', type: 'income' },
  { id: 'txn_052', date: '2026-03-03', description: 'Grocery Store', amount: 188, category: 'Food & Dining', type: 'expense' },
  { id: 'txn_053', date: '2026-03-05', description: 'Electric Bill', amount: 110, category: 'Bills & Utilities', type: 'expense' },
  { id: 'txn_054', date: '2026-03-07', description: 'Gas Station', amount: 72, category: 'Transportation', type: 'expense' },
  { id: 'txn_055', date: '2026-03-10', description: 'Rent Payment', amount: 1800, category: 'Rent', type: 'expense' },
  { id: 'txn_056', date: '2026-03-12', description: 'Freelance App Dev', amount: 3200, category: 'Freelance', type: 'income' },
  { id: 'txn_057', date: '2026-03-15', description: 'New Sneakers', amount: 165, category: 'Shopping', type: 'expense' },
  { id: 'txn_058', date: '2026-03-18', description: 'Streaming Bundle', amount: 25, category: 'Subscriptions', type: 'expense' },
  { id: 'txn_059', date: '2026-03-22', description: 'Coding Workshop', amount: 199, category: 'Education', type: 'expense' },
  { id: 'txn_060', date: '2026-03-28', description: 'Takeout Food', amount: 42, category: 'Food & Dining', type: 'expense' },
];
