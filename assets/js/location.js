document.addEventListener("DOMContentLoaded", function () {
    // 1. Lấy tất cả các thẻ chi nhánh cửa hàng
    const locationItems = document.querySelectorAll('.location-main .location-item');
    // 2. Lấy thẻ iframe hiển thị bản đồ
    const mapIframe = document.getElementById('current-map');

    locationItems.forEach(item => {
        item.addEventListener('click', function () {
            // Bước A: Xóa class active ở chi nhánh cũ để đưa về trạng thái bình thường
            locationItems.forEach(i => i.classList.remove('active'));
            
            // Bước B: Thêm class active vào chi nhánh vừa ấn (Kích hoạt hiệu ứng dịch chuyển + đổi màu trong CSS)
            this.classList.add('active');
            
            // Bước C: Lấy đường link lưu ở data-src của thẻ vừa click
            const newMapUrl = this.getAttribute('data-src');
            
            // Bước D: Đổi thuộc tính src của iframe sang đường link mới nếu tìm thấy link
            if (mapIframe && newMapUrl) {
                mapIframe.setAttribute('src', newMapUrl);
            }
        });
    });
});