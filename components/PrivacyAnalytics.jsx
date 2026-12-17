'use client';

import { Analytics } from '@vercel/analytics/next';
import { useEffect } from 'react';
import { syncClarity } from '@/lib/clarity';
import usePrivacyConsent from './usePrivacyConsent';
import { beforeAnalyticsSend } from '@/lib/conversions';

export default function PrivacyAnalytics() {
  const { optional } = usePrivacyConsent();

  useEffect(() => {
    syncClarity(optional);
  }, [optional]);

  if (!optional) return null;

  return (
    <Analytics
      beforeSend={beforeAnalyticsSend}
    />
  );
}
