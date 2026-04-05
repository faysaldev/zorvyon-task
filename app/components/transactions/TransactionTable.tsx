'use client';

import { useState } from 'react';
import { useApp } from '../providers/AppProvider';
import { formatDate, formatCurrencyDetailed, downloadCSV, downloadJSON } from '../../lib/utils';
import { CATEGORIES, ITEMS_PER_PAGE } from '../../lib/constants';
import { Transaction } from '../../lib/types';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import TransactionFilters from './TransactionFilters';
import TransactionModal from './TransactionModal';
import EmptyState from './EmptyState';

export default function TransactionTable() {
  const { state, dispatch, filteredTransactions, isAdmin } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);
  const startIndex = (state.currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleAddOrEdit = (transaction: Transaction) => {
    if (editingTransaction) {
      dispatch({ type: 'EDIT_TRANSACTION', payload: transaction });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
    }
    setEditingTransaction(null);
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    setDeleteConfirm(null);
  };

  const openEditModal = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setModalOpen(true);
  };

  const openAddModal = () => {
    setEditingTransaction(null);
    setModalOpen(true);
  };

  return (
    <div className="space-y-5 animate-slide-up">
      {/* Header + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Transactions</h2>
          <p className="text-sm text-[var(--text-muted)]">{filteredTransactions.length} total records</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Export */}
          <div className="relative group">
            <Button variant="secondary" size="sm" onClick={() => downloadCSV(filteredTransactions)}>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              CSV
            </Button>
          </div>
          <Button variant="secondary" size="sm" onClick={() => downloadJSON(filteredTransactions)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            JSON
          </Button>

          {isAdmin && (
            <Button variant="primary" size="sm" onClick={openAddModal}>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add New
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <TransactionFilters />

      {/* Table */}
      <Card padding="sm" className="overflow-hidden">
        {paginatedTransactions.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--divider)]">
                    <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider px-4 py-3">Date</th>
                    <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider px-4 py-3">Description</th>
                    <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider px-4 py-3">Category</th>
                    <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider px-4 py-3">Type</th>
                    <th className="text-right text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider px-4 py-3">Amount</th>
                    {isAdmin && (
                      <th className="text-right text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider px-4 py-3">Actions</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--divider)]">
                  {paginatedTransactions.map((txn) => {
                    const catInfo = (CATEGORIES as Record<string, { color: string; emoji: string }>)[txn.category];
                    return (
                      <tr key={txn.id} className="hover:bg-[var(--hover-row)] transition-colors group">
                        <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] whitespace-nowrap">{formatDate(txn.date)}</td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0"
                              style={{ backgroundColor: `${catInfo?.color || '#94a3b8'}15` }}
                            >
                              {catInfo?.emoji || '📌'}
                            </div>
                            <span className="text-sm font-medium text-[var(--text-primary)] truncate">{txn.description}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <Badge variant="category" category={txn.category}>{txn.category}</Badge>
                        </td>
                        <td className="px-4 py-3.5">
                          <Badge variant={txn.type}>{txn.type === 'income' ? '↗ Income' : '↙ Expense'}</Badge>
                        </td>
                        <td className={`px-4 py-3.5 text-sm font-semibold text-right whitespace-nowrap ${
                          txn.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                        }`}>
                          {txn.type === 'income' ? '+' : '-'}{formatCurrencyDetailed(txn.amount)}
                        </td>
                        {isAdmin && (
                          <td className="px-4 py-3.5 text-right">
                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => openEditModal(txn)}
                                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-violet-400 hover:bg-violet-500/10 transition-all cursor-pointer"
                                title="Edit transaction"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                </svg>
                              </button>
                              {deleteConfirm === txn.id ? (
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() => handleDelete(txn.id)}
                                    className="px-2 py-1 rounded-lg text-xs bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 transition-all cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    onClick={() => setDeleteConfirm(null)}
                                    className="px-2 py-1 rounded-lg text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setDeleteConfirm(txn.id)}
                                  className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-400 hover:bg-rose-500/10 transition-all cursor-pointer"
                                  title="Delete transaction"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                  </svg>
                                </button>
                              )}
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden divide-y divide-[var(--divider)]">
              {paginatedTransactions.map((txn) => {
                const catInfo = (CATEGORIES as Record<string, { color: string; emoji: string }>)[txn.category];
                return (
                  <div key={txn.id} className="px-4 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-base shrink-0"
                          style={{ backgroundColor: `${catInfo?.color || '#94a3b8'}15` }}
                        >
                          {catInfo?.emoji || '📌'}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[var(--text-primary)] truncate">{txn.description}</p>
                          <p className="text-xs text-[var(--text-muted)] mt-0.5">{formatDate(txn.date)} · {txn.category}</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className={`text-sm font-semibold ${txn.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {txn.type === 'income' ? '+' : '-'}{formatCurrencyDetailed(txn.amount)}
                        </p>
                        <Badge variant={txn.type} className="mt-1">{txn.type}</Badge>
                      </div>
                    </div>
                    {isAdmin && (
                      <div className="flex items-center gap-2 mt-3 pl-13">
                        <button
                          onClick={() => openEditModal(txn)}
                          className="text-xs text-violet-400 hover:text-violet-300 transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <span className="text-[var(--text-muted)]">·</span>
                        {deleteConfirm === txn.id ? (
                          <>
                            <button
                              onClick={() => handleDelete(txn.id)}
                              className="text-xs text-rose-400 font-medium cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                            <span className="text-[var(--text-muted)]">·</span>
                            <button
                              onClick={() => setDeleteConfirm(null)}
                              className="text-xs text-[var(--text-muted)] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirm(txn.id)}
                            className="text-xs text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-1">
          <p className="text-sm text-[var(--text-muted)]">
            Showing {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredTransactions.length)} of {filteredTransactions.length}
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => dispatch({ type: 'SET_PAGE', payload: state.currentPage - 1 })}
              disabled={state.currentPage <= 1}
            >
              ←
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => dispatch({ type: 'SET_PAGE', payload: page })}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                  page === state.currentPage
                    ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--pagination-hover)]'
                }`}
              >
                {page}
              </button>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => dispatch({ type: 'SET_PAGE', payload: state.currentPage + 1 })}
              disabled={state.currentPage >= totalPages}
            >
              →
            </Button>
          </div>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <TransactionModal
          isOpen={modalOpen}
          onClose={() => {
            setModalOpen(false);
            setEditingTransaction(null);
          }}
          onSubmit={handleAddOrEdit}
          transaction={editingTransaction}
        />
      )}
    </div>
  );
}
