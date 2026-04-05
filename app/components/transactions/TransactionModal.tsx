'use client';

import { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Select from '../ui/Select';
import { Transaction, TransactionType } from '../../lib/types';
import { CATEGORIES } from '../../lib/constants';
import { generateId } from '../../lib/utils';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (transaction: Transaction) => void;
  transaction?: Transaction | null;
}

export default function TransactionModal({ isOpen, onClose, onSubmit, transaction }: TransactionModalProps) {
  const isEditing = !!transaction;

  const [form, setForm] = useState<{
    description: string;
    amount: string;
    category: string;
    type: TransactionType;
    date: string;
  }>({
    description: transaction?.description || '',
    amount: transaction?.amount.toString() || '',
    category: transaction?.category || 'Food & Dining',
    type: transaction?.type || 'expense',
    date: transaction?.date || new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const categoryOptions = Object.entries(CATEGORIES).map(([name, { emoji }]) => ({
    value: name,
    label: name,
    icon: emoji,
  }));

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) {
      newErrors.amount = 'Enter a valid positive amount';
    }
    if (!form.date) newErrors.date = 'Date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newTransaction: Transaction = {
      id: transaction?.id || generateId(),
      description: form.description.trim(),
      amount: Math.abs(Number(form.amount)),
      category: form.category,
      type: form.type,
      date: form.date,
    };

    onSubmit(newTransaction);
    onClose();
  };

  const inputClasses = 'w-full px-4 py-2.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] text-sm placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/40 transition-all';
  const labelClasses = 'block text-sm font-medium text-[var(--text-muted)] mb-1.5';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Transaction' : 'Add Transaction'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="txn-description" className={labelClasses}>Description</label>
          <input
            id="txn-description"
            type="text"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={inputClasses}
            placeholder="e.g. Grocery Store"
          />
          {errors.description && <p className="text-xs text-rose-400 mt-1">{errors.description}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="txn-amount" className={labelClasses}>Amount ($)</label>
            <input
              id="txn-amount"
              type="number"
              step="0.01"
              min="0"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className={inputClasses}
              placeholder="0.00"
            />
            {errors.amount && <p className="text-xs text-rose-400 mt-1">{errors.amount}</p>}
          </div>
          <div>
            <label htmlFor="txn-date" className={labelClasses}>Date</label>
            <input
              id="txn-date"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className={inputClasses}
            />
            {errors.date && <p className="text-xs text-rose-400 mt-1">{errors.date}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="txn-type" className={labelClasses}>Type</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setForm({ ...form, type: 'income' })}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer border ${
                form.type === 'income'
                  ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                  : 'bg-[var(--input-bg)] text-[var(--text-muted)] border-[var(--input-border)] hover:bg-[var(--sort-btn-hover)]'
              }`}
            >
              ↗ Income
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, type: 'expense' })}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer border ${
                form.type === 'expense'
                  ? 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                  : 'bg-[var(--input-bg)] text-[var(--text-muted)] border-[var(--input-border)] hover:bg-[var(--sort-btn-hover)]'
              }`}
            >
              ↙ Expense
            </button>
          </div>
        </div>

        <div>
          <label className={labelClasses}>Category</label>
          <Select
            id="txn-category"
            options={categoryOptions}
            value={form.category}
            onChange={(val) => setForm({ ...form, category: val })}
            width="w-full"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" variant="primary" className="flex-1">
            {isEditing ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
