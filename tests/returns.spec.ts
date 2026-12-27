import { expect, test } from '@playwright/test';
import { lumpSum, rupees, sip } from '../src/lib/returns';

test('monthly contribution: ₹10,000 at 12% for 10 years', () => {
	const r = sip(10_000, 0.12, 120);
	expect(rupees(r.invested)).toBe('₹12,00,000');
	expect(rupees(r.returns)).toBe('₹11,23,391');
});

test('lump sum: ₹1,00,000 at 10% for 2 years', () => {
	expect(rupees(lumpSum(100_000, 0.1, 2).value)).toBe('₹1,21,000');
});

test('a zero rate returns what was paid in', () => {
	expect(sip(500, 0, 12).returns).toBe(0);
});
