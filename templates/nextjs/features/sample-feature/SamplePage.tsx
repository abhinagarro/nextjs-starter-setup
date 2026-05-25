'use client';

import styles from './SamplePage.module.scss';

import { Button } from '@/components/atoms/Button';

import { SamplePageProps } from './SamplePage.types';

export const SamplePage = ({
  title = 'Sample Feature Page',
}: SamplePageProps) => {
  return (
    <div className={styles.container}>
      <h1>{title}</h1>

      <Button label='Enterprise Button' />
    </div>
  );
};