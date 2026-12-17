'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  PRIVACY_CONSENT_EVENT,
  PRIVACY_CONSENT_KEY,
  readPrivacyConsent,
} from '@/lib/privacyConsent';

export default function usePrivacyConsent() {
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    setConsent(readPrivacyConsent());

    const update = (event) => setConsent(event.detail || readPrivacyConsent());
    const syncTabs = (event) => {
      if (event.key === PRIVACY_CONSENT_KEY || event.key === null) setConsent(readPrivacyConsent());
    };
    window.addEventListener(PRIVACY_CONSENT_EVENT, update);
    window.addEventListener('storage', syncTabs);
    return () => {
      window.removeEventListener(PRIVACY_CONSENT_EVENT, update);
      window.removeEventListener('storage', syncTabs);
    };
  }, []);

  const allowOptional = useCallback(() => {
    // El permiso puntual de un mapa o reseña solo vale para ese componente.
    setConsent({ optional: true });
  }, []);

  return {
    decided: consent !== null,
    optional: consent?.optional === true,
    allowOptional,
  };
}
