import { describe, it, expect } from 'vitest';
import { formatCompact, parseAmount } from '../db';
import { csvCell } from '../lib/files';

describe('edge cases: amount parsing, compact formatting, and CSV injection', () => {
  it('rejects negative, zero-length, and non-finite amount inputs', () => {
    expect(Number.isNaN(parseAmount('-50'))).toBe(true);
    expect(Number.isNaN(parseAmount('   '))).toBe(true);
    expect(parseAmount('0')).toBe(0);
    expect(parseAmount('9,999.75')).toBe(9999.75);
  });

  it('neutralizes all leading spreadsheet formula trigger prefixes', () => {
    expect(csvCell('=1+1')).toBe(`"'=1+1"`);
    expect(csvCell('+cmd|calc')).toBe(`"'+cmd|calc"`);
    expect(csvCell('-100+200')).toBe(`"'-100+200"`);
    expect(csvCell('@SUM(A1:A2)')).toBe(`"'@SUM(A1:A2)"`);
  });

  it('formats Crore scale figures cleanly', () => {
    expect(formatCompact(10000000)).toBe('1Cr');
    expect(formatCompact(15000000)).toBe('1.5Cr');
  });
});
