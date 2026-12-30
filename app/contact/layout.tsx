import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact & Corrections',
  description:
    'Contact NutriDupe to report supplement label updates, pricing corrections, or general inquiries.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
