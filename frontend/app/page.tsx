// app/page.tsx
import { redirect } from 'next/navigation';

// This page only redirects, so there is no UI for Next's instant-navigation check to validate.
export const instant = false;

export default function RootPage() {
  redirect('/dashboard/command-center');
}
