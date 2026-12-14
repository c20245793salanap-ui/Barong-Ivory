import { env as runtimeEnv } from 'node:process';
import { Resend } from 'resend';

export const prerender = false;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const successRedirect = 'https://github.com/c20245793salanap-ui/Barong-Ivory/commits/main';

function respond(request, payload, status, redirectPath) {
  if (request.headers.get('accept')?.includes('application/json')) {
    return new Response(JSON.stringify(payload), {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  return Response.redirect(new URL(redirectPath, request.url), 303);
}

export async function POST({ request }) {
  const contentType = request.headers.get('content-type') ?? '';
  const contentLength = Number(request.headers.get('content-length') ?? 0);
  let values;

  if (contentLength > 10_000) {
    return respond(request, { message: 'The submitted form is too large.' }, 413, '/error');
  }

  if (contentType.includes('application/json')) {
    try {
      values = await request.json();
    } catch {
      return respond(request, { message: 'The submitted form could not be read.' }, 400, '/error');
    }
  } else if (
    contentType.includes('application/x-www-form-urlencoded') ||
    contentType.includes('multipart/form-data')
  ) {
    try {
      const formData = await request.formData();
      values = Object.fromEntries(formData.entries());
    } catch {
      return respond(request, { message: 'The submitted form could not be read.' }, 400, '/error');
    }
  } else {
    return respond(request, { message: 'Unsupported form submission.' }, 415, '/error');
  }

  if (!values || typeof values !== 'object' || Array.isArray(values)) {
    return respond(request, { message: 'The submitted form is invalid.' }, 400, '/error');
  }

  const name = typeof values.name === 'string' ? values.name.trim() : '';
  const email = typeof values.email === 'string' ? values.email.trim() : '';
  const message = typeof values.message === 'string' ? values.message.trim() : '';
  const website = typeof values.website === 'string' ? values.website.trim() : '';

  if (website) {
    return respond(request, { message: 'The form could not be accepted.' }, 400, '/error');
  }

  if (!name || !email || !message) {
    return respond(request, { message: 'Please complete all required fields.' }, 400, '/error');
  }

  if (!emailPattern.test(email)) {
    return respond(request, { message: 'Enter a valid email address.' }, 400, '/error');
  }

  if (
    name.length > 120 ||
    email.length > 254 ||
    message.length > 5000
  ) {
    return respond(request, { message: 'One or more fields are invalid or too long.' }, 400, '/error');
  }

  const apiKey = runtimeEnv.RESEND_API_KEY || import.meta.env.RESEND_API_KEY;
  const configuredFrom = runtimeEnv.CONTACT_FROM_EMAIL || import.meta.env.CONTACT_FROM_EMAIL;
  const from = configuredFrom || 'onboarding@resend.dev';
  const to = runtimeEnv.CONTACT_TO_EMAIL || import.meta.env.CONTACT_TO_EMAIL;
  const placeholderConfig = /your_resend_api_key|your[_ -]?email|example\.com|placeholder/i;
  const missingConfig = [];

  if (!apiKey || placeholderConfig.test(apiKey)) missingConfig.push('RESEND_API_KEY');
  if (
    configuredFrom &&
    (placeholderConfig.test(configuredFrom) || /your-verified-domain/i.test(configuredFrom))
  ) {
    missingConfig.push('CONTACT_FROM_EMAIL');
  }
  if (!to || placeholderConfig.test(to)) missingConfig.push('CONTACT_TO_EMAIL');

  if (missingConfig.length) {
    return respond(
      request,
      {
        message: `Email delivery is not configured. Set ${missingConfig.join(', ')}. Your inquiry was not sent.`,
      },
      503,
      '/error',
    );
  }

  const resend = new Resend(apiKey);
  let result;

  try {
    result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: '[Taal visitor inquiry]',
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        '',
        message,
      ].join('\n'),
    });
  } catch (error) {
    console.error('Resend request failed:', error);
    return respond(
      request,
      { message: 'The email service could not accept your inquiry. Please try again later.' },
      502,
      '/error',
    );
  }

  if (result.error) {
    console.error('Resend rejected an inquiry:', result.error.message);
    const message = /domain is not verified/i.test(result.error.message)
      ? 'Email delivery is not configured: verify the sending domain with Resend before trying again.'
      : /api key is invalid|invalid api key|unauthorized/i.test(result.error.message)
        ? 'Email delivery is not configured: the Resend API key is invalid. Update the server environment and try again.'
        : 'The email service could not accept your inquiry. Please try again later.';
    return respond(
      request,
      { message },
      502,
      '/error',
    );
  }

  return respond(
    request,
    {
      message: "Message sent successfully! Thank you for contacting me. I'll get back to you soon.",
      redirectUrl: successRedirect,
    },
    200,
    successRedirect,
  );
}
