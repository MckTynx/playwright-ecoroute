/** Screen sizes for the responsive tests. `tc` is the test case ID used in the test title. */
export const VIEWPORTS = [
  { tc: 'TC-42', name: 'mobile (375px)', size: { width: 375, height: 812 } },
  { tc: 'TC-43', name: 'tablet (768px)', size: { width: 768, height: 1024 } },
] as const;
