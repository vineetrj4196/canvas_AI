export async function mockAiResponse(prompt) {
  await new Promise((res) => setTimeout(res, 1500));

  // Normalize input for simple matching
  const lowerPrompt = prompt.trim().toLowerCase();

  let response = '';

  // Simple keyword-based responses
  if (lowerPrompt === 'hi' || lowerPrompt === 'hello') {
    response = 'Hello! How are you?';
  } else if (lowerPrompt.includes('how are you')) {
    response = "I'm a mock AI, but I'm doing great! How about you?";
  } else if (lowerPrompt.includes('help')) {
    response = "Sure! What do you need help with?";
  } else {
    // Default response
    response = `# Response to: ${prompt}

This is a simulated AI response displayed inside a spacious "canvas" view.

## Highlights
- Discussing **${prompt}**
- Rendered in markdown format

### Example Code
\`\`\`js
console.log('AI mock response for: ${prompt}');
\`\`\`

You can now build upon this idea further.`;
  }

  return response;
}
