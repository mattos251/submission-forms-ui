import { test } from 'node:test';
import assert from 'node:assert/strict';
import { convertInputForms } from '../src/js/api/conversionClient.js';
import { MESSAGES } from '../src/js/config.js';

const API_URL = 'http://api.test/v1/conversions';
const xmlFile = new File(['<xml/>'], 'input-forms.xml', { type: 'text/xml' });

function jsonResponse(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

test('sends the file as form data and returns the converted blob', async () => {
  let request;
  const fetchFn = async (url, options) => {
    request = { url, options };
    return new Response('zip-content', { status: 200 });
  };

  const blob = await convertInputForms(xmlFile, { apiUrl: API_URL, fetchFn });

  assert.equal(request.url, API_URL);
  assert.equal(request.options.method, 'POST');
  assert.equal(request.options.body.get('file').name, 'input-forms.xml');
  assert.equal(await blob.text(), 'zip-content');
});

test('uses the API error message when the server responds with an error', async () => {
  const fetchFn = async () => jsonResponse({ error: { message: 'XML inválido' } }, 422);

  await assert.rejects(convertInputForms(xmlFile, { apiUrl: API_URL, fetchFn }), {
    name: 'ConversionError',
    message: 'XML inválido',
  });
});

test('uses the default message when the error body has no message', async () => {
  const fetchFn = async () => jsonResponse({}, 500);

  await assert.rejects(convertInputForms(xmlFile, { apiUrl: API_URL, fetchFn }), {
    message: MESSAGES.unknownError,
  });
});

test('uses the default message when the error body is not JSON', async () => {
  const fetchFn = async () => new Response('<html>Bad Gateway</html>', { status: 502 });

  await assert.rejects(convertInputForms(xmlFile, { apiUrl: API_URL, fetchFn }), {
    message: MESSAGES.unknownError,
  });
});

test('reports network failures as request errors', async () => {
  const fetchFn = async () => {
    throw new TypeError('fetch failed');
  };

  await assert.rejects(convertInputForms(xmlFile, { apiUrl: API_URL, fetchFn }), {
    name: 'ConversionError',
    message: `${MESSAGES.requestError}: fetch failed`,
  });
});
