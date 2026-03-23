'use server';

import * as z from 'zod';

const contactSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  subject: z.string(),
  message: z.string(),
});

type ContactData = z.infer<typeof contactSchema>;

export async function handleContactSubmission(data: ContactData): Promise<{ success: boolean; message?: string }> {
  const validation = contactSchema.safeParse(data);

  if (!validation.success) {
    return { success: false, message: 'Invalid data provided.' };
  }

  try {
    const response = await fetch('https://formsubmit.co/shirley_sim@outlook.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        ...validation.data,
        _captcha: false, // Optional: disable captcha if you have other spam prevention
      }),
    });

    if (response.ok) {
      return { success: true };
    } else {
      const errorData = await response.json();
      return { success: false, message: errorData.message || 'Something went wrong with FormSubmit.' };
    }
  } catch (error) {
    console.error('Error submitting to FormSubmit.co', error);
    return { success: false, message: 'Could not send message. Please try again later.' };
  }
}
