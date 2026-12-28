/*Gọi Open Library API, tìm kiếm và lấy thông tin sách. (file này của chị*/
// Hàm tìm kiếm sách từ Open Library
async function searchBooks(keyword) {
  // Tạo đường dẫn API
  const url =
    "https://openlibrary.org/search.json?q=" + encodeURIComponent(keyword);
  +"&limit=12";

  // Gửi yêu cầu đến API
  const response = await fetch(url);

  // Chuyển dữ liệu nhận được thành JSON
  const data = await response.json();

  // Trả về danh sách sách
  return data.docs;
}

// Hàm hiển thị danh sách sách
function displayBooks(books) {
  const results = document.getElementById("search-results");

  // Xóa kết quả cũ
  results.innerHTML = "";

  // Duyệt qua từng cuốn sách
  books.forEach((book) => {
    // Tạo cột chứa sách
    const column = document.createElement("div");
    column.className = "col-md-4 col-lg-3";

    // Tạo thẻ sách
    const card = document.createElement("div");
    card.className = "card h-100";

    // Kiểm tra sách có ảnh bìa không
    if (book.cover_i) {
      const image = document.createElement("img");

      image.loading = "lazy";
      image.src =
        "https://covers.openlibrary.org/b/id/" + book.cover_i + "-M.jpg";

      image.alt = book.title;
      image.className = "card-img-top";

      image.style.height = "220px";
      image.style.objectFit = "contain";

      card.appendChild(image);
    } else {
      const noImage = document.createElement("div");
      noImage.className = "text-center text-muted py-5";
      noImage.textContent = "Chưa có ảnh bìa";

      card.appendChild(noImage);
    }

    // Tạo phần thông tin sách
    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const title = document.createElement("h5");
    title.className = "card-title";
    title.textContent = book.title || "Chưa có tên sách";

    const author = document.createElement("p");
    author.className = "card-text";
    author.textContent =
      "Tác giả: " + (book.author_name ? book.author_name[0] : "Chưa rõ");

    // Hiển thị năm xuất bản
    const year = document.createElement("p");
    year.className = "card-text text-muted";

    year.textContent =
      "Năm xuất bản: " + (book.first_publish_year || "Chưa rõ");

    // Hiển thị số trang
    const pages = document.createElement("p");
    pages.className = "card-text text-muted";

    pages.textContent =
      "Số trang: " + (book.number_of_pages_median || "Chưa rõ");
    // Đưa thông tin vào thẻ sách
    cardBody.appendChild(title);
    cardBody.appendChild(author);
    cardBody.appendChild(year);
    cardBody.appendChild(pages);

    // Tạo nút xem chi tiết 
    const detailButton = document.createElement("a");

    detailButton.className = "btn btn-outline-success";
    detailButton.textContent = "Xem chi tiết";
    detailButton.href = "book-detail.html";

    // Lưu thông tin sách được chọn
    detailButton.addEventListener("click", function () {
      const selectedBook = {
        title: book.title,
        author: book.author_name ? book.author_name[0] : "Chưa rõ",
        cover: book.cover_i || "",
        year: book.first_publish_year || "Chưa rõ",
        pages: book.number_of_pages_median || 0,
        key: book.key || "",
      };

      sessionStorage.setItem("selectedBook", JSON.stringify(selectedBook));
    });

    // Thêm nút vào thẻ sách
    cardBody.appendChild(detailButton);

    card.appendChild(cardBody);
    column.appendChild(card);

    // Hiển thị lên trang web
    results.appendChild(column);
  });
}

// Lấy nút tìm kiếm
const searchButton = document.getElementById("search-button");

// Khi nhấn nút tìm kiếm
searchButton.addEventListener("click", async function () {
  const keyword = document.getElementById("search-input").value;
  const results = document.getElementById("search-results");

  // Kiểm tra từ khóa
  if (keyword.trim() === "") {
    alert("Vui lòng nhập tên sách hoặc tác giả!");
    return;
  }

  // Hiển thị thông báo đang tìm kiếm
  results.innerHTML = "<p>Đang tìm kiếm sách...</p>";

  // Khóa nút tìm kiếm
  searchButton.disabled = true;
  searchButton.textContent = "Đang tìm...";

  try {
    // Gọi API
    const books = await searchBooks(keyword);

    if (books.length === 0) {
      results.innerHTML = "<p>Không tìm thấy sách phù hợp.</p>";
    } else {
      displayBooks(books);
    }
  } catch (error) {
    results.innerHTML = "<p>Không thể tìm kiếm sách. Vui lòng thử lại!</p>";

    console.log("Lỗi tìm kiếm:", error);
  } finally {
    // Mở lại nút tìm kiếm
    searchButton.disabled = false;
    searchButton.textContent = "Tìm kiếm";
  }
});
