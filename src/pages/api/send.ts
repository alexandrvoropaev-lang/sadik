import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ success: false, message: 'Method Not Allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const data = await request.json();

    // Honeypot
    if (data.botcheck) {
      return new Response(JSON.stringify({ success: true, message: 'Заявка отправлена.' }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Валидация
    const name = String(data.name || '').trim();
    const phone = String(data.phone || '').trim();

    if (!name || !phone) {
      return new Response(
        JSON.stringify({ success: false, message: 'Заполните обязательные поля: имя и телефон.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Формируем данные письма
    const emailData = {
      name,
      phone,
      email: String(data.email || '').trim(),
      age: String(data.age || '').trim(),
      message: String(data.message || '').trim(),
    };

    // TODO: интегрировать с реальной отправкой (SMTP, SendGrid, Resend и т.д.)
    // Сейчас просто возвращаем успех
    console.log('Заявка:', emailData);

    return new Response(JSON.stringify({ success: true, message: 'Заявка отправлена.' }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Ошибка отправки:', error);
    return new Response(
      JSON.stringify({ success: false, message: 'Ошибка отправки. Попробуйте позже.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};