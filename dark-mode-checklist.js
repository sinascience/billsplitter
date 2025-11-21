// Quick script to add dark mode classes to all components
// Run this to see what components still need dark mode updates

const componentsToUpdate = [
  "DiscountSettings.tsx",
  "FeeSettings.tsx",
  "ResultsDisplay.tsx",
  "CalculationSummary.tsx",
  "SessionList.tsx",
  "ShareDialog.tsx",
  "app/new/page.tsx",
  "app/session/[id]/page.tsx"
];

console.log("Components that need dark mode updates:");
componentsToUpdate.forEach((comp, i) => {
  console.log(`${i + 1}. ${comp}`);
});
