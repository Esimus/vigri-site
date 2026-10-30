import type { Metadata } from 'next';
import { Suspense } from 'react';
import StoryClient from './StoryClient';

export const metadata: Metadata = {
  title: 'VIGRI — Tallinn 1980',
};

export default function Page() {
  return <Suspense fallback={null}><StoryClient /></Suspense>;
}
