import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterDestinations,
  getCategoryCounts,
  validateNewsletterEmail,
} from './discovery';
import { DESTINATIONS, TRAVEL_EXPERIENCES } from '../data/travelData';

test('filterDestinations returns all destinations for All category and empty search', () => {
  const results = filterDestinations(DESTINATIONS, '', 'All');
  assert.equal(results.length, 6);
});

test('filterDestinations filters accurately by category', () => {
  const mountains = filterDestinations(DESTINATIONS, '', 'Mountains');
  assert.deepEqual(
    mountains.map((d) => d.id),
    ['swiss-alps', 'manali']
  );

  const beaches = filterDestinations(DESTINATIONS, '', 'Beaches');
  assert.deepEqual(
    beaches.map((d) => d.id),
    ['bali', 'santorini']
  );

  const cities = filterDestinations(DESTINATIONS, '', 'Cities');
  assert.deepEqual(
    cities.map((d) => d.id),
    ['dubai']
  );
});

test('filterDestinations matches search query across name, country, and keywords case-insensitively', () => {
  const byCountry = filterDestinations(DESTINATIONS, 'indonesia', 'All');
  assert.equal(byCountry.length, 1);
  assert.equal(byCountry[0].id, 'bali');

  const byName = filterDestinations(DESTINATIONS, '  KYOTO ', 'All');
  assert.equal(byName.length, 1);
  assert.equal(byName[0].id, 'kyoto');

  const byKeywordMountain = filterDestinations(DESTINATIONS, 'mountain', 'All');
  assert.deepEqual(
    byKeywordMountain.map((d) => d.id),
    ['swiss-alps', 'manali']
  );

  const byKeywordDesert = filterDestinations(DESTINATIONS, 'desert', 'All');
  assert.deepEqual(
    byKeywordDesert.map((d) => d.id),
    ['dubai']
  );

  const multiWord = filterDestinations(DESTINATIONS, 'india mountain', 'All');
  assert.deepEqual(
    multiWord.map((d) => d.id),
    ['manali']
  );

  const noMatch = filterDestinations(DESTINATIONS, 'atlantis-xyz', 'All');
  assert.equal(noMatch.length, 0);
});

test('filterDestinations combines category and search query', () => {
  const result = filterDestinations(DESTINATIONS, 'greece', 'Beaches');
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'santorini');

  const mismatch = filterDestinations(DESTINATIONS, 'greece', 'Mountains');
  assert.equal(mismatch.length, 0);
});

test('getCategoryCounts computes exact non-zero counts across all categories', () => {
  const counts = getCategoryCounts(DESTINATIONS);
  assert.equal(counts.All, 6);
  assert.ok(counts.Beaches >= 2);
  assert.ok(counts.Mountains >= 2);
  assert.ok(counts.Culture >= 2);
  assert.ok(counts.Nature >= 2);
  assert.ok(counts.Cities >= 1);
});

test('every travel experience maps to existing related destinations', () => {
  const destinationIds = new Set(DESTINATIONS.map((d) => d.id));
  for (const exp of TRAVEL_EXPERIENCES) {
    assert.ok(exp.highlights.length === 3);
    assert.ok(exp.relatedDestinationIds.length >= 2);
    for (const id of exp.relatedDestinationIds) {
      assert.ok(destinationIds.has(id), `Missing related destination: ${id}`);
    }
  }
});

test('validateNewsletterEmail rejects empty and malformed emails and accepts valid ones', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('   ').valid, false);
  assert.equal(validateNewsletterEmail('invalid-email').valid, false);
  assert.equal(validateNewsletterEmail('user@domain').valid, false);
  assert.equal(validateNewsletterEmail('user@.com').valid, false);
  assert.equal(validateNewsletterEmail('user@domain..com').valid, false);
  assert.equal(validateNewsletterEmail('.user@domain.com').valid, false);
  assert.equal(validateNewsletterEmail('explorer@wanderly.travel').valid, true);
  assert.equal(validateNewsletterEmail('  maya.lin@studio.co.uk  ').valid, true);
});
