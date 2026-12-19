import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('yerel Wi-Fi API önce denenir ve erişilemezse relay fallback kullanılır', () => {
  assert.match(source, /KFM_LOCAL_API_DEFAULT_URL = 'http:\/\/keyfimce-kafem\.local:8765'/);
  assert.match(source, /KFM_LOCAL_API_TIMEOUT_MS = 1400/);
  assert.match(source, /await kfmLocalFirstPost\(network, endpoint, payload\)/);
  assert.match(source, /kfmOrderPost\(network\.relay, payload\)/);
  assert.match(source, /kfmWaiterCallPost\(network\.relay, payload\)/);
});

test('sipariş yerel masa siparişi sözleşmesine ürün, not ve request_id taşır', () => {
  assert.match(source, /localEndpoint = endpoint === '\/api\/orders' \? '\/api\/table-orders' : endpoint/);
  assert.match(source, /notlar: String\(payload\.not \|\| ''\)\.slice\(0, KFM_MAX_REQUEST_BODY_NOTE\)/);
  assert.match(source, /request_id: payload\.request_id/);
  assert.match(source, /detaylar: \(payload\.items \|\| \[\]\)\.map/);
});

test('sipariş ve garson çağrısı ortak yerel-first gönderim helperını kullanır', () => {
  assert.match(source, /kfmNetworkPost\('\/api\/orders', payload\)/);
  assert.match(source, /kfmNetworkPost\('\/api\/waiter-call', \{/);
  assert.match(source, /request_id: kfmWaiterRequestId\(\)/);
});
