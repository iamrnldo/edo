"use server"
import { supabase } from '@/lib/supabase'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'

const ContactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter").max(50, "Nama maksimal 50 karakter"),
  email: z.string().email("Format email tidak valid"),
  message: z.string().min(10, "Pesan minimal 10 karakter").max(500, "Pesan maksimal 500 karakter"),
})

export async function submitContact(prevState, formData) {
  const result = ContactSchema.safeParse(Object.fromEntries(formData.entries()))
  if (!result.success) return { errors: result.error.flatten().fieldErrors }

  const { error } = await supabase.from('contacts').insert([result.data])
  if (error) return { serverError: "Gagal menyimpan data ke database." }

  revalidatePath('/admin')
  return { success: true, message: "Pesan Anda berhasil dikirim!" }
}

export async function deleteContact(id) {
  await supabase.from('contacts').delete().eq('id', id)
  revalidatePath('/admin')
}
