// app/dashboard/directory/page.tsx
'use client';

import { useMemo, useState } from 'react';
import {
  DIAL_PLAN_ENTRIES,
  DIRECTORY_DEPARTMENTS,
  DIRECTORY_STAFF_TOTAL_COUNT,
  INITIAL_DIRECTORY_STAFF,
  INITIAL_EXTERNAL_CONTACTS,
} from '@/data/mockDirectory';
import {
  DirectoryDepartmentRow,
  DirectoryTab,
  ExternalContactItem,
} from '@/types/careconnect';
import { DirectoryToolbar } from '@/components/directory/DirectoryToolbar';
import { StaffDirectoryTable } from '@/components/directory/StaffDirectoryTable';
import { DepartmentsRingGroupsTable } from '@/components/directory/DepartmentsRingGroupsTable';
import { DialPlanTable } from '@/components/directory/DialPlanTable';
import { ExternalContactsTable } from '@/components/directory/ExternalContactsTable';

export default function DirectoryPage() {
  const [activeTab, setActiveTab] = useState<DirectoryTab>('staff');
  const [searchQuery, setSearchQuery] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [contacts, setContacts] = useState<ExternalContactItem[]>(
    INITIAL_EXTERNAL_CONTACTS
  );
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (text: string) => {
    setNotice(text);
    setTimeout(() => {
      setNotice((prev) => (prev === text ? null : prev));
    }, 2500);
  };

  const q = searchQuery.trim().toLowerCase();

  const filteredStaff = useMemo(
    () =>
      INITIAL_DIRECTORY_STAFF.filter(
        (m) =>
          !q ||
          m.name.toLowerCase().includes(q) ||
          m.role.toLowerCase().includes(q) ||
          m.department.toLowerCase().includes(q) ||
          m.ext.toLowerCase().includes(q)
      ),
    [q]
  );

  const totalPages = Math.max(1, Math.ceil(filteredStaff.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedStaff = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredStaff.slice(start, start + pageSize);
  }, [filteredStaff, safePage, pageSize]);

  const filteredDepartments = useMemo(
    () =>
      DIRECTORY_DEPARTMENTS.filter(
        (d) =>
          !q ||
          d.department.toLowerCase().includes(q) ||
          d.floor.toLowerCase().includes(q) ||
          d.ringGroup.includes(q)
      ),
    [q]
  );

  const filteredDialPlan = useMemo(
    () =>
      DIAL_PLAN_ENTRIES.filter(
        (e) =>
          !q ||
          e.dial.toLowerCase().includes(q) ||
          e.routesTo.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredContacts = useMemo(
    () =>
      contacts.filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.organization.toLowerCase().includes(q) ||
          c.number.includes(q) ||
          c.tags.toLowerCase().includes(q)
      ),
    [contacts, q]
  );

  const handleRingGroup = (dept: DirectoryDepartmentRow) => {
    showNotice(`Ringing ${dept.department} ring group (${dept.ringGroup})...`);
  };

  const handleAddContact = () => {
    const created: ExternalContactItem = {
      id: `ec-${Date.now()}`,
      name: 'New External Contact',
      organization: 'Hospital Partner',
      number: '0459000000',
      mobile: 'N/A',
      tags: 'directory',
    };
    setContacts((prev) => [created, ...prev]);
    showNotice('Added placeholder contact row.');
  };

  return (
    <div className="space-y-3">
      <DirectoryToolbar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setPage(1);
        }}
        staffCountLabel={DIRECTORY_STAFF_TOTAL_COUNT}
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setPage(1);
        }}
        onImport={() => showNotice('CSV import ready.')}
        onExport={() => showNotice('Exported external contacts CSV.')}
        onAddContact={handleAddContact}
      />

      {notice && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#1E3A5F]">
          {notice}
        </div>
      )}

      {activeTab === 'staff' && (
        <StaffDirectoryTable
          staff={pagedStaff}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
          page={safePage}
          totalPages={totalPages}
          onPageChange={setPage}
          onCall={(name, ext) => showNotice(`Dialing ${name} (ext ${ext})...`)}
          onMessage={(name) => showNotice(`Opening message thread for ${name}.`)}
        />
      )}

      {activeTab === 'departments' && (
        <DepartmentsRingGroupsTable
          departments={filteredDepartments}
          onRingGroup={handleRingGroup}
        />
      )}

      {activeTab === 'dial-plan' && <DialPlanTable entries={filteredDialPlan} />}

      {activeTab === 'contacts' && (
        <ExternalContactsTable
          contacts={filteredContacts}
          onCall={(c) => showNotice(`Calling ${c.name} (${c.number})...`)}
          onEdit={(c) => showNotice(`Editing ${c.name}.`)}
          onDelete={(id) => {
            setContacts((prev) => prev.filter((item) => item.id !== id));
            showNotice('Contact removed.');
          }}
        />
      )}
    </div>
  );
}