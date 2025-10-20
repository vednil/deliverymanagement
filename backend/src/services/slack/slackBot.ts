export async function handleSlackCommand(text: string) {
  if (/summary/i.test(text)) {
    return 'Daily summary will be generated shortly.';
  }
  if (/release/i.test(text)) {
    return 'Drafting release notes...';
  }
  return 'Hi! Try commands: summary, release.';
}



