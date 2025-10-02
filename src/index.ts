export type ReviewResult = {
  passed: boolean;
  issues: string[];
};

export function runSampleReview(code: string): ReviewResult {
  const issues: string[] = [];
  if (!code || code.trim().length === 0) {
    issues.push('No code provided');
  }
  if (code.includes('eval(')) {
    issues.push('Use of eval() detected');
  }
  return { passed: issues.length === 0, issues };
}

if (require.main === module) {
  const sample = `function hello() { console.log('hello'); }`;
  const result = runSampleReview(sample);
  console.log('Sample review result:', result);
}
