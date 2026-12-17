import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

function browser(hostname = 'www.rednorte.mx') {
  const scripts = [];
  const values = new Map();
  const window = {
    location: { hostname },
    dispatchEvent() {},
    localStorage: {
      getItem: key => values.get(key),
      setItem: (key, value) => values.set(key, value),
      removeItem: key => values.delete(key),
    },
  };
  const document = {
    createElement: tag => ({ tag }),
    getElementById: id => scripts.find(s => s.id === id),
    head: { appendChild: script => scripts.push(script) },
  };
  const context = vm.createContext({ window, document, CustomEvent });
  for (const name of ['privacyConsent', 'clarity']) {
    vm.runInContext(source('lib/' + name + '.js').replaceAll('export ', ''), context);
  }
  return { ...context, scripts, values };
}

test('new permissions require a fresh choice, previous refusals stay in effect', () => {
  const { values, readPrivacyConsent, savePrivacyConsent } = browser();
  const key = 'rn:privacy-consent';
  values.set('rn:cookies', 'todas');
  assert.equal(readPrivacyConsent(), null);
  values.set('rn:cookies', 'necesarias');
  assert.equal(readPrivacyConsent().optional, false);
  values.set(key, JSON.stringify({ version: 1, optional: true }));
  assert.equal(readPrivacyConsent(), null);
  values.set(key, JSON.stringify({ version: 1, optional: false }));
  assert.equal(readPrivacyConsent().optional, false);
  savePrivacyConsent(true);
  assert.equal(readPrivacyConsent().optional, true);
  savePrivacyConsent(false);
  assert.equal(readPrivacyConsent().optional, false);
});

test('Clarity loads once, only with consent, never granting advertising storage', () => {
  const { window, scripts, syncClarity } = browser();
  syncClarity(false);
  assert.equal(scripts.length, 0);
  assert.equal(window.clarity, undefined);
  syncClarity(true);
  syncClarity(true);
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, 'https://www.clarity.ms/tag/zukxxlesos');
  assert.equal(scripts[0].async, true);
  assert.equal(window.clarity.q[0][0], 'consentv2');
  assert.equal(window.clarity.q[0][1].analytics_Storage, 'granted');
  assert.equal(window.clarity.q[0][1].ad_Storage, 'denied');
  const calls = [];
  window.clarity = (...args) => calls.push(args);
  syncClarity(false);
  syncClarity(false);
  assert.equal(calls[0][1].analytics_Storage, 'denied');
  assert.equal(calls[0][1].ad_Storage, 'denied');
  assert.equal(calls[1][0], 'stop');
  syncClarity(true);
  assert.equal(scripts.length, 1);
  assert.equal(calls.at(-1)[1].analytics_Storage, 'granted');
});

test('development and previews never contact the production project', () => {
  for (const host of ['localhost', 'rednorte.vercel.app', 'www.rednorte.mx.example.org']) {
    const { scripts, syncClarity } = browser(host);
    syncClarity(true);
    assert.equal(scripts.length, 0);
  }
});

test('external content cannot grant analytics; tools and leads are masked', () => {
  assert.doesNotMatch(source('components/usePrivacyConsent.js'), /savePrivacyConsent/);
  assert.match(source('components/PrivacyAnalytics.jsx'), /syncClarity\(optional\)/);
  assert.match(source('components/CookieBanner.jsx'), /Microsoft Clarity/);
  for (const name of ['ContactForm', 'CitaSection', 'GlobalModals', 'BuyPropertyForm',
    'SellPropertyForm', 'RentPropertyForm', 'MasterBrokerForm', 'CareersForm',
    'InvestmentAdvisoryForm', 'ForeignClientsForm', 'servicios/ServicePageForm',
    'InvestmentCalculator', 'valuacion/ValuacionTool', 'vendibilidad/VendibilidadTool']) {
    assert.match(source('components/' + name + '.jsx'), /data-clarity-mask/, name);
  }
});
