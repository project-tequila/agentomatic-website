import assert from "node:assert/strict";
import { test } from "node:test";

import {
  MULTILINGUAL_DUPLEX_LANGUAGE_CODES,
  MULTILINGUAL_LANGUAGE_COUNT,
  MULTILINGUAL_PROVIDER_BADGE,
  MULTILINGUAL_PROVIDER_HEADLINE,
  MULTILINGUAL_PUBLIC_LANGUAGE_CLAIM,
} from "./multilingual-languages.ts";

test("public language claim is 100+ and does not render the duplex roster length", () => {
  assert.equal(MULTILINGUAL_PUBLIC_LANGUAGE_CLAIM, "100+");
  assert.equal(MULTILINGUAL_LANGUAGE_COUNT, MULTILINGUAL_DUPLEX_LANGUAGE_CODES.length);
  assert.equal(MULTILINGUAL_PROVIDER_HEADLINE, "100+ languages.");
  assert.equal(MULTILINGUAL_PROVIDER_BADGE, "100+ langs");
  assert.notEqual(MULTILINGUAL_PROVIDER_HEADLINE, `${MULTILINGUAL_LANGUAGE_COUNT} languages.`);
});
