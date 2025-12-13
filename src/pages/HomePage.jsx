import React from 'react';
import { Layout } from '@/components/Layout';
import { Hero } from '@/components/Hero';
import { TutorialGrid } from '@/components/TutorialGrid';
import tutorialsData from '@/data/tutorials.json';

export function HomePage() {
  return (
    <Layout>
      <Hero />
      <TutorialGrid tutorials={tutorialsData} />
    </Layout>
  );
}
