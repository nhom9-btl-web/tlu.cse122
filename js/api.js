async function searchBooks(keyword) {
  const url =
    "https://openlibrary.org/search.json?q=" +
    encodeURIComponent(keyword) +
    "&limit=24";

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Không thể kết nối Open Library");
  }

  const data = await response.json();
  return data.docs || [];
}

function displayBooks(books) {
  const results = document.getElementById("search-results");
  results.innerHTML = "";

  books.forEach((book) => {
    const column = document.createElement("div");
    column.className = "col-sm-6 col-md-4 col-lg-3";

    const card = document.createElement("article");
    card.className = "book-card";

    const coverWrap = document.createElement("div");
    coverWrap.className = "book-cover-wrap";

    if (book.cover_i) {
      const image = document.createElement("img");
      image.loading = "lazy";
      image.src =
        "https://covers.openlibrary.org/b/id/" + book.cover_i + "-M.jpg";
      image.alt = book.title || "Bìa sách";
      coverWrap.appendChild(image);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "book-cover-placeholder";
      placeholder.textContent = book.title || "Chưa có ảnh bìa";
      coverWrap.appendChild(placeholder);
    }

    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const title = document.createElement("h5");
    title.className = "card-title";
    title.textContent = book.title || "Chưa có tên sách";

    const author = document.createElement("p");
    author.className = "card-text text-muted";
    author.textContent =
      "Tác giả: " + (book.author_name ? book.author_name[0] : "Chưa rõ");

    const year = document.createElement("p");
    year.className = "card-text text-muted";
    year.textContent =
      "Năm xuất bản: " + (book.first_publish_year || "Chưa rõ");

    const detailButton = document.createElement("a");
    detailButton.className = "btn btn-outline-success";
    detailButton.textContent = "Xem chi tiết";
    detailButton.href = "book-detail.html";

    detailButton.addEventListener("click", () => {
      const selectedBook = {
        bookId: book.key || book.edition_key?.[0] || "",
        title: book.title || "Chưa có tên sách",
        author: book.author_name ? book.author_name[0] : "Chưa rõ",
        coverUrl: book.cover_i
          ? "https://covers.openlibrary.org/b/id/" + book.cover_i + "-L.jpg"
          : "",
        cover: book.cover_i || "",
        year: book.first_publish_year || "Chưa rõ",
        totalPages: book.number_of_pages_median || 0,
        key: book.key || "",
      };
      sessionStorage.setItem("selectedBook", JSON.stringify(selectedBook));
    });

    cardBody.append(title, author, year, detailButton);
    card.append(coverWrap, cardBody);
    column.appendChild(card);
    results.appendChild(column);
  });
}
