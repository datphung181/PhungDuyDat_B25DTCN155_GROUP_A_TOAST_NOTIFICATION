function showToast(type) {
    const container = document.getElementById("toast-container");

    const messages = {
        success: "Thành công!",
        error: "Thông báo lỗi!",
        info: "Thông tin!",
        warning: "Cảnh báo!"
    };

    const description = {
        success: "Đã thêm thành công nội dung mới!",
        error: "Không thể kết nối tới máy chủ!",
        info: "Hệ thống xin chào bạn!",
        warning: "Bạn chỉ còn 3 lần sử dụng trợ AI trong ngày!"
    };

    const icons = {
        success: "fa-solid fa-circle-check",
        error: "fa-solid fa-circle-xmark",
        info: "fa-solid fa-circle-info",
        warning: "fa-solid fa-triangle-exclamation"
    };

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;

    toast.innerHTML = `
        <div class="icon">
            <i class="${icons[type]}"></i>
        </div>

        <div class="content">
            <div class="message">${messages[type]}</div>
            <div class="description">${description[type]}</div>
        </div>

        <div class="close">&times;</div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 4000);

    toast.querySelector(".close").onclick = () => {
        toast.remove();
    };
}