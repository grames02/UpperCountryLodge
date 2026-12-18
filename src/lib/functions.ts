import { supabase } from './supabase'

/**
 * Call a Supabase Edge Function and return its JSON body. When the function
 * responds with an error status and `{ error: "..." }`, throw that message
 * so the UI can show it.
 */
export async function invokeFunction<T>(
  name: string,
  body: Record<string, unknown>,
  fallbackError = 'Something went wrong. Please try again in a moment.',
): Promise<T> {
  if (!supabase) throw new Error('This feature is not available right now.')

  const { data, error } = await supabase.functions.invoke(name, { body })
  if (error) {
    const context = (error as { context?: Response }).context
    const details = context ? await context.json().catch(() => null) : null
    throw new Error(details?.error ?? fallbackError)
  }
  if (data?.error) throw new Error(data.error)
  return data as T
}
