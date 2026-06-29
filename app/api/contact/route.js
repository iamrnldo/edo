import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    console.log("Data kontak masuk:", body);
    return NextResponse.json({ success: true, message: "Pesan berhasil diterima!" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Terjadi kesalahan internal." }, { status: 500 });
  }
}
