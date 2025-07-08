import { z } from "zod";

export const NotifyConfigSchema = z.object({
    chatbotName: z.string(),
    companyEmail: z.string(),
    companyName: z.string(),
    companyPhone: z.string(),
    companyWebsite: z.string(),
    companyWhatsappNumber: z.string(),
    customPrompt: z.string(),
    language: z.string(),
    sessionId: z.string(),
    threadId: z.string(),
    userId: z.string(),
});
