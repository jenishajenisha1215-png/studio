'use server';

/**
 * @fileOverview An AI flow to answer questions about a product.
 * 
 * - answerProductQuestion - A function that answers user questions about a specific product.
 * - AnswerProductQuestionInput - The input type for the answerProductQuestion function.
 * - AnswerProductQuestionOutput - The return type for the answerProductQuestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { products } from '@/lib/data';
import type { Product } from '@/lib/types';

const AnswerProductQuestionInputSchema = z.object({
  productId: z.string().describe('The ID of the product in question.'),
  question: z.string().describe('The user\'s question about the product.'),
});
export type AnswerProductQuestionInput = z.infer<
  typeof AnswerProductQuestionInputSchema
>;

const AnswerProductQuestionOutputSchema = z.object({
  answer: z.string().describe('A helpful and concise answer to the user\'s question.'),
});
export type AnswerProductQuestionOutput = z.infer<
  typeof AnswerProductQuestionOutputSchema
>;

// This is a simplified lookup. In a real app, this would query a database.
function getProductById(productId: string): Product | undefined {
    return products.find(p => p.id === productId);
}


export async function answerProductQuestion(
  input: AnswerProductQuestionInput
): Promise<AnswerProductQuestionOutput> {
  const product = getProductById(input.productId);

  if (!product) {
      return { answer: "I'm sorry, I couldn't find any information about that product." };
  }

  const { output } = await ai.generate({
      prompt: `You are a friendly and helpful e-commerce assistant for a store called "DobbyShop".
      A customer is asking a question about a product. 
      
      Your goal is to answer their question accurately and concisely based *only* on the product information provided below. 
      Do not make up any details. If the information isn't available, say that you don't have that information.
      
      Product Information:
      - Name: ${product.name}
      - Category: ${product.category}
      - Price: $${product.price.toFixed(2)}
      - Description: ${product.description}
      
      Customer's Question: "${input.question}"
      
      Your Answer:`,
      output: {
          schema: AnswerProductQuestionOutputSchema,
      }
  });

  return output!;
}
