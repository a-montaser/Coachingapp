import { supabase } from './supabase';

/** Everything the learner's account holds, as one JSON document (SQL `export_my_data`, D91). */
export async function exportMyData() {
  const { data, error } = await supabase.rpc('export_my_data');
  if (error) throw error;
  return data as Record<string, unknown>;
}

/** Deletes the account and everything tied to it. Fails with `has_upcoming` while a session is ahead. */
export async function deleteMyAccount() {
  const { error } = await supabase.rpc('delete_my_account');
  if (error) throw error;
}
