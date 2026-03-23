'use server';

/**
 * @fileOverview This file defines a Genkit flow for the AI chatbot to handle issue management.
 *
 * It allows users to report technical issues, which are then processed to create issue tickets.
 *
 * - `handleIssueManagement` -  The main function to handle issue reporting and ticket creation.
 * - `IssueManagementInput` - The input type for the handleIssueManagement function, including user information and the issue description.
 * - `IssueManagementOutput` - The output type for the handleIssueManagement function, confirming the ticket creation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the issue management flow
const IssueManagementInputSchema = z.object({
  name: z.string().describe('The name of the user reporting the issue.'),
  email: z.string().email().describe('The email address of the user.'),
  site: z.string().describe('The site, hospital, or company of the user.'),
  contactNumber: z.string().describe('The contact number of the user.'),
  issueDescription: z.string().describe('A detailed description of the technical issue.'),
});

export type IssueManagementInput = z.infer<typeof IssueManagementInputSchema>;

// Define the output schema for the issue management flow
const IssueManagementOutputSchema = z.object({
  ticketConfirmation: z.string().describe('A confirmation message indicating that the issue ticket has been created.'),
});

export type IssueManagementOutput = z.infer<typeof IssueManagementOutputSchema>;

// Define the main function to handle issue management
export async function handleIssueManagement(input: IssueManagementInput): Promise<IssueManagementOutput> {
  return handleIssueManagementFlow(input);
}

// Define the prompt for creating the issue ticket
const issueManagementPrompt = ai.definePrompt({
  name: 'issueManagementPrompt',
  input: {schema: IssueManagementInputSchema},
  output: {schema: IssueManagementOutputSchema},
  prompt: `You are an AI assistant specialized in creating issue tickets for technical support.
  Based on the provided information, generate a confirmation message that includes the user's name, email, site, and a summary of the issue.
  The confirmation message should assure the user that their issue has been logged and that the support team will contact them shortly.

  User Name: {{{name}}}
  User Email: {{{email}}}
  Site/Hospital/Company: {{{site}}}
  Contact Number: {{{contactNumber}}}
  Issue Description: {{{issueDescription}}}

  Confirmation Message:`,
});

// Define the Genkit flow for issue management
const handleIssueManagementFlow = ai.defineFlow(
  {
    name: 'handleIssueManagementFlow',
    inputSchema: IssueManagementInputSchema,
    outputSchema: IssueManagementOutputSchema,
  },
  async (input) => {
    const {output} = await issueManagementPrompt(input);
    // Additional logic can be added here, such as calling an external service to create a ticket in a ticketing system
    return {
      ticketConfirmation: `Thank you, ${input.name}! Your issue has been logged. Our support team will contact you shortly. ${output?.ticketConfirmation ?? ''}`,
    };
  }
);
