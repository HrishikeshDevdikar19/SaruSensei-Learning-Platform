const fs = require('fs');
const path = require('path');

const promptCache = {};

function getPrompt(promptName, variables = {}) {
  // Read file if not in cache
  if (!promptCache[promptName]) {
    const filePath = path.join(__dirname, '../prompts', `${promptName}.txt`);
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      promptCache[promptName] = content;
    } catch (error) {
      console.error(`Failed to load prompt: ${promptName}`, error);
      throw error;
    }
  }

  let prompt = promptCache[promptName];

  // Replace variables
  for (const [key, value] of Object.entries(variables)) {
    const regex = new RegExp(`{{${key}}}`, 'g');
    prompt = prompt.replace(regex, value);
  }

  return prompt;
}

module.exports = {
  getPrompt
};
