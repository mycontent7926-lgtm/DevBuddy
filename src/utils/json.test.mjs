import assert from "node:assert/strict";
import test from "node:test";
import { formatJson, minifyJson, parseJson } from "./json.ts";

test("formats valid JSON with two-space indentation", () => {
  const result = formatJson('{"name":"DevBuddy","active":true,"items":[1,2]}');

  assert.deepEqual(result, {
    success: true,
    value: '{\n  "name": "DevBuddy",\n  "active": true,\n  "items": [\n    1,\n    2\n  ]\n}',
  });
});

test("validates valid JSON and reports syntax errors", () => {
  assert.deepEqual(parseJson('{"ok":true}'), { success: true, value: { ok: true } });
  const invalid = parseJson('{"ok":}');
  assert.equal(invalid.success, false);
  if (!invalid.success) assert.match(invalid.error, /Invalid JSON:/);
});

test("rejects empty input and minifies valid JSON", () => {
  assert.deepEqual(parseJson(" \n "), {
    success: false,
    error: "Enter JSON to continue.",
  });
  assert.deepEqual(minifyJson(' { "count" : 3, "enabled": false } '), {
    success: true,
    value: '{"count":3,"enabled":false}',
  });
});
