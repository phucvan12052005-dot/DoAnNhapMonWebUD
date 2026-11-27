// Official product highlights used by the detail page. Store prices and review
// counts continue to come from the shop catalog in main.js.
const detailFacts = {
  1: { source:'https://support.apple.com/en-us/121032', specs:[['Màn hình','OLED Super Retina XDR 6,9 inch, ProMotion đến 120Hz'],['Độ phân giải','2868 × 1320, 460 ppi'],['Chip','Apple A18 Pro'],['Camera sau','Camera Fusion 48MP, Ultra Wide 48MP, Telephoto 5x 12MP'],['Camera trước','12MP TrueDepth'],['Kết nối','USB‑C, Wi‑Fi 7, Bluetooth 5.3, 5G'],['Chống bụi nước','IP68'],['Dung lượng','256GB (phiên bản theo danh mục cửa hàng)']] },
  2: { source:'https://www.samsung.com/vn/smartphones/galaxy-s25-ultra/specs/', specs:[['Màn hình','Dynamic AMOLED 2X 6,9 inch, QHD+, 1–120Hz'],['Chip','Snapdragon 8 Elite for Galaxy'],['Camera sau','200MP chính + 50MP siêu rộng + tele 50MP 5x + tele 10MP 3x'],['Camera trước','12MP'],['Pin','5.000mAh'],['Kết nối','5G, Wi‑Fi 7, Bluetooth 5.4'],['Kháng nước bụi','IP68'],['Bộ nhớ','12GB RAM, 512GB lưu trữ']] },
  3: { source:'https://www.mi.com/global/product/xiaomi-14t-pro/specs/', specs:[['Màn hình','AMOLED 6,67 inch, 2712 × 1220, tối đa 144Hz'],['Chip','MediaTek Dimensity 9300+'],['Camera sau','Leica 50MP chính có OIS + tele 50MP + siêu rộng 12MP'],['Camera trước','32MP'],['Pin và sạc','5.000mAh, sạc nhanh có dây 120W; hỗ trợ sạc không dây 50W'],['Kết nối','5G, Wi‑Fi 7, Bluetooth 5.4, NFC'],['Bộ nhớ','12GB RAM, 256GB UFS 4.0']] },
  4: { source:'https://www.oppo.com/vn/smartphones/series-find-x/find-x8-pro/specs/', specs:[['Màn hình','AMOLED 6,78 inch, 2780 × 1264, tối đa 120Hz'],['Chip','MediaTek Dimensity 9400'],['Camera sau','Bốn camera 50MP: chính OIS, siêu rộng, tele 3x OIS, tele 6x OIS'],['Camera trước','32MP'],['Pin và sạc','5.910mAh, SUPERVOOC 80W và AIRVOOC không dây 50W'],['Kháng nước bụi','IP68/IP69'],['Bộ nhớ','16GB RAM, 512GB UFS 4.0']] },
  5: { source:'https://support.apple.com/en-us/118551', specs:[['Màn hình','Liquid Retina 13,6 inch, 2560 × 1664, độ sáng 500 nit'],['Chip','Apple M3, CPU 8 lõi và GPU 8 lõi ở cấu hình cửa hàng'],['Bộ nhớ','8GB bộ nhớ thống nhất, SSD 256GB'],['Camera','FaceTime HD 1080p'],['Pin','Thời lượng công bố tối đa 18 giờ phát video'],['Kết nối','MagSafe 3, hai cổng Thunderbolt/USB 4, Wi‑Fi 6E, Bluetooth 5.3'],['Trọng lượng','Khoảng 1,24kg']] },
  6: { source:'https://rog.asus.com/us/laptops/rog-zephyrus/rog-zephyrus-g14-2024/spec/', specs:[['Màn hình','OLED 14 inch 3K (2880 × 1800), 16:10, 120Hz'],['Vi xử lý','AMD Ryzen 9 8945HS (tùy cấu hình)'],['Đồ họa','NVIDIA GeForce RTX 4060 Laptop GPU 8GB'],['Bộ nhớ','Cấu hình G14 2024 thường có RAM LPDDR5X và SSD PCIe 4.0; cấu hình có thể khác theo mã máy'],['Kết nối','USB-C, USB-A, HDMI, Wi‑Fi 6E, Bluetooth'],['Hệ điều hành','Windows 11']] },
  7: { source:'https://support.apple.com/en-ie/119892', specs:[['Màn hình','Ultra Retina XDR Tandem OLED 11 inch, ProMotion 10–120Hz'],['Độ phân giải','2420 × 1668, 264 ppi'],['Chip','Apple M4; bản 256GB có CPU 9 lõi, GPU 10 lõi'],['Camera sau','Camera Wide 12MP, LiDAR Scanner'],['Camera trước','12MP Ultra Wide đặt cạnh ngang'],['Kết nối','Wi‑Fi; USB‑C/Thunderbolt'],['Bộ nhớ','256GB']] },
  8: { source:'https://www.sony.com/electronics/support/wireless-headphones-bluetooth-headphones/wh-1000xm5/specifications', specs:[['Kiểu tai nghe','Tai nghe chụp tai không dây, chống ồn chủ động'],['Kết nối','Bluetooth 5.2; codec SBC, AAC, LDAC'],['Thời lượng pin','Tối đa 30 giờ khi bật chống ồn; 40 giờ khi tắt'],['Sạc','USB; thời gian sạc khoảng 3,5 giờ'],['Tính năng','Âm thanh môi trường, DSEE Extreme, điều khiển cảm ứng'],['Trọng lượng','Khoảng 250g']] },
  9: { source:'https://support.apple.com/en-euro/111834', specs:[['Chip','Apple H2; hộp sạc MagSafe có chip U1'],['Âm thanh','Chống ồn chủ động, Adaptive Audio, Transparency, âm thanh không gian cá nhân hóa'],['Kết nối','Bluetooth; ghép nối với thiết bị Apple'],['Chống bụi nước','IP54 cho tai nghe và hộp sạc USB‑C'],['Thời lượng pin','Nghe tối đa khoảng 6 giờ mỗi lần sạc; tổng thời gian phụ thuộc hộp sạc'],['Cổng sạc','USB‑C và sạc không dây MagSafe/Qi']] },
  10:{ source:'https://www.samsung.com/vn/tablets/galaxy-tab-s/galaxy-tab-s10-plus-gray-256gb-sm-x820nzaaxxv/', specs:[['Màn hình','Dynamic AMOLED 2X 12,4 inch, 2800 × 1752'],['Vi xử lý','MediaTek Dimensity 9300+ octa-core'],['Camera sau','13MP + 8MP; quay UHD 4K 30fps'],['Camera trước','12MP'],['Pin','10.090mAh'],['Bộ nhớ','12GB RAM, 256GB; hỗ trợ thẻ nhớ microSD'],['Phụ kiện','Hỗ trợ S Pen']] },
  16:{ source:'https://support.apple.com/en-la/121202', specs:[['Kích thước','45mm (tên mặt hàng cửa hàng)'],['Chip','Apple S10 SiP, Neural Engine 4 lõi'],['Màn hình','OLED Retina luôn bật; ấn phẩm Series 10 có mặt 42mm và 46mm'],['Tính năng sức khỏe','Nhịp tim, ECG, nhiệt độ, theo dõi giấc ngủ và hoạt động'],['Chống nước','Kháng nước 50m; có cảm biến độ sâu'],['Kết nối','GPS; bản Cellular tùy cấu hình'],['Lưu ý cấu hình','Trang hãng liệt kê cỡ 42mm/46mm; tên 45mm trong danh mục có thể là nhãn hàng nhập liệu.']] },
  17:{ source:'https://www.samsung.com/vn/audio-sound/galaxy-buds/galaxy-buds3-pro-silver-sm-r630nzaaxxv/', specs:[['Kiểu tai nghe','Tai nghe true wireless, chống ồn chủ động'],['Âm thanh','Loa hai chiều và âm thanh Hi-Fi 24-bit với thiết bị Galaxy tương thích'],['Kết nối','Bluetooth; ứng dụng Galaxy Wearable'],['Tính năng','Adaptive Noise Control, Voice Detect, 360 Audio'],['Chống nước','IP57 cho tai nghe'],['Tương thích','Android; một số tính năng tối ưu trên thiết bị Samsung Galaxy']] },
  18:{ source:'https://www.mi.com/global/product/xiaomi-smart-band-9-pro/', specs:[['Màn hình','AMOLED 1,74 inch, kính cong 2.5D'],['Theo dõi sức khỏe','Nhịp tim, SpO₂, giấc ngủ, mức độ căng thẳng'],['Thể thao','Hơn 150 chế độ; GNSS tích hợp và la bàn'],['Pin','Tối đa 21 ngày theo chế độ sử dụng thông thường của Xiaomi'],['Chống nước','5ATM'],['Kết nối','Bluetooth; tương thích Android và iOS qua ứng dụng Mi Fitness']] },
  19:{ source:'https://www.asus.com/jp/mobile-handhelds/phones/zenfone/zenfone-11-ultra/techspec/', specs:[['Màn hình','LTPO AMOLED 6,78 inch, FHD+, 1–120Hz (144Hz trong một số trò chơi)'],['Chip','Qualcomm Snapdragon 8 Gen 3'],['Camera sau','50MP chính chống rung gimbal + 13MP siêu rộng + tele 32MP zoom quang 3x'],['Camera trước','32MP RGBW'],['Pin','5.500mAh; sạc có dây 65W, không dây 15W'],['Kháng nước bụi','IP65/IP68'],['Bộ nhớ','16GB RAM; phiên bản lưu trữ tùy thị trường']] },
  20:{ source:'https://www.sony.com/electronics/support/wireless-headphones-bluetooth-headphones/linkbuds-s/specifications', specs:[['Kiểu tai nghe','True wireless, chống ồn chủ động và âm thanh môi trường'],['Kết nối','Bluetooth 5.2; SBC, AAC, LDAC, LC3'],['Thời lượng pin','Tối đa 6 giờ bật chống ồn, 9 giờ tắt chống ồn (tai nghe)'],['Chống nước','IPX4'],['Tính năng','DSEE Extreme, điều khiển cảm ứng, sạc qua USB-C']] }
};

const detailAliases = {11:16,12:17,13:18,14:19,15:20};
function renderProductDetail() {
  const params = new URLSearchParams(location.search);
  const requestedId = Number(params.get('id') || 1);
  const product = [...products, ...flashProducts].find(item => item.id === requestedId) || products[0];
  const catalogProduct = products.find(item => item.id === (detailAliases[requestedId] || requestedId)) || product;
  const facts = detailFacts[detailAliases[requestedId] || requestedId] || detailFacts[product.id];
  if (!facts) return;
  const title = product.name;
  const image = product.img;
  const price = product.price;
  const oldPrice = product.oldPrice;
  const picture = document.getElementById('mainImg');
  picture.src = image;
  picture.alt = title;
  const imagesByProduct = product.id === 1 ? [image, ...[1,2,3,4,5,6,7,8].map(n => `assets/images/product1/${n}.jpg`)] : [image];
  galleryData = imagesByProduct.map(src => ({src, thumb:src}));
  currentIdx = 0;
  buildThumbs();
  document.title = `${title} - TNAT`;
  document.querySelector('.product-title').textContent = title;
  document.querySelector('.price-main').textContent = fmt(price);
  document.querySelector('.price-old-tag').textContent = fmt(oldPrice);
  document.querySelector('.gallery-section-title').textContent = 'Hình ảnh sản phẩm';
  document.querySelector('.gallery-badge').textContent = product.badge === 'new' ? 'Mới' : product.badge === 'sale' ? `-${discount(price,oldPrice)}%` : 'Bán chạy';
  document.querySelector('.breadcrumb').innerHTML = `<a href="index.html">Trang chủ</a><i class="fas fa-chevron-right"></i><a href="index.html#products">${({phone:'Điện thoại',laptop:'Laptop',tablet:'Máy tính bảng',audio:'Âm thanh',watch:'Đồng hồ'})[catalogProduct.cat] || 'Sản phẩm'}</a><i class="fas fa-chevron-right"></i><span>${escapeHtml(title)}</span>`;
  document.querySelector('.rating-row .stars-display').textContent = '★'.repeat(catalogProduct.rating || 5);
  document.querySelector('.rating-score').textContent = `${(catalogProduct.rating || 5).toFixed(1)}/5`;
  document.querySelector('.rating-count').textContent = `(${catalogProduct.reviews || 0} đánh giá trên cửa hàng)`;
  document.querySelectorAll('.rating-links a')[0].textContent = 'Đánh giá';
  document.querySelectorAll('.rating-links a')[1].textContent = 'Thông tin';
  document.querySelectorAll('.rating-links a')[2].textContent = 'Thông số';
  document.querySelectorAll('.rating-links a')[3].remove();
  document.querySelector('.tradein-box').remove();
  document.querySelector('.price-block > span').remove();
  document.querySelector('.options-label').remove();
  document.getElementById('storageOpts').remove();
  document.querySelectorAll('.options-label')[0]?.remove();
  document.getElementById('colorOpts').remove();
  const promo = document.querySelector('.promo-section');
  const highlights = facts.specs.slice(0,3).map(([key,value]) => `${key.toLowerCase()}: ${value}`).join('; ');
  promo.innerHTML = `<div class="promo-section-title"><i class="fas fa-circle-info"></i> Thông tin sản phẩm</div><p class="detail-summary">${escapeHtml(title)} của ${escapeHtml(catalogProduct.brand)} nổi bật với ${escapeHtml(highlights)}. Thông số được tổng hợp từ nhà sản xuất; cấu hình có thể khác theo thị trường.</p><p class="detail-source">Nguồn thông số: <a href="${facts.source}" target="_blank" rel="noopener noreferrer">trang chính thức của nhà sản xuất <i class="fas fa-arrow-up-right-from-square"></i></a></p>`;
  document.querySelector('.specs-table').innerHTML = facts.specs.map(([key,value]) => `<tr><td>${escapeHtml(key)}</td><td>${escapeHtml(value)}</td></tr>`).join('');
  document.querySelector('.reviews-section h2').textContent = `Đánh giá ${title}`;
  document.querySelector('.reviews-total').textContent = `${catalogProduct.reviews || 0} lượt đánh giá trên cửa hàng`;
  document.querySelector('.reviews-avg').innerHTML = `${(catalogProduct.rating || 5).toFixed(1)}<span>/5</span>`;
  document.querySelector('.rating-bars').innerHTML = '<p class="review-data-note">Điểm và số lượt đánh giá lấy từ dữ liệu cửa hàng TNAT.</p>';
  document.querySelector('.reviews-by-category').innerHTML = `<div class="review-cat-title">Thông tin đánh giá</div><p class="review-data-note">Sản phẩm hiện có ${catalogProduct.reviews || 0} lượt đánh giá trong dữ liệu cửa hàng. Nội dung nhận xét chi tiết sẽ hiển thị tại đây khi cửa hàng có đánh giá.</p>`;
  const addButton = document.querySelector('.btn-add-cart');
  const buyButton = document.querySelector('.btn-buy-now');
  addButton.setAttribute('onclick',`addToCart(${requestedId})`);
  buyButton.setAttribute('onclick',`addToCart(${requestedId}); toggleCart()`);
}
renderProductDetail();
