'use server';

import { handleIssueManagement, type IssueManagementInput } from '@/ai/flows/ai-chatbot-issue-management';
import * as z from 'zod';

const issueSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  site: z.string(),
  contactNumber: z.string(),
  issueDescription: z.string(),
});

export async function handleIssueSubmission(data: IssueManagementInput): Promise<{ success: boolean; message?: string }> {
  const validation = issueSchema.safeParse(data);

  if (!validation.success) {
    return { success: false, message: 'Invalid data provided. Please check the form and try again.' };
  }

  try {
    const result = await handleIssueManagement(validation.data);
    return { success: true, message: result.ticketConfirmation };
  } catch (error) {
    console.error('Error in handleIssueSubmission:', error);
    return { success: false, message: 'Failed to submit issue due to a server error.' };
  }
}
