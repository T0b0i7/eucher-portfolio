import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { corsForOrigin } from '../supabase/functions/_shared/cors.mjs';
import { verifyGitHubSignature } from '../supabase/functions/_shared/webhook-signature.mjs';

test('GitHub webhook signatures are required and match the exact raw body', async () => {
  const body = '{"repository":{"full_name":"owner/repo"}}';
  const secret = 'test-secret';
  const signature = 'sha256=' + createHmac('sha256', secret).update(body).digest('hex');

  assert.equal(await verifyGitHubSignature(body, '', signature), false);
  assert.equal(await verifyGitHubSignature(body, secret, ''), false);
  assert.equal(await verifyGitHubSignature(body, secret, 'sha256=invalid'), false);
  assert.equal(await verifyGitHubSignature(body + ' ', secret, signature), false);
  assert.equal(await verifyGitHubSignature(body, secret, signature), true);
});

test('CORS reflects only an explicitly allowed exact origin', () => {
  const headers = 'authorization, x-client-info, apikey, content-type';
  const allowed = corsForOrigin(
    'https://portfolio.example',
    'https://portfolio.example, https://admin.example',
    headers
  );

  assert.equal(allowed.allowed, true);
  assert.equal(allowed.headers['Access-Control-Allow-Origin'], 'https://portfolio.example');
  assert.equal(allowed.headers.Vary, 'Origin');

  const disallowed = corsForOrigin(
    'https://portfolio.example.attacker.test',
    'https://portfolio.example',
    headers
  );
  assert.equal(disallowed.allowed, false);
  assert.equal(disallowed.headers['Access-Control-Allow-Origin'], undefined);
});

test('CORS fails closed for browser origins when the allowlist is missing', () => {
  const result = corsForOrigin('https://portfolio.example', '', 'authorization');
  assert.equal(result.allowed, false);
  assert.equal(result.headers['Access-Control-Allow-Origin'], undefined);

  const wildcard = corsForOrigin('https://portfolio.example', '*', 'authorization');
  assert.equal(wildcard.allowed, false);

  const serverRequest = corsForOrigin(null, '', 'authorization');
  assert.equal(serverRequest.allowed, true);
  assert.equal(serverRequest.headers['Access-Control-Allow-Origin'], undefined);
});
