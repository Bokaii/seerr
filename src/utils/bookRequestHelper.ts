interface BookCardOptions {
  // A default standard (e-book) Readarr server exists
  bookEnabled?: boolean;
  // A default audiobook (4K) Readarr server exists
  bookAudioEnabled?: boolean;
  // The user may request standard books (REQUEST or REQUEST_BOOK)
  canRequestBook: boolean;
  // The user may request audiobooks (REQUEST_4K or REQUEST_AUDIO_BOOK)
  canRequestAudiobook: boolean;
}

/**
 * Whether a book title card requests (and shows the status of) the audiobook
 * rather than the standard book.
 *
 * Audiobooks are the primary format: a card uses the audiobook server whenever
 * one exists and the user may request audiobooks. It falls back to the standard
 * book only when there is no audiobook server, or the user may request standard
 * books but not audiobooks. Both formats stay requestable from the book page.
 */
export const bookCardUsesAudiobook = ({
  bookEnabled,
  bookAudioEnabled,
  canRequestBook,
  canRequestAudiobook,
}: BookCardOptions): boolean => {
  if (!bookAudioEnabled) {
    return false;
  }

  if (canRequestAudiobook) {
    return true;
  }

  return !bookEnabled || !canRequestBook;
};
