// components/directory/ExternalContactsTable.tsx
'use client';

import { Phone, Trash2 } from 'lucide-react';
import { ExternalContactItem } from '@/types/directory';

interface ExternalContactsTableProps {
  contacts: ExternalContactItem[];
  onCall: (contact: ExternalContactItem) => void;
  onEdit: (contact: ExternalContactItem) => void;
  onDelete: (id: string) => void;
}

export function ExternalContactsTable({
  contacts,
  onCall,
  onEdit,
  onDelete,
}: ExternalContactsTableProps) {
  return (
    <section className="flex h-[30rem] flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="card-scroll flex-1 overflow-auto">
        <table className="w-full min-w-[700px] border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-slate-50/95">
            <tr className="border-b border-slate-200 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              <th className="px-3 py-2.5">Name</th>
              <th className="px-3 py-2.5">Organisation</th>
              <th className="px-3 py-2.5">Number</th>
              <th className="px-3 py-2.5">Mobile</th>
              <th className="px-3 py-2.5">Tags</th>
              <th className="px-3 py-2.5 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {contacts.map((contact) => (
              <tr key={contact.id} className="hover:bg-slate-50/60">
                <td className="px-3 py-3 font-bold text-brand-navy">
                  <span className="inline-flex items-center gap-2">
                    <span>{contact.name}</span>
                    {contact.vip && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-700 uppercase">
                        VIP
                      </span>
                    )}
                  </span>
                </td>
                <td className="px-3 py-3 text-slate-700">
                  {contact.organization}
                </td>
                <td className="px-3 py-3 text-slate-700 tabular-nums">
                  {contact.number}
                </td>
                <td className="px-3 py-3 text-slate-500">{contact.mobile}</td>
                <td className="px-3 py-3 text-slate-600">{contact.tags}</td>
                <td className="px-3 py-3 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onCall(contact)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-navy transition hover:bg-slate-50"
                    >
                      <Phone className="h-3 w-3 text-slate-500" />
                      <span>Call</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(contact)}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-navy transition hover:bg-slate-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(contact.id)}
                      aria-label={`Delete ${contact.name}`}
                      className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}