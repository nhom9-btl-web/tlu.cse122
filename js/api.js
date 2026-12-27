/*Gọi Open Library API, tìm kiếm và lấy thông tin sách. (file này của chị*/
// Hàm tìm kiếm sách từ Open Library
async function searchBooks(keyword) {

    // Tạo đường dẫn API
    const url = "https://openlibrary.org/search.json?q="
        + encodeURIComponent(keyword);

    // Gửi yêu cầu đến API
    const response = await fetch(url);

    // Chuyển dữ liệu nhận được thành JSON
    const data = await response.json();

    // Trả về danh sách sách
    return data.docs;
}

// Hàm hiển thị danh sách sách
function displayBooks(books) {

    // Lấy khu vực hiển thị kết quả
    const results = document.getElementById("search-results");

    // Xóa kết quả cũ
    results.innerHTML = "";

    // Duyệt qua từng cuốn sách
    books.forEach(book => {

        // Tạo một thẻ HTML
        const bookCard = document.createElement("div");

        bookCard.className = "col-md-4 mb-4";

        // Hiển thị thông tin sách
        bookCard.innerHTML = `
            <div class="card h-100">
                <div class="card-body">
                    <h5 class="card-title">${book.title || "Chưa có tên sách"}</h5>
                    <p class="card-text">
                        Tác giả: ${book.author_name ? book.author_name[0] : "Chưa rõ"}
                    </p>
                </div>
            </div>
        `;

        // Đưa thẻ sách vào trang web
        results.appendChild(bookCard);
    });
}