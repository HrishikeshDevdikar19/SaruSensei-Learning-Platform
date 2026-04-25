const { z } = require('zod');

const onboardSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
  reason: z.string().min(1, "Reason is required"),
  confidence: z.number().min(1).max(5)
});

const learnSchema = z.object({
  chatHistory: z.array(
    z.object({
      role: z.enum(['user', 'model']),
      parts: z.array(z.object({ text: z.string() }))
    })
  ).min(1, "Chat history is required")
});

module.exports = {
  onboardSchema,
  learnSchema
};
