import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TESTIMONIALS,
  TESTIMONIAL_SUMMARY,
} from '../data/testimonials';

test('TESTIMONIAL_SUMMARY exposes valid rating scale and review count label', () => {
  assert.ok(TESTIMONIAL_SUMMARY.averageRating > 0 && TESTIMONIAL_SUMMARY.averageRating <= 5);
  assert.equal(TESTIMONIAL_SUMMARY.maxRating, 5);
  assert.ok(TESTIMONIAL_SUMMARY.totalReviewsLabel.includes('1.200+'));
});

test('TESTIMONIALS contains 4 verified reviews with names, favorite flavors, and quotes', () => {
  assert.equal(TESTIMONIALS.length, 4);
  for (const review of TESTIMONIALS) {
    assert.ok(review.customerName.trim().length > 0);
    assert.ok(review.favoriteFlavor.trim().length > 0);
    assert.ok(review.quote.trim().length > 15);
    assert.ok(review.rating >= 4 && review.rating <= 5);
    assert.equal(review.verified, true);
  }
});
