"use server"

import { supabase } from '@/lib/supabase'

export async function submitContact(prevState, formData) {
  const name = formData.get('name')
  const email = formData.get('email')
  const message = formData.get('message')

  // Validasi: pastikan tidak ada field kosong
  if (!name || !email || !message) {
    return { error: "Semua field wajib diisi." }
  }

  try {
    // Insert ke Supabase
    const { data, error } = await supabase
      .from('contacts')
      .insert([
        { name, email, message }
      ])
      
    if (error) {
      console.error("Supabase insert error:", error)
      return { error: "Terjadi kesalahan saat menyimpan data. Pastikan konfigurasi Supabase Anda benar." }
    }

    return { success: true, message: "Pesan Anda berhasil dikirim! Tim kami akan segera merespons." }
  } catch (err) {
    console.error("Action error:", err)
    return { error: "Terjadi kesalahan pada server." }
  }
}
