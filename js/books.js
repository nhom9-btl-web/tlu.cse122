window.ReadTrackBooks = {
  STORAGE_KEY: "bookshelf",

  normalizeStatus(status) {
    if (status === "want-to-read" || status === "wantToRead") {
      return "wantToRead";
    }
    return status === "finished" || status === "reading"
      ? status
      : "wantToRead";
  },

  getAll() {
    let books = [];
    try {
      books = JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
    } catch (error) {
      console.warn("Không đọc được dữ liệu tủ sách:", error);
    }
    return books.map((book) => ({
      ...book,
      status: this.normalizeStatus(book.status),
      currentPage: Number(book.currentPage || 0),
      totalPages: Number(book.totalPages || book.pages || 0),
    }));
  },

  saveAll(books) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(books));
  },

  find(bookId) {
    return this.getAll().find(
      (book) => (book.bookId || book.key) === bookId,
    );
  },

  upsert(book) {
    const books = this.getAll();
    const id = book.bookId || book.key;
    const index = books.findIndex(
      (item) => (item.bookId || item.key) === id,
    );
    const normalized = {
      ...book,
      bookId: id,
      status: this.normalizeStatus(book.status),
      currentPage: Number(book.currentPage || 0),
      totalPages: Number(book.totalPages || book.pages || 0),
      rating: Number(book.rating || 0),
      review: book.review || "",
    };

    if (index >= 0) {
      books[index] = { ...books[index], ...normalized };
    } else {
      books.push(normalized);
    }
    this.saveAll(books);
    return normalized;
  },

  remove(bookId) {
    const books = this.getAll().filter(
      (book) => (book.bookId || book.key) !== bookId,
    );
    this.saveAll(books);
  },

  progress(book) {
    const total = Number(book.totalPages || 0);
    const current = Number(book.currentPage || 0);
    if (!total) return 0;
    return Math.min(100, Math.round((current / total) * 100));
  },
};
