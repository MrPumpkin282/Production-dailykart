import test from 'node:test';
import assert from 'node:assert/strict';
import { kafkaStatus, setKafkaUp } from './status.js';

test('kafkaStatus tracks producer/consumer readiness state', () => {
  assert.equal(kafkaStatus(), false);
  setKafkaUp(true);
  assert.equal(kafkaStatus(), true);
  setKafkaUp(false);
  assert.equal(kafkaStatus(), false);
});
