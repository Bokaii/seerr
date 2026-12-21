import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { bookCardUsesAudiobook } from './bookRequestHelper';

describe('bookCardUsesAudiobook', () => {
  it('uses the audiobook when only an audiobook server exists', () => {
    assert.equal(
      bookCardUsesAudiobook({
        bookEnabled: false,
        bookAudioEnabled: true,
        canRequestBook: true,
        canRequestAudiobook: false,
      }),
      true
    );
  });

  it('prefers the audiobook when both servers exist and the user may request both', () => {
    assert.equal(
      bookCardUsesAudiobook({
        bookEnabled: true,
        bookAudioEnabled: true,
        canRequestBook: true,
        canRequestAudiobook: true,
      }),
      true
    );
  });

  it('uses the audiobook for users with only audiobook rights', () => {
    assert.equal(
      bookCardUsesAudiobook({
        bookEnabled: true,
        bookAudioEnabled: true,
        canRequestBook: false,
        canRequestAudiobook: true,
      }),
      true
    );
  });

  it('uses the standard book for users with only book rights', () => {
    assert.equal(
      bookCardUsesAudiobook({
        bookEnabled: true,
        bookAudioEnabled: true,
        canRequestBook: true,
        canRequestAudiobook: false,
      }),
      false
    );
  });

  it('uses the standard book when no audiobook server exists', () => {
    assert.equal(
      bookCardUsesAudiobook({
        bookEnabled: true,
        bookAudioEnabled: false,
        canRequestBook: true,
        canRequestAudiobook: true,
      }),
      false
    );
  });
});
