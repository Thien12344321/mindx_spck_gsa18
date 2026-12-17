import { kiemTraDangNhap } from "./auth-check.js";
import { firebaseConfig } from "./firebase-config.js";
import { themVaoGioHang } from "./cart.js";
// =========================================================================
// BƯỚC 1: KHO DỮ LIỆU ĐẦY ĐỦ CHO TẤT CẢ CÁC DÒNG IPHONE (13 ĐẾN 17 & AIR)
// Ông chỉ cần thay đổi link ảnh và sửa lại giá tiền cho đúng thực tế nhé!
// =========================================================================
export const databaseProducts = {
    // ---------- DÒNG IPHONE 17 & AIR (CHUNG TRANG HTML) ----------
"17pro-256": {
        // 1. THÔNG TIN CƠ BẢN
        title: "iPhone 17 Pro",
        oldPrice: "32.990.000đ",
        storages: [
            { label: "256GB", price: "33.990.000đ" },
            { label: "512GB", price: "39.990.000đ" },
            { label: "1TB", price: "44.890.000đ" }
        ],
        colors: [
            { name: "Cam Vũ Trụ", hex: "#ff7701", img: "/img/ip17-promax-orange.webp" },
            { name: "Bạc", hex: "#afaeab", img: "/img/ip17-promax-lightgrey.webp" },
            { name: "Xanh Đậm", hex: "#2c364b", img: "/img/ip17-promax-blue-black.webp" }
        ],
        thumbnails: [
            "/img/ip17-promax-orange.webp",
            "/img/ip17-promax-detail1.webp",
            "/img/ip17-promax-detail2.webp",
            "/img/ip17-promax-detail3.webp",
            "/img/ip17-promax-detail4.webp",
            "/img/ip17-promax-detail5.webp",
            "/img/ip17-promax-detail6.webp",
            "/img/ip17-promax-detail7.webp",
            "/img/ip17-promax-detail8.webp",
            "/img/ip17-promax-detail9.webp",
            "/img/help.webp"
        ],

        // ================= THÊM MỚI TỪ ĐÂY =================

        // 2. ĐẶC ĐIỂM NỔI BẬT (Dạng mảng để render thành thẻ <ul><li>)
        highlights: [
            "Thiết kế khung Titanium Grade 5 siêu nhẹ, siêu bền vững.",
            "Chip A19 Pro mới nhất, hiệu năng vượt trội, hỗ trợ Apple Intelligence.",
            "Camera chính 48MP với khả năng chụp đêm xuất sắc và quay video Spatial.",
            "Màn hình Super Retina XDR 6.3 inch với ProMotion 120Hz mượt mà.",
            "Cổng sạc USB-C hỗ trợ truyền dữ liệu siêu tốc USB 3."
        ],

        // 3. MÔ TẢ SẢN PHẨM (Dạng chuỗi HTML hoặc mảng đoạn văn)
        // Dùng template literal (dấu ` `) để dễ viết nhiều dòng có thẻ HTML bên trong
        description: `
        <p><strong>iPhone 17 Pro</strong> đánh dấu một bước nhảy vọt về công nghệ với thiết kế Titanium hoàn toàn mới, mang lại cảm giác cầm nắm nhẹ nhàng nhưng vô cùng chắc chắn. Viền màn hình siêu mỏng giúp tối ưu không gian hiển thị mà không làm tăng kích thước tổng thể của máy.</p>
        <img src="../img/ip17-promax-detail2.webp" alt="Thiết kế iPhone 17 Pro">
        <p>Sức mạnh cốt lõi đến từ con chip <strong>A19 Pro</strong> được sản xuất trên tiến trình 3nm thế hệ thứ 2, cho phép xử lý mượt mà mọi tựa game AAA và các tác vụ AI phức tạp nhất. Hệ thống camera được nâng cấp toàn diện, đặc biệt là khả năng zoom quang học ấn tượng, giúp bạn bắt trọn mọi khoảnh khắc.</p>
    `,

        // 4. THÔNG SỐ KỸ THUẬT (Dạng mảng Object Key-Value)
        // Sẽ được render vào cái <div class="specs-list"> ở code HTML mới
        specifications: [
            { key: "Màn hình", value: "6.3 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Độ phân giải", value: "2622 x 1206 pixels" },
            { key: "Hệ điều hành", value: "iOS 26" },
            { key: "Chip xử lý (CPU)", value: "Apple A19 Pro 6 nhân" },
            { key: "RAM", value: "12 GB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 48 MP, Tele 48 MP (Zoom 4x)" },
            { key: "Camera trước", value: "18 MP" },
            { key: "Chất liệu", value: "Khung nhôm nguyên khối, Mặt kính Ceramic Shield 2" },
            { key: "Cổng kết nối", value: "Type-C (USB 3)" }
        ],

        // 5. RATING (Tùy chọn - nếu ông muốn mô phỏng điểm số cho từng máy)
        rating: {
            average: 4.8,
            total: 124,
            breakdown: {
                "5": 90, // 90% đánh giá 5 sao
                "4": 6,
                "3": 3,
                "2": 1,
                "1": 0
            }
        },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["256 GB", "512 GB", "1 TB"],
            ram: ["12 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "17-256": {
        title: "iPhone 17",
        oldPrice: "27.990.000đ",
        storages: [
            { label: "256GB", price: "23.990.000đ" },
            { label: "512GB", price: "30.990.000đ" }
        ],
        colors: [
            { name: "Tím Oải Hương", hex: "#E6E1F3", img: "/img/ip17-thg-purple.webp" },
            { name: "Xanh Lam Khói", hex: "#009ac9", img: "/img/ip17-thg-blue.webp" },
            { name: "Trắng", hex: "#ffffff", img: "/img/ip17-thg-white.webp" },
            { name: "Đen", hex: "#0d0c0c", img: "/img/ip17-thg-black.webp" },
            { name: "Xanh Lá Xô Thơm", hex: "#89b379", img: "/img/ip17-thg-green.webp" }
        ],
        thumbnails: [
            "/img/ip17-thg-purple.webp",
            "/img/ip17-thg-review-1.webp",
            "/img/ip17-thg-review-2.webp",
            "/img/ip17-thg-review-3.webp",
            "/img/ip17-thg-review-4.webp",
            "/img/ip17-thg-review1.webp",
            "/img/ip17-thg-review2.webp",
            "/img/ip17-thg-review3.webp",
            "/img/ip17-thg-review4.webp",
            "/img/ip17-thg-review5.webp",
            "/img/help.webp"
        ],

        // ================= BỔ SUNG CÁC PHẦN CÒN THIẾU =================

        // 1. Đặc điểm nổi bật (Render ra danh sách <ul> <li>)
        highlights: [
            "Màn hình OLED Super Retina XDR 6.3 inch sắc nét, hỗ trợ ProMotion nâng cấp.",
            "Chip Apple A19 tiến trình 3nm tối ưu hiệu năng và tiết kiệm pin vượt trội.",
            "Hệ thống camera kép 48MP cải tiến, hỗ trợ chụp đêm và quay video xóa phông đỉnh cao.",
            "Nút Action Button đa năng hỗ trợ tùy biến thao tác nhanh chóng.",
            "Tích hợp sẵn Apple Intelligence hỗ trợ xử lý công việc và chỉnh ảnh thông minh."
        ],

        // 2. Bài viết mô tả chi tiết (Render thẳng vào div #product-description)
        description: `
        <p><strong>iPhone 17</strong> sở hữu ngôn ngữ thiết kế hiện đại với mặt lưng kính nhám sang trọng kết hợp cùng khung nhôm cao cấp. Phiên bản năm nay mang đến dải màu sắc trẻ trung, nổi bật là màu <em>Tím Oải Hương</em> và <em>Xanh Lá Xô Thơm</em> thanh lịch.</p>
        <p>Được trang bị con chip <strong>Apple A19</strong> mạnh mẽ, iPhone 17 mang lại trải nghiệm mượt mà từ các tác vụ hàng ngày đến những tựa game đồ họa nặng. Khả năng tối ưu điện năng giúp thời lượng pin kéo dài cả ngày dài sử dụng mà không lo gián đoạn.</p>
        <p>Hệ thống camera kép nâng cấp mạnh mẽ với cảm biến chính 48MP giúp ghi lại mọi chi tiết rõ nét ngay cả trong điều kiện thiếu sáng. Đi kèm cổng kết nối USB-C tiện lợi và tính năng kết nối vệ tinh an toàn.</p>
    `,

        // 3. Thông số kỹ thuật (Render ra div list #product-specifications-container)
        specifications: [
            { key: "Màn hình", value: "6.3 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Độ phân giải", value: "2622 x 1206 Pixels" },
            { key: "Hệ điều hành", value: "iOS 26" },
            { key: "Chip xử lý (CPU)", value: "Apple A19" },
            { key: "Bộ nhớ trong", value: "256 GB" },
            { key: "Camera sau", value: "Chính 48 MP & Phụ 48 MP" },
            { key: "Camera trước", value: "18 MP" },
            { key: "Cổng sạc", value: "Type-C" },
            { key: "Kháng nước, bụi", value: "IP68" }
        ],

        // 4. Dữ liệu Đánh giá & Nhận xét
        rating: {
            average: 4.9,
            total: 86,
            breakdown: {
                "5": 80, // % số sao
                "4": 15,
                "3": 5,
                "2": 0,
                "1": 0
            }
        },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["256 GB", "512 GB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "17air-256": {
        title: "iPhone Air",
        oldPrice: "31.990.000đ",
        storages: [
            { label: "256GB", price: "22.990.000đ" },
            { label: "512GB", price: "28.990.000đ" },
            { label: "1TB", price: "31.990.000đ" }
        ],
        colors: [
            { name: "Trắng Mây", hex: "#feffff", img: "/img/ipair-white.webp" },
            { name: "Đen Không Gian", hex: "#141010", img: "/img/ipair-black.webp" },
            { name: "Xanh Da Trời", hex: "#ccedf7", img: "/img/ipair-blue.webp" },
            { name: "Vàng Nhạt", hex: "#f0f4e4", img: "/img/ipair-yellow.webp" }
        ],
        thumbnails: [
            "/img/ipair-blue.webp",
            "/img/ipair-1.webp",
            "/img/ipair-2.webp",
            "/img/ipair-3.webp",
            "/img/ipair-4.webp",
            "/img/ipair-5.webp",
            "/img/ipair-6.webp",
            "/img/ipair-7.webp",
            "/img/ipair-8.webp",
            "/img/ipair-9.webp",
            "/img/help.webp"
        ],

        // ================= BỔ SUNG ĐẦY ĐỦ THÔNG TIN =================

        // 1. Đặc điểm nổi bật
        highlights: [
            "Thiết kế mỏng nhẹ kỷ lục, mang lại cảm giác cầm nắm vô cùng thoải mái.",
            "Màn hình OLED Super Retina XDR sắc nét với viền siêu mỏng ấn tượng.",
            "Trang bị chip Apple A19 tối ưu hiệu năng vượt trội và tiết kiệm điện năng.",
            "Camera đơn cao cấp 48MP tích hợp công nghệ xử lý ảnh AI hiện đại.",
            "Tích hợp sẵn hệ thống Apple Intelligence hỗ trợ tác vụ thông minh."
        ],

        // 2. Bài viết mô tả chi tiết
        description: `
        <p><strong>iPhone Air</strong> đại diện cho bước tiến đột phá về ngôn ngữ thiết kế của Apple. Với độ mỏng ấn tượng cùng trọng lượng siêu nhẹ, sản phẩm mang lại sự tinh tế và mượt mà tối đa khi sử dụng hàng ngày.</p>
        <p>Dù sở hữu thân máy siêu mỏng, iPhone Air vẫn được trang bị sức mạnh đỉnh cao từ dòng chip <strong>Apple A19</strong>, đảm bảo xử lý mượt mà mọi ứng dụng đồ họa nặng lẫn các tác vụ trí tuệ nhân tạo Apple Intelligence.</p>
        <p>Hệ thống camera 48MP sắc nét hỗ trợ chụp ảnh chân thực, tối ưu thiếu sáng và quay video chất lượng cao, đáp ứng hoàn hảo nhu cầu sáng tạo nội dung của người dùng.</p>
    `,

        // 3. Thông số kỹ thuật (Cấu trúc Div Key-Value)
        specifications: [
            { key: "Màn hình", value: "6.5 inch, Super Retina XDR OLED" },
            { key: "Độ phân giải", value: "2736 x 1260 Pixels" },
            { key: "Hệ điều hành", value: "iOS 26" },
            { key: "Chip xử lý (CPU)", value: "Apple A19 Pro" },
            { key: "Bộ nhớ trong", value: "256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP" },
            { key: "Camera trước", value: "18 MP" },
            { key: "Cổng sạc", value: "Type-C (USB 2)" },
            { key: "Chất liệu", value: "Khung Titan & Mặt lưng kính Ceramic Shield" }
        ],

        // 4. Đánh giá & Nhận xét
        rating: {
            average: 4.8,
            total: 42,
            breakdown: {
                "5": 85,
                "4": 10,
                "3": 5,
                "2": 0,
                "1": 0
            }
        },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["256 GB", "512 GB", "1 TB"],
            ram: ["12 GB"],
            camera: [
                "Chụp xóa phông",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "17e-256": {
        title: "iPhone 17e",
        oldPrice: "Không có",
        storages: [
            { label: "256GB", price: "17.390.000đ" },
            { label: "512GB", price: "22.990.000đ" }
        ],
        colors: [
            { name: "Hồng", hex: "#fbc2d5", img: "/img/ip17e-pink.webp" },
            { name: "Trắng", hex: "#f7fffc", img: "/img/ip17e-white.webp" },
            { name: "Đen", hex: "#181616", img: "/img/ip17e-black.webp" }
        ],
        thumbnails: [
            "/img/ip17e-pink.webp",
            "/img/ip17e-1.jpg",
            "/img/ip17e-2.jpg",
            "/img/ip17e-3.jpg",
            "/img/ip17e-4.jpg",
            "/img/ip17e-5.jpg",
            "/img/ip17e-6.jpg",
            "/img/ip17e-7.jpg"
        ],

        // ================= BỔ SUNG ĐẦY ĐỦ THÔNG TIN =================

        highlights: [
            "Thiết kế nhỏ gọn, tiếp cận dòng iPhone thế hệ mới với mức giá tối ưu nhất.",
            "Màn hình OLED Super Retina XDR hiển thị màu sắc chân thực, sống động.",
            "Chip Apple A19 mạnh mẽ, đảm bảo hiệu năng mượt mà cho mọi tác vụ.",
            "Camera đơn 48MP chất lượng cao, hỗ trợ chụp đêm và quay video 4K sắc nét.",
            "Trang bị cổng sạc USB-C tiện lợi cùng thời lượng pin sử dụng cả ngày."
        ],

        description: `
        <p><strong>iPhone 17e</strong> là lựa chọn hoàn hảo cho những ai muốn trải nghiệm hệ sinh thái Apple hiện đại với chi phí hợp lý. Máy sở hữu thiết kế vuông vức thời thượng, mỏng nhẹ cùng các phiên bản màu sắc trẻ trung như <em>Hồng</em>, <em>Trắng</em> và <em>Đen</em>.</p>
        <p>Sở hữu vi xử lý <strong>Apple A19</strong>, iPhone 17e xử lý mượt mà mọi ứng dụng học tập, làm việc và giải trí hàng ngày. Khả năng tối ưu pin hiệu quả giúp bạn yên tâm sử dụng suốt ngày dài mà không lo hết pin.</p>
        <p>Hệ thống camera 48MP nâng cấp giúp ghi lại khoảnh khắc rõ nét, chân thực. Máy cũng tích hợp đầy đủ cổng USB-C tiện lợi và chuẩn kháng nước IP68 an toàn.</p>
    `,

        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED" },
            { key: "Độ phân giải", value: "2532 x 1170 Pixels" },
            { key: "Hệ điều hành", value: "iOS 26" },
            { key: "Chip xử lý (CPU)", value: "Apple A19" },
            { key: "Bộ nhớ trong", value: "256 GB / 512 GB" },
            { key: "Camera sau", value: "Chính 48 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C" },
            { key: "Kháng nước, bụi", value: "IP68" }
        ],

        rating: {
            average: 4.7,
            total: 35,
            breakdown: {
                "5": 75,
                "4": 20,
                "3": 5,
                "2": 0,
                "1": 0
            }
        },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["256 GB", "512 GB"],
            ram: ["8 GB"],
            camera: [
                "Chụp xóa phông",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["60Hz"]
        }
    },

    "17promax-256": {
        title: "iPhone 17 Promax",
        oldPrice: "37.990.000đ",
        image: "/img/ip17-promax-orange.webp",
        storages: [
            { label: "256GB", price: "35.990.000đ" },
            { label: "512GB", price: "42.990.000đ" },
            { label: "1TB", price: "48.890.000đ" },
            { label: "2TB", price: "60.590.000đ" }
        ],
        colors: [
            { name: "Cam Vũ Trụ", hex: "#ff7701", img: "/img/ip17-promax-orange.webp" },
            { name: "Bạc", hex: "#afaeab", img: "/img/ip17-promax-lightgrey.webp" },
            { name: "Xanh Đậm", hex: "#2c364b", img: "/img/ip17-promax-blue-black.webp" }
        ],
        thumbnails: [
            "/img/ip17-promax-orange.webp",
            "/img/ip17-promax-detail1.webp",
            "/img/ip17-promax-detail2.webp",
            "/img/ip17-promax-detail3.webp",
            "/img/ip17-promax-detail4.webp",
            "/img/ip17-promax-detail5.webp",
            "/img/ip17-promax-detail6.webp",
            "/img/ip17-promax-detail7.webp",
            "/img/ip17-promax-detail8.webp",
            "/img/ip17-promax-detail9.webp",
            "/img/help.webp"
        ],
        highlights: [
            "Khung vỏ Titanium Grade 5 siêu bền, thiết kế đẳng cấp hàng đầu.",
            "Màn hình lớn 6.9 inch Super Retina XDR với ProMotion 120Hz siêu mượt.",
            "Chip Apple A19 Pro 3nm mạnh mẽ nhất thế giới smartphone.",
            "Cụm 3 Camera 48MP đỉnh cao, hỗ trợ Zoom quang học vượt trội và quay video ProRES.",
            "Thời lượng pin khủng nhất từ trước đến nay trên dòng iPhone."
        ],
        description: `
            <p><strong>iPhone 17 Pro Max</strong> là đỉnh cao công nghệ của Apple, mang đến trải nghiệm thượng lưu với màn hình lớn 6.9 inch viền siêu mỏng và khung Titanium cao cấp cực kỳ sang trọng.</p>
            <p>Trái tim của máy là con chip <strong>Apple A19 Pro</strong> siêu khủng, cho phép xử lý mọi tựa game đồ họa nặng nhất hiện nay và tối ưu hóa tối đa các tính năng trí tuệ nhân tạo Apple Intelligence.</p>
            <p>Hệ thống 3 camera 48MP chuyên nghiệp hỗ trợ zoom quang học ấn tượng, khả năng quay phim chuẩn điện ảnh Spatial Video và chụp ảnh đêm cực kỳ sắc nét. Đây là thiết bị không thể thiếu cho các tín đồ công nghệ và sáng tạo nội dung.</p>
        `,
        specifications: [
            { key: "Màn hình", value: "6.9 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Độ phân giải", value: "2868 x 1320 Pixels" },
            { key: "Hệ điều hành", value: "iOS 26" },
            { key: "Chip xử lý (CPU)", value: "Apple A19 Pro" },
            { key: "Bộ nhớ trong", value: "256 GB / 512 GB / 1 TB / 2 TB" },
            { key: "Camera sau", value: "3 Camera 48 MP" },
            { key: "Camera trước", value: "18 MP" },
            { key: "Cổng sạc", value: "Type-C (USB 3)" },
            { key: "Chất liệu", value: "Khung nhôm nguyên khối & Mặt kính Ceramic Shield 2" }
        ],
        rating: {
            average: 5.0,
            total: 158,
            breakdown: { "5": 95, "4": 5, "3": 0, "2": 0, "1": 0 }
        },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
            ram: ["12 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "17pro-512": {
        title: "iPhone 17 Pro",
        oldPrice: "32.990.000đ",
        image: "/img/ip17-promax-orange.webp",
        storages: [
            { label: "256GB", price: "33.990.000đ" },
            { label: "512GB", price: "39.990.000đ" },
            { label: "1TB", price: "44.890.000đ" }
        ],
        colors: [
            { name: "Cam Vũ Trụ", hex: "#ff7701", img: "/img/ip17-promax-orange.webp" },
            { name: "Bạc", hex: "#afaeab", img: "/img/ip17-promax-lightgrey.webp" },
            { name: "Xanh Đậm", hex: "#2c364b", img: "/img/ip17-promax-blue-black.webp" }
        ],
        thumbnails: [
            "/img/ip17-promax-orange.webp",
            "/img/ip17-promax-detail1.webp",
            "/img/ip17-promax-detail2.webp",
            "/img/ip17-promax-detail3.webp",
            "/img/ip17-promax-detail4.webp",
            "/img/ip17-promax-detail5.webp",
            "/img/ip17-promax-detail6.webp",
            "/img/ip17-promax-detail7.webp",
            "/img/ip17-promax-detail8.webp",
            "/img/ip17-promax-detail9.webp",
            "/img/help.webp"
        ],
        highlights: [
            "Thiết kế khung Titanium Grade 5 siêu nhẹ, siêu bền vững.",
            "Chip A19 Pro mới nhất, hiệu năng vượt trội, hỗ trợ Apple Intelligence.",
            "Camera chính 48MP với khả năng chụp đêm xuất sắc và quay video Spatial.",
            "Màn hình Super Retina XDR 6.3 inch với ProMotion 120Hz mượt mà.",
            "Cổng sạc USB-C hỗ trợ truyền dữ liệu siêu tốc USB 3."
        ],
        description: `
            <p><strong>iPhone 17 Pro</strong> đánh dấu một bước nhảy vọt về công nghệ với thiết kế Titanium hoàn toàn mới, mang lại cảm giác cầm nắm nhẹ nhàng nhưng vô cùng chắc chắn. Viền màn hình siêu mỏng giúp tối ưu không gian hiển thị mà không làm tăng kích thước tổng thể của máy.</p>
            <img src="/img/ip17-promax-detail2.webp" alt="Thiết kế iPhone 17 Pro">
            <p>Sức mạnh cốt lõi đến từ con chip <strong>A19 Pro</strong> được sản xuất trên tiến trình 3nm thế hệ thứ 2, cho phép xử lý mượt mà mọi tựa game AAA và các tác vụ AI phức tạp nhất. Hệ thống camera được nâng cấp toàn diện, đặc biệt là khả năng zoom quang học ấn tượng, giúp bạn bắt trọn mọi khoảnh khắc.</p>
        `,
        specifications: [
            { key: "Màn hình", value: "6.3 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Độ phân giải", value: "2622 x 1206 pixels" },
            { key: "Hệ điều hành", value: "iOS 26" },
            { key: "Chip xử lý (CPU)", value: "Apple A19 Pro 6 nhân" },
            { key: "RAM", value: "12 GB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 48 MP, Tele 48 MP (Zoom 4x)" },
            { key: "Camera trước", value: "18 MP" },
            { key: "Chất liệu", value: "Khung nhôm nguyên khối, Mặt kính Ceramic Shield 2" },
            { key: "Cổng kết nối", value: "Type-C (USB 3)" }
        ],
        rating: {
            average: 4.8,
            total: 124,
            breakdown: { "5": 90, "4": 6, "3": 3, "2": 1, "1": 0 }
        },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["256 GB", "512 GB", "1 TB"],
            ram: ["12 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },


    // ----------------------------------ip 16---------------------------------------



 "16-256": {
        title: "iPhone 16",
        oldPrice: "22.990.000đ",
        image: "/img/ip16-thg-blue.webp",
        storages: [
            { label: "128GB", price: "20.990.000đ" },
            { label: "256GB", price: "22.190.000đ" },
            { label: "512GB", price: "26.990.000đ" }
        ],
        colors: [
            { name: "Xanh Lưu Ly", hex: "#09b8e8", img: "/img/ip16-thg-blue.webp" },
            { name: "Hồng", hex: "#fbc2d5", img: "/img/ip16-thg-pink.webp" },
            { name: "Xanh Mòng Két", hex: "#64d4b1", img: "/img/ip16-thg-lightblue.webp" },
            { name: "Trắng", hex: "#ffffff", img: "/img/ip16-thg-white.webp" },
            { name: "Đen", hex: "#323335", img: "/img/ip16-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip16-thg-blue.webp",
            "/img/ip16-1.webp",
            "/img/ip16-2.webp",
            "/img/ip16-3.webp",
            "/img/ip16-4.webp",
            "/img/ip16-5.webp",
            "/img/ip16-6.webp",
            "/img/ip16-7.webp",
            "/img/ip16-8.webp",
            "/img/ip16-9.webp"
        ],
        highlights: [
            "Nút Điều Khiển Camera (Camera Control) hoàn toàn mới hỗ trợ thao tác nhanh.",
            "Nút Thao Tác (Action Button) tùy chỉnh tiện lợi thay thế gạt rung truyền thống.",
            "Chip Apple A18 mạnh mẽ vượt trội, tối ưu tốt cho Apple Intelligence.",
            "Camera Fusion 48MP cho khả năng chụp ảnh sắc nét và quay video Spatial Video.",
            "Thời lượng pin cải tiến vượt bậc cùng vỏ nhôm chuẩn hàng không vũ trụ."
        ],
        description: `
            <p><strong>iPhone 16</strong> sở hữu diện mạo đột phá với cụm camera xếp dọc hiện đại, tích hợp nút <strong>Camera Control</strong> giúp bạn chụp ảnh và quay phim chỉ với một cú chạm nhẹ. Thiết kế mặt lưng kính pha màu cùng khung nhôm bền bỉ tạo nên phong cách trẻ trung, năng động.</p>
            <p>Sức mạnh từ chip <strong>Apple A18</strong> giúp máy xử lý mượt mà mọi tựa game nặng và hỗ trợ tối đa cho các tính năng trí tuệ nhân tạo. Màn hình Super Retina XDR sắc nét mang lại trải nghiệm thị giác ấn tượng.</p>
        `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 18" },
            { key: "Chip xử lý (CPU)", value: "Apple A18 (3nm)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "Chính 48 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C (USB 2)" }
        ],
        rating: { average: 4.8, total: 64, breakdown: { "5": 80, "4": 15, "3": 5, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["60Hz"]
        }
    },

    "16plus-128": {
        title: "iPhone 16 Plus",
        oldPrice: "25.990.000đ",
        image: "/img/ip16-thg-blue.webp",
        storages: [
            { label: "128GB", price: "24.490.000đ" },
            { label: "256GB", price: "26.990.000đ" },
            { label: "512GB", price: "28.990.000đ" }
        ],
        colors: [
            { name: "Xanh Lưu Ly", hex: "#09b8e8", img: "/img/ip16-thg-blue.webp" },
            { name: "Hồng", hex: "#fbc2d5", img: "/img/ip16-thg-pink.webp" },
            { name: "Xanh Mòng Két", hex: "#64d4b1", img: "/img/ip16-thg-lightblue.webp" },
            { name: "Trắng", hex: "#ffffff", img: "/img/ip16-thg-white.webp" },
            { name: "Đen", hex: "#323335", img: "/img/ip16-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip16-thg-blue.webp",
            "/img/ip16-1.webp",
            "/img/ip16-2.webp",
            "/img/ip16-3.webp",
            "/img/ip16-4.webp",
            "/img/ip16-5.webp",
            "/img/ip16-6.webp",
            "/img/ip16-7.webp",
            "/img/ip16-8.webp",
            "/img/ip16-9.webp"
        ],
        highlights: [
            "Màn hình lớn 6.7 inch hiển thị không gian rộng rãi, hình ảnh rực rỡ.",
            "Thời lượng pin trâu bậc nhất dòng iPhone, thoải mái sử dụng lên tới 2 ngày.",
            "Trang bị nút Camera Control và Action Button đa năng.",
            "Chip Apple A18 cực kỳ tối ưu nhiệt độ và tiết kiệm năng lượng.",
            "Cụm camera Fusion 48MP cải tiến chụp thiếu sáng siêu ấn tượng."
        ],
        description: `
            <p><strong>iPhone 16 Plus</strong> là sự lựa chọn hoàn hảo cho những ai yêu thích màn hình lớn 6.7 inch cùng viên pin cực kỳ bền bỉ. Mọi trải nghiệm xem phim, lướt web hay giải trí đều trở nên đã mắt hơn bao giờ hết.</p>
            <p>Trang bị con chip <strong>Apple A18</strong> thế hệ mới cùng nút điều khiển camera chuyên dụng, iPhone 16 Plus hứa hẹn mang đến trải nghiệm flagship cao cấp trong một mức giá dễ tiếp cận.</p>
        `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 18" },
            { key: "Chip xử lý (CPU)", value: "Apple A18 (3nm)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "Chính 48 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C" }
        ],
        rating: { average: 4.9, total: 42, breakdown: { "5": 90, "4": 10, "3": 0, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["60Hz"]
        }
    },

    "16pro-256": {
        title: "iPhone 16 Pro",
        oldPrice: "28.990.000đ",
        image: "/img/ip16-promax-dessert.webp",
        storages: [
            { label: "128GB", price: "23.990.000đ" },
            { label: "256GB", price: "27.990.000đ" },
            { label: "512GB", price: "31.990.000đ" },
            { label: "1TB", price: "35.990.000đ" }
        ],
        colors: [
            { name: "Titan Sa Mạc", hex: "#c2b29f", img: "/img/ip16-promax-dessert.webp" },
            { name: "Titan Tự Nhiên", hex: "#8e8d89", img: "/img/ip16-promax-titan.webp" },
            { name: "Titan Trắng", hex: "#f1f2ed", img: "/img/ip16-promax-white.webp" },
            { name: "Titan Đen", hex: "#3b3c3e", img: "/img/ip16-promax-black.webp" }
        ],
        thumbnails: [
            "/img/ip16-promax-dessert.webp",
            "/img/ip16prmx-1.webp",
            "/img/ip16prmx-2.webp",
            "/img/ip16prmx-3.webp",
            "/img/ip16prmx-4.webp",
            "/img/ip16prmx-5.webp",
            "/img/ip16prmx-6.webp",
            "/img/ip16prmx-7.webp",
            "/img/ip16prmx-8.webp",
            "/img/ip16prmx-9.webp"
        ],
        highlights: [
            "Màn hình nâng cấp lên 6.3 inch với viền siêu mỏng nhất trên smartphone.",
            "Chip Apple A18 Pro cân mọi tác vụ đồ họa và trí tuệ nhân tạo phức tạp.",
            "Camera Telephoto 5x cao cấp được đưa lên phiên bản Pro gọn nhẹ.",
            "Hỗ trợ quay video 4K 120 fps Dolby Vision đỉnh cao điện ảnh.",
            "Khung vỏ Titan Grade 5 siêu nhẹ, bền bỉ và sang trọng."
        ],
        description: `
            <p><strong>iPhone 16 Pro</strong> ghi điểm tuyệt đối nhờ màn hình được mở rộng lên 6.3 inch nhưng kích thước tổng thể vẫn rất gọn gàng. Khung Titan cao cấp kết hợp màu Titan Sa Mạc mới tạo nên vẻ đẹp vô cùng đẳng cấp.</p>
            <p>Máy sở hữu cụm camera nâng cấp vượt trội với cảm biến Ultra Wide 48MP và ống kính Zoom 5x, đi cùng con chip <strong>A18 Pro</strong> mạnh mẽ bậc nhất thế giới công nghệ hiện nay.</p>
        `,
        specifications: [
            { key: "Màn hình", value: "6.3 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 18" },
            { key: "Chip xử lý (CPU)", value: "Apple A18 Pro" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 48 MP, Tele 12 MP (Zoom 5x)" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C (USB 3)" }
        ],
        rating: { average: 4.9, total: 88, breakdown: { "5": 92, "4": 8, "3": 0, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "16plus-512": {
        title: "iPhone 16 Plus",
        oldPrice: "25.990.000đ",
        image: "/img/ip16-thg-blue.webp",
        storages: [
            { label: "128GB", price: "24.490.000đ" },
            { label: "256GB", price: "26.990.000đ" },
            { label: "512GB", price: "28.990.000đ" }
        ],
        colors: [
            { name: "Xanh Lưu Ly", hex: "#09b8e8", img: "/img/ip16-thg-blue.webp" },
            { name: "Hồng", hex: "#fbc2d5", img: "/img/ip16-thg-pink.webp" },
            { name: "Xanh Mòng Két", hex: "#64d4b1", img: "/img/ip16-thg-lightblue.webp" },
            { name: "Trắng", hex: "#ffffff", img: "/img/ip16-thg-white.webp" },
            { name: "Đen", hex: "#323335", img: "/img/ip16-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip16-thg-blue.webp",
            "/img/ip16-1.webp",
            "/img/ip16-2.webp",
            "/img/ip16-3.webp",
            "/img/ip16-4.webp",
            "/img/ip16-5.webp",
            "/img/ip16-6.webp",
            "/img/ip16-7.webp",
            "/img/ip16-8.webp",
            "/img/ip16-9.webp"
        ],
        highlights: [
            "Màn hình lớn 6.7 inch hiển thị không gian rộng rãi, hình ảnh rực rỡ.",
            "Thời lượng pin trâu bậc nhất dòng iPhone, thoải mái sử dụng lên tới 2 ngày.",
            "Trang bị nút Camera Control và Action Button đa năng.",
            "Chip Apple A18 cực kỳ tối ưu nhiệt độ và tiết kiệm năng lượng.",
            "Cụm camera Fusion 48MP cải tiến chụp thiếu sáng siêu ấn tượng."
        ],
        description: `
            <p><strong>iPhone 16 Plus</strong> là sự lựa chọn hoàn hảo cho những ai yêu thích màn hình lớn 6.7 inch cùng viên pin cực kỳ bền bỉ. Mọi trải nghiệm xem phim, lướt web hay giải trí đều trở nên đã mắt hơn bao giờ hết.</p>
            <p>Trang bị con chip <strong>Apple A18</strong> thế hệ mới cùng nút điều khiển camera chuyên dụng, iPhone 16 Plus hứa hẹn mang đến trải nghiệm flagship cao cấp trong một mức giá dễ tiếp cận.</p>
        `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 18" },
            { key: "Chip xử lý (CPU)", value: "Apple A18 (3nm)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "Chính 48 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C" }
        ],
        rating: { average: 4.9, total: 42, breakdown: { "5": 90, "4": 10, "3": 0, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["60Hz"]
        }
    },

    "16promax-256": {
        title: "iPhone 16 Promax",
        oldPrice: "39.990.000đ",
        image: "/img/ip16-promax-dessert.webp",
        storages: [
            { label: "256GB", price: "30.990.000đ" },
            { label: "512GB", price: "37.990.000đ" },
            { label: "1TB", price: "42.990.000đ" }
        ],
        colors: [
            { name: "Titan Sa Mạc", hex: "#c2b29f", img: "/img/ip16-promax-dessert.webp" },
            { name: "Titan Tự Nhiên", hex: "#8e8d89", img: "/img/ip16-promax-titan.webp" },
            { name: "Titan Trắng", hex: "#f1f2ed", img: "/img/ip16-promax-white.webp" },
            { name: "Titan Đen", hex: "#3b3c3e", img: "/img/ip16-promax-black.webp" }
        ],
        thumbnails: [
            "/img/ip16-promax-dessert.webp",
            "/img/ip16prmx-1.webp",
            "/img/ip16prmx-2.webp",
            "/img/ip16prmx-3.webp",
            "/img/ip16prmx-4.webp",
            "/img/ip16prmx-5.webp",
            "/img/ip16prmx-6.webp",
            "/img/ip16prmx-7.webp",
            "/img/ip16prmx-8.webp",
            "/img/ip16prmx-9.webp"
        ],
        highlights: [
            "Màn hình lớn kỷ lục 6.9 inch cùng công nghệ ProMotion 120Hz mượt mà.",
            "Thời lượng pin đỉnh nhất lịch sử iPhone, xem video liên tục tới 33 giờ.",
            "Sức mạnh vô địch từ chip Apple A18 Pro tối ưu cho Apple Intelligence.",
            "Nút Điều Khiển Camera chuyên nghiệp cùng 4 micro chất lượng studio.",
            "Khung Titan cao cấp kết hợp mặt kính Ceramic Shield thế hệ mới."
        ],
        description: `
            <p><strong>iPhone 16 Pro Max</strong> là mẫu smartphone cao cấp nhất của Apple với màn hình được nâng lên kích thước khổng lồ 6.9 inch nhưng vẫn đảm bảo viền siêu mỏng quyến rũ.</p>
            <p>Trang bị hệ thống camera chuyên nghiệp, khả năng quay phim 4K 120fps đỉnh cao và thời lượng pin vượt trội, đây chính là siêu phẩm hoàn hảo dành cho người dùng đam mê công nghệ đỉnh cao.</p>
        `,
        specifications: [
            { key: "Màn hình", value: "6.9 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 18" },
            { key: "Chip xử lý (CPU)", value: "Apple A18 Pro" },
            { key: "Bộ nhớ trong", value: "256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 48 MP, Tele 12 MP (Zoom 5x)" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C (USB 3)" }
        ],
        rating: { average: 5.0, total: 210, breakdown: { "5": 96, "4": 4, "3": 0, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["256 GB", "512 GB", "1 TB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "16promax-512": {
        title: "iPhone 16 Promax",
        oldPrice: "39.990.000đ",
        image: "/img/ip16-promax-dessert.webp",
        storages: [
            { label: "256GB", price: "30.990.000đ" },
            { label: "512GB", price: "37.990.000đ" },
            { label: "1TB", price: "42.990.000đ" }
        ],
        colors: [
            { name: "Titan Sa Mạc", hex: "#c2b29f", img: "/img/ip16-promax-dessert.webp" },
            { name: "Titan Tự Nhiên", hex: "#8e8d89", img: "/img/ip16-promax-titan.webp" },
            { name: "Titan Trắng", hex: "#f1f2ed", img: "/img/ip16-promax-white.webp" },
            { name: "Titan Đen", hex: "#3b3c3e", img: "/img/ip16-promax-black.webp" }
        ],
        thumbnails: [
            "/img/ip16-promax-dessert.webp",
            "/img/ip16prmx-1.webp",
            "/img/ip16prmx-2.webp",
            "/img/ip16prmx-3.webp",
            "/img/ip16prmx-4.webp",
            "/img/ip16prmx-5.webp",
            "/img/ip16prmx-6.webp",
            "/img/ip16prmx-7.webp",
            "/img/ip16prmx-8.webp",
            "/img/ip16prmx-9.webp"
        ],
        highlights: [
            "Màn hình lớn kỷ lục 6.9 inch cùng công nghệ ProMotion 120Hz mượt mà.",
            "Thời lượng pin đỉnh nhất lịch sử iPhone, xem video liên tục tới 33 giờ.",
            "Sức mạnh vô địch từ chip Apple A18 Pro tối ưu cho Apple Intelligence.",
            "Nút Điều Khiển Camera chuyên nghiệp cùng 4 micro chất lượng studio.",
            "Khung Titan cao cấp kết hợp mặt kính Ceramic Shield thế hệ mới."
        ],
        description: `
            <p><strong>iPhone 16 Pro Max</strong> là mẫu smartphone cao cấp nhất của Apple với màn hình được nâng lên kích thước khổng lồ 6.9 inch nhưng vẫn đảm bảo viền siêu mỏng quyến rũ.</p>
            <p>Trang bị hệ thống camera chuyên nghiệp, khả năng quay phim 4K 120fps đỉnh cao và thời lượng pin vượt trội, đây chính là siêu phẩm hoàn hảo dành cho người dùng đam mê công nghệ đỉnh cao.</p>
        `,
        specifications: [
            { key: "Màn hình", value: "6.9 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 18" },
            { key: "Chip xử lý (CPU)", value: "Apple A18 Pro" },
            { key: "Bộ nhớ trong", value: "256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 48 MP, Tele 12 MP (Zoom 5x)" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C (USB 3)" }
        ],
        rating: { average: 5.0, total: 210, breakdown: { "5": 96, "4": 4, "3": 0, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["256 GB", "512 GB", "1 TB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "16e-256": {
        title: "iPhone 16e",
        oldPrice: "Không có",
        image: "/img/ip16e-black.webp",
        storages: [
            { label: "128GB", price: "13.690.000đ" },
            { label: "256GB", price: "16.190.000đ" }
        ],
        colors: [
            { name: "Trắng", hex: "#ffffff", img: "/img/ip16e-white.webp" },
            { name: "Đen", hex: "#131414", img: "/img/ip16e-black.webp" }
        ],
        thumbnails: [
            "/img/ip16e-black.webp",
            "/img/ip16e-1.webp",
            "/img/ip16e-2.webp",
            "/img/ip16e-3.webp",
            "/img/ip16e-4.webp",
            "/img/ip16e-5.webp",
            "/img/ip16e-6.webp",
            "/img/ip16e-7.webp",
            "/img/ip16e-8.webp"
        ],
        highlights: [
            "Dòng iPhone thế hệ mới có giá thành tiếp cận tốt nhất.",
            "Sở hữu chip Apple A18 hỗ trợ đầy đủ các tính năng thông minh.",
            "Thiết kế trẻ trung, siêu bền bỉ với khả năng kháng nước IP68.",
            "Camera 48MP chất lượng cao đáp ứng tốt nhu cầu chụp ảnh hàng ngày.",
            "Tích hợp cổng sạc USB-C hiện đại chuẩn hóa kết nối."
        ],
        description: `
            <p><strong>iPhone 16e</strong> được sinh ra để mang đến trải nghiệm iPhone thế hệ mới với mức chi phí tối ưu. Máy giữ nguyên thiết kế hiện đại, mỏng nhẹ cùng hai gam màu Đen & Trắng tối giản sang trọng.</p>
            <p>Cấu hình mạnh mẽ nhờ con chip <strong>Apple A18</strong> giúp giải quyết tốt các nhu cầu học tập, làm việc và giải trí mượt mà dài lâu.</p>
        `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 18" },
            { key: "Chip xử lý (CPU)", value: "Apple A18" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB" },
            { key: "Camera sau", value: "Chính 48 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C" }
        ],
        rating: { average: 4.7, total: 28, breakdown: { "5": 78, "4": 18, "3": 4, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: true,   // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB"],
            ram: ["8 GB"],
            camera: [
                "Chụp xóa phông",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["60Hz"]
        }
    },






    //   --------------------------------IP 15 SERIES--------------------------------


"15plus-128": {
        title: "iPhone 15 Plus",
        oldPrice: "22.990.000đ",
        image: "/img/ip15-thg-pink.webp",
        storages: [
            { label: "128GB", price: "17.690.000đ" },
            { label: "256GB", price: "21.290.000đ" },
            { label: "512GB", price: "23.590.000đ" }
        ],
        colors: [
            { name: "Hồng", hex: "#fecad5", img: "/img/ip15-thg-pink.webp" },
            { name: "Xanh Lá", hex: "#caedd4", img: "/img/ip15-thg-green.webp" },
            { name: "Xanh Dương", hex: "#d3e5f2", img: "/img/ip15-thg-blue.webp" },
            { name: "Vàng", hex: "#fef3bd", img: "/img/ip15-thg-yellow.webp" },
            { name: "Đen", hex: "#32353c", img: "/img/ip15-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip15-thg-pink.webp",
            "/img/ip15-1.webp",
            "/img/ip15-2.png",
            "/img/ip15-3.webp",
            "/img/ip15-4.webp",
            "/img/ip15-5.webp",
            "/img/ip15-6.webp",
            "/img/ip15-7.webp",
            "/img/ip15-8.webp"
        ],
        highlights: [
            "Màn hình rộng 6.7 inch kết hợp thiết kế Dynamic Island hiện đại.",
            "Thời lượng pin vô cùng ấn tượng, đáp ứng tối đa nhu cầu giải trí.",
            "Camera 48MP hỗ trợ Zoom quang học 2x nét căng.",
            "Cổng sạc USB-C tương thích linh hoạt với nhiều thiết bị.",
            "Mặt lưng kính nhám cùng các sắc màu Pastel trẻ trung."
        ],
        description: `
        <p><strong>iPhone 15 Plus</strong> hứa hẹn mang tới không gian giải trí đỉnh cao với màn hình lớn 6.7 inch. Thiết kế bo cong nhẹ ở cạnh góc giúp việc cầm nắm một chiếc máy cỡ lớn trở nên vô cùng thoải mái.</p>
        <p>Sự kết hợp giữa chip <strong>A16 Bionic</strong> và viên pin lớn giúp bạn tự tin chiến game, xem phim suốt cả ngày dài mà không lo sạc lại.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 17" },
            { key: "Chip xử lý (CPU)", value: "Apple A16 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "Chính 48 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C" }
        ],
        rating: { average: 4.8, total: 54, breakdown: { "5": 82, "4": 15, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["60Hz"]
        }
    },

    "15promax-512": {
        title: "iPhone 15 Pro Max",
        oldPrice: "34.990.000đ",
        image: "/img/ip15-promax-titan.webp",
        storages: [
            { label: "256GB", price: "24.990.000đ" },
            { label: "512GB", price: "28.490.000đ" },
            { label: "1TB", price: "31.990.000đ" }
        ],
        colors: [
            { name: "Titan Tự Nhiên", hex: "#8a857e", img: "/img/ip15-promax-titan.webp" },
            { name: "Titan Xanh", hex: "#2f4452", img: "/img/ip15-promax-blue-titan.webp" },
            { name: "Titan Trắng", hex: "#ecece7", img: "/img/ip15-promax-white-titan.webp" },
            { name: "Titan Đen", hex: "#3c3d3a", img: "/img/ip15-promax-black-titan.webp" }
        ],
        thumbnails: [
            "/img/ip15-promax-titan.webp",
            "/img/ip15pr-1.webp",
            "/img/ip15pr-2.webp",
            "/img/ip15pr-3.webp",
            "/img/ip15pr-4.webp",
            "/img/ip15pr-5.webp",
            "/img/ip15pr-6.webp",
            "/img/ip15pr-7.webp",
            "/img/ip15pr-8.webp"
        ],
        highlights: [
            "Ống kính Tele tiềm vọng hỗ trợ Zoom quang học lên đến 5x ấn tượng.",
            "Khung viền Titan cao cấp giúp máy nhẹ hơn đáng kể so với thế hệ tiền nhiệm.",
            "Chip A17 Pro đồ họa siêu cấp, thỏa sức chơi game nặng.",
            "Màn hình 6.7 inch sắc nét, độ sáng tối đa 2000 nits ngoài trời.",
            "Cổng sạc Type-C chuẩn USB 3 tốc độ cao."
        ],
        description: `
        <p><strong>iPhone 15 Pro Max</strong> khẳng định vị thế dẫn đầu nhờ hệ thống ống kính Zoom 5x đỉnh cao, khung viền Titan cao cấp vừa nhẹ vừa sang trọng cùng con chip <strong>A17 Pro</strong> vượt trội.</p>
        <p>Đây là sự lựa chọn số 1 cho người dùng mong muốn sở hữu flagship toàn diện từ thiết kế, hiệu năng đến khả năng quay chụp chuyên nghiệp.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 17" },
            { key: "Chip xử lý (CPU)", value: "Apple A17 Pro" },
            { key: "Bộ nhớ trong", value: "256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 12 MP, Tele 12 MP (Zoom 5x)" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C (USB 3)" }
        ],
        rating: { average: 4.9, total: 180, breakdown: { "5": 94, "4": 6, "3": 0, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["256 GB", "512 GB", "1 TB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "15-256": {
        title: "iPhone 15",
        oldPrice: "22.990.000đ",
        image: "/img/ip15-thg-pink.webp",
        storages: [
            { label: "128GB", price: "17.690.000đ" },
            { label: "256GB", price: "20.290.000đ" },
            { label: "512GB", price: "23.590.000đ" }
        ],
        colors: [
            { name: "Hồng", hex: "#fecad5", img: "/img/ip15-thg-pink.webp" },
            { name: "Xanh Lá", hex: "#caedd4", img: "/img/ip15-thg-green.webp" },
            { name: "Xanh Dương", hex: "#d3e5f2", img: "/img/ip15-thg-blue.webp" },
            { name: "Vàng", hex: "#fef3bd", img: "/img/ip15-thg-yellow.webp" },
            { name: "Đen", hex: "#32353c", img: "/img/ip15-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip15-thg-pink.webp",
            "/img/ip15-1.webp",
            "/img/ip15-2.png",
            "/img/ip15-3.webp",
            "/img/ip15-4.webp",
            "/img/ip15-5.webp",
            "/img/ip15-6.webp",
            "/img/ip15-7.webp",
            "/img/ip15-8.webp"
        ],
        highlights: [
            "Màn hình Dynamic Island thông minh xuất hiện lần đầu trên bản tiêu chuẩn.",
            "Camera chính 48MP chụp ảnh độ phân giải siêu cao sắc nét.",
            "Chuyển đổi sang cổng sạc USB-C tiện lợi và đồng bộ.",
            "Mặt lưng kính pha màu mịn nhám chống bám vân tay cao cấp.",
            "Chip A16 Bionic hiệu năng mượt mà, tiết kiệm năng lượng."
        ],
        description: `
        <p><strong>iPhone 15</strong> mang lại bước nhảy vọt với màn hình <strong>Dynamic Island</strong> độc đáo cùng mặt lưng kính pha màu sang trọng. Máy mang lại cảm giác cầm nắm vô cùng êm tay nhờ thiết kế bo cong mới.</p>
        <p>Được trang bị camera 48MP nâng cấp và cổng USB-C tiện ích, iPhone 15 là sự kết hợp hoàn hảo giữa thẩm mỹ thời thượng và tính năng tiện dụng.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 17" },
            { key: "Chip xử lý (CPU)", value: "Apple A16 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "Chính 48 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C" }
        ],
        rating: { average: 4.8, total: 112, breakdown: { "5": 85, "4": 12, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["60Hz"]
        }
    },

    "15pro-1tb": {
        title: "iPhone 15 Pro",
        oldPrice: "25.990.000đ",
        image: "/img/ip15-promax-titan.webp",
        storages: [
            { label: "128GB", price: "22.990.000đ" },
            { label: "256GB", price: "24.990.000đ" },
            { label: "512GB", price: "28.490.000đ" },
            { label: "1TB", price: "31.990.000đ" }
        ],
        colors: [
            { name: "Titan Tự Nhiên", hex: "#8a857e", img: "/img/ip15-promax-titan.webp" },
            { name: "Titan Xanh", hex: "#2f4452", img: "/img/ip15-promax-blue-titan.webp" },
            { name: "Titan Trắng", hex: "#ecece7", img: "/img/ip15-promax-white-titan.webp" },
            { name: "Titan Đen", hex: "#3c3d3a", img: "/img/ip15-promax-black-titan.webp" }
        ],
        thumbnails: [
            "/img/ip15-promax-titan.webp",
            "/img/ip15pr-1.webp",
            "/img/ip15pr-2.webp",
            "/img/ip15pr-3.webp",
            "/img/ip15pr-4.webp",
            "/img/ip15pr-5.webp",
            "/img/ip15pr-6.webp",
            "/img/ip15pr-7.webp",
            "/img/ip15pr-8.webp"
        ],
        highlights: [
            "Khung Titan tiên tiến giúp trọng lượng máy nhẹ hơn rõ rệt.",
            "Nút Action Button lần đầu xuất hiện hỗ trợ cài đặt nhanh linh hoạt.",
            "Chip Apple A17 Pro 3nm đem lại khả năng chơi game Ray Tracing đỉnh cao.",
            "Cổng USB-C tốc độ truyền dữ liệu USB 3 cực nhanh.",
            "Màn hình ProMotion 120Hz mượt mà cùng Always-On Display."
        ],
        description: `
        <p><strong>iPhone 15 Pro</strong> mở ra kỷ nguyên mới với chất liệu Titan cao cấp siêu nhẹ và siêu bền. Nút <strong>Action Button</strong> đa năng thay thế cần gạt truyền thống giúp mở nhanh camera, đèn pin hay các tác vụ yêu thích.</p>
        <p>Sức mạnh từ chip <strong>A17 Pro</strong> giúp xử lý các dòng game đồ họa console ngay trên điện thoại một cách mượt mà.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 17" },
            { key: "Chip xử lý (CPU)", value: "Apple A17 Pro (3nm)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 12 MP, Tele 12 MP (Zoom 3x)" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C (USB 3)" }
        ],
        rating: { average: 4.9, total: 95, breakdown: { "5": 90, "4": 8, "3": 2, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "15-128": {
        title: "iPhone 15",
        oldPrice: "22.990.000đ",
        image: "/img/ip15-thg-pink.webp",
        storages: [
            { label: "128GB", price: "17.690.000đ" },
            { label: "256GB", price: "20.290.000đ" },
            { label: "512GB", price: "23.590.000đ" }
        ],
        colors: [
            { name: "Hồng", hex: "#fecad5", img: "/img/ip15-thg-pink.webp" },
            { name: "Xanh Lá", hex: "#caedd4", img: "/img/ip15-thg-green.webp" },
            { name: "Xanh Dương", hex: "#d3e5f2", img: "/img/ip15-thg-blue.webp" },
            { name: "Vàng", hex: "#fef3bd", img: "/img/ip15-thg-yellow.webp" },
            { name: "Đen", hex: "#32353c", img: "/img/ip15-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip15-thg-pink.webp",
            "/img/ip15-1.webp",
            "/img/ip15-2.png",
            "/img/ip15-3.webp",
            "/img/ip15-4.webp",
            "/img/ip15-5.webp",
            "/img/ip15-6.webp",
            "/img/ip15-7.webp",
            "/img/ip15-8.webp"
        ],
        highlights: [
            "Màn hình Dynamic Island thông minh xuất hiện lần đầu trên bản tiêu chuẩn.",
            "Camera chính 48MP chụp ảnh độ phân giải siêu cao sắc nét.",
            "Chuyển đổi sang cổng sạc USB-C tiện lợi và đồng bộ.",
            "Mặt lưng kính pha màu mịn nhám chống bám vân tay cao cấp.",
            "Chip A16 Bionic hiệu năng mượt mà, tiết kiệm năng lượng."
        ],
        description: `
        <p><strong>iPhone 15</strong> mang lại bước nhảy vọt với màn hình <strong>Dynamic Island</strong> độc đáo cùng mặt lưng kính pha màu sang trọng. Máy mang lại cảm giác cầm nắm vô cùng êm tay nhờ thiết kế bo cong mới.</p>
        <p>Được trang bị camera 48MP nâng cấp và cổng USB-C tiện ích, iPhone 15 là sự kết hợp hoàn hảo giữa thẩm mỹ thời thượng và tính năng tiện dụng.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 17" },
            { key: "Chip xử lý (CPU)", value: "Apple A16 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "Chính 48 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C" }
        ],
        rating: { average: 4.8, total: 112, breakdown: { "5": 85, "4": 12, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["60Hz"]
        }
    },

    "15plus-512": {
        title: "iPhone 15 Plus",
        oldPrice: "22.990.000đ",
        image: "/img/ip15-thg-pink.webp",
        storages: [
            { label: "128GB", price: "17.690.000đ" },
            { label: "256GB", price: "21.290.000đ" },
            { label: "512GB", price: "23.590.000đ" }
        ],
        colors: [
            { name: "Hồng", hex: "#fecad5", img: "/img/ip15-thg-pink.webp" },
            { name: "Xanh Lá", hex: "#caedd4", img: "/img/ip15-thg-green.webp" },
            { name: "Xanh Dương", hex: "#d3e5f2", img: "/img/ip15-thg-blue.webp" },
            { name: "Vàng", hex: "#fef3bd", img: "/img/ip15-thg-yellow.webp" },
            { name: "Đen", hex: "#32353c", img: "/img/ip15-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip15-thg-pink.webp",
            "/img/ip15-1.webp",
            "/img/ip15-2.png",
            "/img/ip15-3.webp",
            "/img/ip15-4.webp",
            "/img/ip15-5.webp",
            "/img/ip15-6.webp",
            "/img/ip15-7.webp",
            "/img/ip15-8.webp"
        ],
        highlights: [
            "Màn hình rộng 6.7 inch kết hợp thiết kế Dynamic Island hiện đại.",
            "Thời lượng pin vô cùng ấn tượng, đáp ứng tối đa nhu cầu giải trí.",
            "Camera 48MP hỗ trợ Zoom quang học 2x nét căng.",
            "Cổng sạc USB-C tương thích linh hoạt với nhiều thiết bị.",
            "Mặt lưng kính nhám cùng các sắc màu Pastel trẻ trung."
        ],
        description: `
        <p><strong>iPhone 15 Plus</strong> hứa hẹn mang tới không gian giải trí đỉnh cao với màn hình lớn 6.7 inch. Thiết kế bo cong nhẹ ở cạnh góc giúp việc cầm nắm một chiếc máy cỡ lớn trở nên vô cùng thoải mái.</p>
        <p>Sự kết hợp giữa chip <strong>A16 Bionic</strong> và viên pin lớn giúp bạn tự tin chiến game, xem phim suốt cả ngày dài mà không lo sạc lại.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 17" },
            { key: "Chip xử lý (CPU)", value: "Apple A16 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "Chính 48 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C" }
        ],
        rating: { average: 4.8, total: 54, breakdown: { "5": 82, "4": 15, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["60Hz"]
        }
    },

    "15pro-256": {
        title: "iPhone 15 Pro",
        oldPrice: "25.990.000đ",
        image: "/img/ip15-promax-titan.webp",
        storages: [
            { label: "128GB", price: "22.990.000đ" },
            { label: "256GB", price: "24.990.000đ" },
            { label: "512GB", price: "28.490.000đ" },
            { label: "1TB", price: "31.990.000đ" }
        ],
        colors: [
            { name: "Titan Tự Nhiên", hex: "#8a857e", img: "/img/ip15-promax-titan.webp" },
            { name: "Titan Xanh", hex: "#2f4452", img: "/img/ip15-promax-blue-titan.webp" },
            { name: "Titan Trắng", hex: "#ecece7", img: "/img/ip15-promax-white-titan.webp" },
            { name: "Titan Đen", hex: "#3c3d3a", img: "/img/ip15-promax-black-titan.webp" }
        ],
        thumbnails: [
            "/img/ip15-promax-titan.webp",
            "/img/ip15pr-1.webp",
            "/img/ip15pr-2.webp",
            "/img/ip15pr-3.webp",
            "/img/ip15pr-4.webp",
            "/img/ip15pr-5.webp",
            "/img/ip15pr-6.webp",
            "/img/ip15pr-7.webp",
            "/img/ip15pr-8.webp"
        ],
        highlights: [
            "Khung Titan tiên tiến giúp trọng lượng máy nhẹ hơn rõ rệt.",
            "Nút Action Button lần đầu xuất hiện hỗ trợ cài đặt nhanh linh hoạt.",
            "Chip Apple A17 Pro 3nm đem lại khả năng chơi game Ray Tracing đỉnh cao.",
            "Cổng USB-C tốc độ truyền dữ liệu USB 3 cực nhanh.",
            "Màn hình ProMotion 120Hz mượt mà cùng Always-On Display."
        ],
        description: `
        <p><strong>iPhone 15 Pro</strong> mở ra kỷ nguyên mới với chất liệu Titan cao cấp siêu nhẹ và siêu bền. Nút <strong>Action Button</strong> đa năng thay thế cần gạt truyền thống giúp mở nhanh camera, đèn pin hay các tác vụ yêu thích.</p>
        <p>Sức mạnh từ chip <strong>A17 Pro</strong> giúp xử lý các dòng game đồ họa console ngay trên điện thoại một cách mượt mà.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 17" },
            { key: "Chip xử lý (CPU)", value: "Apple A17 Pro (3nm)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 12 MP, Tele 12 MP (Zoom 3x)" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C (USB 3)" }
        ],
        rating: { average: 4.9, total: 95, breakdown: { "5": 90, "4": 8, "3": 2, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "15promax-256": {
        title: "iPhone 15 Pro Max",
        oldPrice: "34.990.000đ",
        image: "/img/ip15-promax-titan.webp",
        storages: [
            { label: "256GB", price: "24.990.000đ" },
            { label: "512GB", price: "28.490.000đ" },
            { label: "1TB", price: "31.990.000đ" }
        ],
        colors: [
            { name: "Titan Tự Nhiên", hex: "#8a857e", img: "/img/ip15-promax-titan.webp" },
            { name: "Titan Xanh", hex: "#2f4452", img: "/img/ip15-promax-blue-titan.webp" },
            { name: "Titan Trắng", hex: "#ecece7", img: "/img/ip15-promax-white-titan.webp" },
            { name: "Titan Đen", hex: "#3c3d3a", img: "/img/ip15-promax-black-titan.webp" }
        ],
        thumbnails: [
            "/img/ip15-promax-titan.webp",
            "/img/ip15pr-1.webp",
            "/img/ip15pr-2.webp",
            "/img/ip15pr-3.webp",
            "/img/ip15pr-4.webp",
            "/img/ip15pr-5.webp",
            "/img/ip15pr-6.webp",
            "/img/ip15pr-7.webp",
            "/img/ip15pr-8.webp"
        ],
        highlights: [
            "Ống kính Tele tiềm vọng hỗ trợ Zoom quang học lên đến 5x ấn tượng.",
            "Khung viền Titan cao cấp giúp máy nhẹ hơn đáng kể so với thế hệ tiền nhiệm.",
            "Chip A17 Pro đồ họa siêu cấp, thỏa sức chơi game nặng.",
            "Màn hình 6.7 inch sắc nét, độ sáng tối đa 2000 nits ngoài trời.",
            "Cổng sạc Type-C chuẩn USB 3 tốc độ cao."
        ],
        description: `
        <p><strong>iPhone 15 Pro Max</strong> khẳng định vị thế dẫn đầu nhờ hệ thống ống kính Zoom 5x đỉnh cao, khung viền Titan cao cấp vừa nhẹ vừa sang trọng cùng con chip <strong>A17 Pro</strong> vượt trội.</p>
        <p>Đây là sự lựa chọn số 1 cho người dùng mong muốn sở hữu flagship toàn diện từ thiết kế, hiệu năng đến khả năng quay chụp chuyên nghiệp.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 17" },
            { key: "Chip xử lý (CPU)", value: "Apple A17 Pro" },
            { key: "Bộ nhớ trong", value: "256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 12 MP, Tele 12 MP (Zoom 5x)" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C (USB 3)" }
        ],
        rating: { average: 4.9, total: 180, breakdown: { "5": 94, "4": 6, "3": 0, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["256 GB", "512 GB", "1 TB"],
            ram: ["8 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "15-512": {
        title: "iPhone 15",
        oldPrice: "22.990.000đ",
        image: "/img/ip15-thg-pink.webp",
        storages: [
            { label: "128GB", price: "17.690.000đ" },
            { label: "256GB", price: "20.290.000đ" },
            { label: "512GB", price: "23.590.000đ" }
        ],
        colors: [
            { name: "Hồng", hex: "#fecad5", img: "/img/ip15-thg-pink.webp" },
            { name: "Xanh Lá", hex: "#caedd4", img: "/img/ip15-thg-green.webp" },
            { name: "Xanh Dương", hex: "#d3e5f2", img: "/img/ip15-thg-blue.webp" },
            { name: "Vàng", hex: "#fef3bd", img: "/img/ip15-thg-yellow.webp" },
            { name: "Đen", hex: "#32353c", img: "/img/ip15-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip15-thg-pink.webp",
            "/img/ip15-1.webp",
            "/img/ip15-2.png",
            "/img/ip15-3.webp",
            "/img/ip15-4.webp",
            "/img/ip15-5.webp",
            "/img/ip15-6.webp",
            "/img/ip15-7.webp",
            "/img/ip15-8.webp"
        ],
        highlights: [
            "Màn hình Dynamic Island thông minh xuất hiện lần đầu trên bản tiêu chuẩn.",
            "Camera chính 48MP chụp ảnh độ phân giải siêu cao sắc nét.",
            "Chuyển đổi sang cổng sạc USB-C tiện lợi và đồng bộ.",
            "Mặt lưng kính pha màu mịn nhám chống bám vân tay cao cấp.",
            "Chip A16 Bionic hiệu năng mượt mà, tiết kiệm năng lượng."
        ],
        description: `
        <p><strong>iPhone 15</strong> mang lại bước nhảy vọt với màn hình <strong>Dynamic Island</strong> độc đáo cùng mặt lưng kính pha màu sang trọng. Máy mang lại cảm giác cầm nắm vô cùng êm tay nhờ thiết kế bo cong mới.</p>
        <p>Được trang bị camera 48MP nâng cấp và cổng USB-C tiện ích, iPhone 15 là sự kết hợp hoàn hảo giữa thẩm mỹ thời thượng và tính năng tiện dụng.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 17" },
            { key: "Chip xử lý (CPU)", value: "Apple A16 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "Chính 48 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Type-C" }
        ],
        rating: { average: 4.8, total: 112, breakdown: { "5": 85, "4": 12, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["60Hz"]
        }
    },







    // -----------------------------------ip14-------------------------------------

"14-128": {
        title: "iPhone 14",
        oldPrice: "15.990.000đ",
        image: "/img/ip14-thg-blue.webp",
        storages: [
            { label: "128GB", price: "13.990.000đ" },
            { label: "256GB", price: "15.990.000đ" }
        ],
        colors: [
            { name: "Trắng", hex: "#f5f3f0", img: "/img/ip14-thg-white.webp" },
            { name: "Xanh", hex: "#a0b4c7", img: "/img/ip14-thg-blue.webp" },
            { name: "Đỏ", hex: "#e11d2a", img: "/img/ip14-thg-red.webp" },
            { name: "Vàng", hex: "#e1e43e", img: "/img/ip14-thg-yellow.webp" },
            { name: "Tím", hex: "#b98fe3", img: "/img/ip14-thg-purple.webp" },
            { name: "Đen", hex: "#211e1f", img: "/img/ip14-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip14-thg-blue.webp",
            "/img/ip14-1.webp",
            "/img/ip14-2.webp",
            "/img/ip14-3.webp",
            "/img/ip14-4.webp",
            "/img/ip14-5.webp",
            "/img/ip14-6.webp",
            "/img/ip14-7.webp",
            "/img/ip14-8.webp",
            "/img/ip14-9.webp"
        ],
        highlights: [
            "Tính năng Action Mode quay video chống rung siêu mượt như Gimbal.",
            "Nâng cấp tính năng phát hiện va chạm an toàn (Crash Detection).",
            "Camera Photonic Engine tối ưu chụp ảnh thiếu sáng rõ rệt.",
            "Chip A15 Bionic (5 lõi GPU) xử lý đồ họa mượt mà.",
            "Thời lượng pin cải thiện tốt hơn thế hệ trước."
        ],
        description: `
        <p><strong>iPhone 14</strong> giữ phong cách thiết kế nhỏ gọn quen thuộc nhưng được nâng cấp mạnh mẽ ở khả năng nhiếp ảnh với thuật toán <strong>Photonic Engine</strong> và chế độ quay video chống rung <strong>Action Mode</strong> xuất sắc.</p>
        <p>Một sự lựa chọn vừa túi tiền, ổn định và đáp ứng hoàn hảo mọi nhu cầu sử dụng hàng ngày.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 16" },
            { key: "Chip xử lý (CPU)", value: "Apple A15 Bionic (5-core GPU)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB" },
            { key: "Camera sau", value: "Chính 12 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.7, total: 76, breakdown: { "5": 78, "4": 18, "3": 4, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["60Hz"]
        }
    },

    "14pro-256": {
        title: "iPhone 14 Pro",
        oldPrice: "25.990.000đ",
        image: "/img/ip14-promax-purple.webp",
        storages: [
            { label: "128GB", price: "21.990.000đ" },
            { label: "256GB", price: "23.990.000đ" },
            { label: "512GB", price: "27.990.000đ" },
            { label: "1TB", price: "31.990.000đ" }
        ],
        colors: [
            { name: "Bạc", hex: "#f1f2ed", img: "/img/ip14-promax-white.webp" },
            { name: "Tím", hex: "#513c4d", img: "/img/ip14-promax-purple.webp" },
            { name: "Vàng", hex: "#f4e0c7", img: "/img/ip14-promax-gold.webp" },
            { name: "Đen", hex: "#3b3c3e", img: "/img/ip14-promax-black.webp" }
        ],
        thumbnails: [
            "/img/ip14-promax-purple.webp",
            "/img/ip14pr-1.webp",
            "/img/ip14pr-2.webp",
            "/img/ip14pr-3.webp",
            "/img/ip14pr-4.webp",
            "/img/ip14pr-5.webp",
            "/img/ip14pr-6.webp",
            "/img/ip14pr-7.webp",
            "/img/ip14pr-8.webp",
            "/img/ip14pr-9.webp",
            "/img/ip14pr-10.webp",
            "/img/ip14pr-11.webp"
        ],
        highlights: [
            "Đột phá với màn hình Dynamic Island tương tác linh hoạt.",
            "Camera 48MP đầu tiên trên iPhone cho chi tiết hình ảnh vượt trội.",
            "Tính năng Always-On Display tiện lợi theo dõi thông báo.",
            "Chip Apple A16 Bionic hiệu năng cực kỳ mạnh mẽ.",
            "Màu Tím Deep Purple quyến rũ và độc đáo."
        ],
        description: `
        <p><strong>iPhone 14 Pro</strong> đánh dấu màn lột xăm lớn của Apple khi thay thế phần tai thỏ bằng <strong>Dynamic Island</strong> thông minh. Cụm camera được nâng cấp lên 48MP giúp chụp ảnh sắc nét từng chi tiết.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 16" },
            { key: "Chip xử lý (CPU)", value: "Apple A16 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 12 MP, Tele 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.8, total: 102, breakdown: { "5": 86, "4": 11, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
            ram: ["6 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "14-256": {
        title: "iPhone 14",
        oldPrice: "15.990.000đ",
        image: "/img/ip14-thg-blue.webp",
        storages: [
            { label: "128GB", price: "13.990.000đ" },
            { label: "256GB", price: "15.990.000đ" }
        ],
        colors: [
            { name: "Trắng", hex: "#f5f3f0", img: "/img/ip14-thg-white.webp" },
            { name: "Xanh", hex: "#a0b4c7", img: "/img/ip14-thg-blue.webp" },
            { name: "Đỏ", hex: "#e11d2a", img: "/img/ip14-thg-red.webp" },
            { name: "Vàng", hex: "#e1e43e", img: "/img/ip14-thg-yellow.webp" },
            { name: "Tím", hex: "#b98fe3", img: "/img/ip14-thg-purple.webp" },
            { name: "Đen", hex: "#211e1f", img: "/img/ip14-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip14-thg-blue.webp",
            "/img/ip14-1.webp",
            "/img/ip14-2.webp",
            "/img/ip14-3.webp",
            "/img/ip14-4.webp",
            "/img/ip14-5.webp",
            "/img/ip14-6.webp",
            "/img/ip14-7.webp",
            "/img/ip14-8.webp",
            "/img/ip14-9.webp"
        ],
        highlights: [
            "Tính năng Action Mode quay video chống rung siêu mượt như Gimbal.",
            "Nâng cấp tính năng phát hiện va chạm an toàn (Crash Detection).",
            "Camera Photonic Engine tối ưu chụp ảnh thiếu sáng rõ rệt.",
            "Chip A15 Bionic (5 lõi GPU) xử lý đồ họa mượt mà.",
            "Thời lượng pin cải thiện tốt hơn thế hệ trước."
        ],
        description: `
        <p><strong>iPhone 14</strong> giữ phong cách thiết kế nhỏ gọn quen thuộc nhưng được nâng cấp mạnh mẽ ở khả năng nhiếp ảnh với thuật toán <strong>Photonic Engine</strong> và chế độ quay video chống rung <strong>Action Mode</strong> xuất sắc.</p>
        <p>Một sự lựa chọn vừa túi tiền, ổn định và đáp ứng hoàn hảo mọi nhu cầu sử dụng hàng ngày.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 16" },
            { key: "Chip xử lý (CPU)", value: "Apple A15 Bionic (5-core GPU)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB" },
            { key: "Camera sau", value: "Chính 12 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.7, total: 76, breakdown: { "5": 78, "4": 18, "3": 4, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["60Hz"]
        }
    },


    "14pro-512": {
        title: "iPhone 14 Pro",
        oldPrice: "25.990.000đ",
        image: "/img/ip14-promax-white.webp",
        storages: [
            { label: "128GB", price: "21.990.000đ" },
            { label: "256GB", price: "23.990.000đ" },
            { label: "512GB", price: "27.990.000đ" },
            { label: "1TB", price: "31.990.000đ" }
        ],
        colors: [
            { name: "Bạc", hex: "#f1f2ed", img: "/img/ip14-promax-white.webp" },
            { name: "Tím", hex: "#513c4d", img: "/img/ip14-promax-purple.webp" },
            { name: "Vàng", hex: "#f4e0c7", img: "/img/ip14-promax-gold.webp" },
            { name: "Đen", hex: "#3b3c3e", img: "/img/ip14-promax-black.webp" }
        ],
        thumbnails: [
            "/img/ip14-promax-purple.webp",
            "/img/ip14pr-1.webp",
            "/img/ip14pr-2.webp",
            "/img/ip14pr-3.webp",
            "/img/ip14pr-4.webp",
            "/img/ip14pr-5.webp",
            "/img/ip14pr-6.webp",
            "/img/ip14pr-7.webp",
            "/img/ip14pr-8.webp",
            "/img/ip14pr-9.webp",
            "/img/ip14pr-10.webp",
            "/img/ip14pr-11.webp"
        ],
        highlights: [
            "Đột phá với màn hình Dynamic Island tương tác linh hoạt.",
            "Camera 48MP đầu tiên trên iPhone cho chi tiết hình ảnh vượt trội.",
            "Tính năng Always-On Display tiện lợi theo dõi thông báo.",
            "Chip Apple A16 Bionic hiệu năng cực kỳ mạnh mẽ.",
            "Màu Tím Deep Purple quyến rũ và độc đáo."
        ],
        description: `
        <p><strong>iPhone 14 Pro</strong> đánh dấu màn lột xăm lớn của Apple khi thay thế phần tai thỏ bằng <strong>Dynamic Island</strong> thông minh. Cụm camera được nâng cấp lên 48MP giúp chụp ảnh sắc nét từng chi tiết.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 16" },
            { key: "Chip xử lý (CPU)", value: "Apple A16 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 12 MP, Tele 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.8, total: 102, breakdown: { "5": 86, "4": 11, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
            ram: ["6 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "14plus-128": {
        title: "iPhone 14 Plus",
        oldPrice: "15.990.000đ",
        image: "/img/ip14-thg-white.webp",
        storages: [
            { label: "128GB", price: "15.990.000đ" },
            { label: "256GB", price: "17.790.000đ" }
        ],
        colors: [
            { name: "Trắng", hex: "#f5f3f0", img: "/img/ip14-thg-white.webp" },
            { name: "Xanh", hex: "#a0b4c7", img: "/img/ip14-thg-blue.webp" },
            { name: "Đỏ", hex: "#e11d2a", img: "/img/ip14-thg-red.webp" },
            { name: "Vàng", hex: "#e1e43e", img: "/img/ip14-thg-yellow.webp" },
            { name: "Tím", hex: "#b98fe3", img: "/img/ip14-thg-purple.webp" },
            { name: "Đen", hex: "#211e1f", img: "/img/ip14-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip14-thg-blue.webp",
            "/img/ip14-1.webp",
            "/img/ip14-2.webp",
            "/img/ip14-3.webp",
            "/img/ip14-4.webp",
            "/img/ip14-5.webp",
            "/img/ip14-6.webp",
            "/img/ip14-7.webp",
            "/img/ip14-8.webp",
            "/img/ip14-9.webp"
        ],
        highlights: [
            "Màn hình lớn 6.7 inch sắc nét mang lại trải nghiệm xem đã mắt.",
            "Pin siêu trâu, đáp ứng hoàn hảo cho nhu cầu dùng cường độ cao.",
            "Trọng lượng nhẹ hơn bản Pro Max giúp cầm nắm lâu không mỏi.",
            "Chế độ Action Mode chống rung quay phim đỉnh cao.",
            "Trang bị các màu sắc nổi bật như Tím, Vàng, Xanh."
        ],
        description: `
        <p><strong>iPhone 14 Plus</strong> là món quà tuyệt vời dành cho người thích màn hình to và pin trâu nhưng lại không muốn cầm một chiếc máy quá nặng. Trọng lượng nhẹ nhàng giúp việc sử dụng bằng một tay vô cùng thoải mái.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 16" },
            { key: "Chip xử lý (CPU)", value: "Apple A15 Bionic (5-core GPU)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB" },
            { key: "Camera sau", value: "Chính 12 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.8, total: 45, breakdown: { "5": 82, "4": 15, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["60Hz"]
        }
    },

    "14promax-256": {
        title: "iPhone 14 Promax",
        oldPrice: "27.990.000đ",
        image: "/img/ip14-promax-white.webp",
        storages: [
            { label: "128GB", price: "23.990.000đ" },
            { label: "256GB", price: "25.990.000đ" },
            { label: "512GB", price: "29.990.000đ" },
            { label: "1TB", price: "32.990.000đ" }
        ],
        colors: [
            { name: "Bạc", hex: "#f1f2ed", img: "/img/ip14-promax-white.webp" },
            { name: "Tím", hex: "#513c4d", img: "/img/ip14-promax-purple.webp" },
            { name: "Vàng", hex: "#f4e0c7", img: "/img/ip14-promax-gold.webp" },
            { name: "Đen", hex: "#3b3c3e", img: "/img/ip14-promax-black.webp" }
        ],
        thumbnails: [
            "/img/ip14-promax-purple.webp",
            "/img/ip14pr-1.webp",
            "/img/ip14pr-2.webp",
            "/img/ip14pr-3.webp",
            "/img/ip14pr-4.webp",
            "/img/ip14pr-5.webp",
            "/img/ip14pr-6.webp",
            "/img/ip14pr-7.webp",
            "/img/ip14pr-8.webp",
            "/img/ip14pr-9.webp",
            "/img/ip14pr-10.webp",
            "/img/ip14pr-11.webp"
        ],
        highlights: [
            "Màn hình 6.7 inch hiển thị ProMotion 120Hz mượt mà.",
            "Thiết kế Dynamic Island sang trọng, thu hút mọi ánh nhìn.",
            "Camera chính 48MP hỗ trợ chụp ProRAW chuyên nghiệp.",
            "Thời lượng pin trâu dùng tạc ga không lo hết năng lượng.",
            "Khung thép không gỉ bóng bẩy và cứng cáp."
        ],
        description: `
        <p><strong>iPhone 14 Pro Max</strong> là mẫu điện thoại cực kỳ thành công của Apple nhờ thiết kế Dynamic Island mới mẻ, camera 48MP đỉnh cao cùng thời lượng pin vô cùng bền bỉ.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 16" },
            { key: "Chip xử lý (CPU)", value: "Apple A16 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 12 MP, Tele 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.9, total: 160, breakdown: { "5": 91, "4": 9, "3": 0, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
            ram: ["6 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },

    "14plus-256": {
        title: "iPhone 14 Plus",
        oldPrice: "15.990.000đ",
        image: "/img/ip14-thg-white.webp",
        storages: [
            { label: "128GB", price: "15.990.000đ" },
            { label: "256GB", price: "17.790.000đ" }
        ],
        colors: [
            { name: "Trắng", hex: "#f5f3f0", img: "/img/ip14-thg-white.webp" },
            { name: "Xanh", hex: "#a0b4c7", img: "/img/ip14-thg-blue.webp" },
            { name: "Đỏ", hex: "#e11d2a", img: "/img/ip14-thg-red.webp" },
            { name: "Vàng", hex: "#e1e43e", img: "/img/ip14-thg-yellow.webp" },
            { name: "Tím", hex: "#b98fe3", img: "/img/ip14-thg-purple.webp" },
            { name: "Đen", hex: "#211e1f", img: "/img/ip14-thg-black.webp" }
        ],
        thumbnails: [
            "/img/ip14-thg-blue.webp",
            "/img/ip14-1.webp",
            "/img/ip14-2.webp",
            "/img/ip14-3.webp",
            "/img/ip14-4.webp",
            "/img/ip14-5.webp",
            "/img/ip14-6.webp",
            "/img/ip14-7.webp",
            "/img/ip14-8.webp",
            "/img/ip14-9.webp"
        ],
        highlights: [
            "Màn hình lớn 6.7 inch sắc nét mang lại trải nghiệm xem đã mắt.",
            "Pin siêu trâu, đáp ứng hoàn hảo cho nhu cầu dùng cường độ cao.",
            "Trọng lượng nhẹ hơn bản Pro Max giúp cầm nắm lâu không mỏi.",
            "Chế độ Action Mode chống rung quay phim đỉnh cao.",
            "Trang bị các màu sắc nổi bật như Tím, Vàng, Xanh."
        ],
        description: `
        <p><strong>iPhone 14 Plus</strong> là món quà tuyệt vời dành cho người thích màn hình to và pin trâu nhưng lại không muốn cầm một chiếc máy quá nặng. Trọng lượng nhẹ nhàng giúp việc sử dụng bằng một tay vô cùng thoải mái.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 16" },
            { key: "Chip xử lý (CPU)", value: "Apple A15 Bionic (5-core GPU)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB" },
            { key: "Camera sau", value: "Chính 12 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.8, total: 45, breakdown: { "5": 82, "4": 15, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["60Hz"]
        }
    },

    "14promax-512": {
        title: "iPhone 14 Promax",
        oldPrice: "27.990.000đ",
        image: "/img/ip14-promax-white.webp",
        storages: [
            { label: "128GB", price: "23.990.000đ" },
            { label: "256GB", price: "25.990.000đ" },
            { label: "512GB", price: "29.990.000đ" },
            { label: "1TB", price: "32.990.000đ" }
        ],
        colors: [
            { name: "Bạc", hex: "#f1f2ed", img: "/img/ip14-promax-white.webp" },
            { name: "Tím", hex: "#513c4d", img: "/img/ip14-promax-purple.webp" },
            { name: "Vàng", hex: "#f4e0c7", img: "/img/ip14-promax-gold.webp" },
            { name: "Đen", hex: "#3b3c3e", img: "/img/ip14-promax-black.webp" }
        ],
        thumbnails: [
            "/img/ip14-promax-purple.webp",
            "/img/ip14pr-1.webp",
            "/img/ip14pr-2.webp",
            "/img/ip14pr-3.webp",
            "/img/ip14pr-4.webp",
            "/img/ip14pr-5.webp",
            "/img/ip14pr-6.webp",
            "/img/ip14pr-7.webp",
            "/img/ip14pr-8.webp",
            "/img/ip14pr-9.webp",
            "/img/ip14pr-10.webp",
            "/img/ip14pr-11.webp"
        ],
        highlights: [
            "Màn hình 6.7 inch hiển thị ProMotion 120Hz mượt mà.",
            "Thiết kế Dynamic Island sang trọng, thu hút mọi ánh nhìn.",
            "Camera chính 48MP hỗ trợ chụp ProRAW chuyên nghiệp.",
            "Thời lượng pin trâu dùng tạc ga không lo hết năng lượng.",
            "Khung thép không gỉ bóng bẩy và cứng cáp."
        ],
        description: `
        <p><strong>iPhone 14 Pro Max</strong> là mẫu điện thoại cực kỳ thành công của Apple nhờ thiết kế Dynamic Island mới mẻ, camera 48MP đỉnh cao cùng thời lượng pin vô cùng bền bỉ.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 16" },
            { key: "Chip xử lý (CPU)", value: "Apple A16 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB / 1 TB" },
            { key: "Camera sau", value: "Chính 48 MP, Góc rộng 12 MP, Tele 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.9, total: 160, breakdown: { "5": 91, "4": 9, "3": 0, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
            ram: ["6 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Dynamic Island"],
            refresh: ["120Hz"]
        }
    },







    // ------------------------------------ip13---------------------------------------


"13-256": {
        title: "iPhone 13",
        oldPrice: "15.990.000đ",
        image: "/img/ip13-thg-pink.webp",
        storages: [
            { label: "128GB", price: "12.390.000đ" },
            { label: "256GB", price: "14.990.000đ" }
        ],
        colors: [
            { name: "Hồng", hex: "#fae0e4", img: "/img/ip13-thg-pink.webp" },
            { name: "Xanh Dương", hex: "#276081", img: "/img/ip13-thg-blue.webp" },
            { name: "Đen", hex: "#1d2327", img: "/img/ip13-thg-black.webp" },
            { name: "Đỏ", hex: "#962828", img: "/img/ip13-thg-red.webp" },
            { name: "Xanh Lá", hex: "#215a29", img: "/img/ip13-thg-green.webp" },
            { name: "Trắng", hex: "#ecf2f6", img: "/img/ip13-thg-white.webp" }
        ],
        thumbnails: [
            "/img/ip13-thg-black.webp",
            "/img/ip13-1.webp",
            "/img/ip13-2.webp",
            "/img/ip13-3.webp",
            "/img/ip13-4.webp",
            "/img/ip13-5.webp",
            "/img/ip13-6.webp",
            "/img/ip13-7.webp",
            "/img/ip13-8.webp",
            "/img/ip13-9.webp"
        ],
        highlights: [
            "Thiết kế camera chéo đặc trưng, tai thỏ thu nhỏ 20%.",
            "Công nghệ chống rung dịch chuyển cảm biến (Sensor-Shift) cao cấp.",
            "Chế độ Điện Ảnh (Cinematic Mode) quay video làm mờ hậu cảnh ấn tượng.",
            "Chip A15 Bionic mượt mà, dùng ổn định trong nhiều năm.",
            "Thời lượng pin tăng đáng kể so với thế hệ iPhone 12."
        ],
        description: `
        <p><strong>iPhone 13</strong> là sự lựa chọn quốc dân nhờ mức giá cực kỳ hợp lý nhưng vẫn mang lại cấu hình mạnh mẽ với chip A15 Bionic, khả năng chụp ảnh đẹp và dung lượng pin rất tốt.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 15" },
            { key: "Chip xử lý (CPU)", value: "Apple A15 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB" },
            { key: "Camera sau", value: "Chính 12 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.8, total: 140, breakdown: { "5": 84, "4": 13, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB"],
            ram: ["4 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["60Hz"]
        }
    },

    "13pro-256": {
        title: "iPhone 13 Pro",
        oldPrice: "20.990.000đ",
        image: "/img/ip13-promax-blue.webp",
        storages: [
            { label: "128GB", price: "16.990.000đ" },
            { label: "256GB", price: "18.990.000đ" },
            { label: "512GB", price: "20.990.000đ" }
        ],
        colors: [
            { name: "Xanh Dương", hex: "#a7c1d4", img: "/img/ip13-promax-blue.webp" },
            { name: "Vàng", hex: "#f9e5c9", img: "/img/ip13-promax-gold.webp" },
            { name: "Xám", hex: "#4e4e4e", img: "/img/ip13-promax-black.webp" },
            { name: "Xanh Lá", hex: "#335831", img: "/img/ip13-promax-green.webp" },
            { name: "Bạc", hex: "#ececec", img: "/img/ip13-promax-lightgrey.webp" }
        ],
        thumbnails: [
            "/img/ip13-promax-blue.webp",
            "/img/ip13pr-1.webp",
            "/img/ip13pr-2.webp",
            "/img/ip13pr-3.webp",
            "/img/ip13pr-4.webp",
            "/img/ip13pr-5.webp",
            "/img/ip13pr-6.webp",
            "/img/ip13pr-7.webp",
            "/img/ip13pr-8.webp",
            "/img/ip13pr-9.webp",
            "/img/ip13pr-10.webp",
            "/img/ip13pr-11.webp"
        ],
        highlights: [
            "Màn hình ProMotion 120Hz lần đầu xuất hiện siêu mượt mà.",
            "Chế độ chụp cận cảnh Macro chi tiết cực kỳ ấn tượng.",
            "Khung thép không gỉ bền bỉ, mặt lưng kính nhám cao cấp.",
            "Chip A15 Bionic với 5 nhân GPU thỏa sức chơi game.",
            "Màu Xanh Sierra Blue siêu thời thượng."
        ],
        description: `
        <p><strong>iPhone 13 Pro</strong> đánh dấu bước tiến lớn với màn hình ProMotion 120Hz mượt mà và khả năng chụp ảnh cận cảnh Macro độc đáo, mang lại trải nghiệm đỉnh cao trong tầm giá.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 15" },
            { key: "Chip xử lý (CPU)", value: "Apple A15 Bionic (5-core GPU)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "3 Camera 12 MP (Góc rộng, Siêu rộng, Tele 3x)" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.8, total: 88, breakdown: { "5": 85, "4": 12, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["120Hz"]
        }
    },

    "13-128": {
        title: "iPhone 13",
        oldPrice: "15.990.000đ",
        image: "/img/ip13-thg-pink.webp",
        storages: [
            { label: "128GB", price: "12.390.000đ" },
            { label: "256GB", price: "14.990.000đ" }
        ],
        colors: [
            { name: "Hồng", hex: "#fae0e4", img: "/img/ip13-thg-pink.webp" },
            { name: "Xanh Dương", hex: "#276081", img: "/img/ip13-thg-blue.webp" },
            { name: "Đen", hex: "#1d2327", img: "/img/ip13-thg-black.webp" },
            { name: "Đỏ", hex: "#962828", img: "/img/ip13-thg-red.webp" },
            { name: "Xanh Lá", hex: "#215a29", img: "/img/ip13-thg-green.webp" },
            { name: "Trắng", hex: "#ecf2f6", img: "/img/ip13-thg-white.webp" }
        ],
        thumbnails: [
            "/img/ip13-thg-black.webp",
            "/img/ip13-1.webp",
            "/img/ip13-2.webp",
            "/img/ip13-3.webp",
            "/img/ip13-4.webp",
            "/img/ip13-5.webp",
            "/img/ip13-6.webp",
            "/img/ip13-7.webp",
            "/img/ip13-8.webp",
            "/img/ip13-9.webp"
        ],
        highlights: [
            "Thiết kế camera chéo đặc trưng, tai thỏ thu nhỏ 20%.",
            "Công nghệ chống rung dịch chuyển cảm biến (Sensor-Shift) cao cấp.",
            "Chế độ Điện Ảnh (Cinematic Mode) quay video làm mờ hậu cảnh ấn tượng.",
            "Chip A15 Bionic mượt mà, dùng ổn định trong nhiều năm.",
            "Thời lượng pin tăng đáng kể so với thế hệ iPhone 12."
        ],
        description: `
        <p><strong>iPhone 13</strong> là sự lựa chọn quốc dân nhờ mức giá cực kỳ hợp lý nhưng vẫn mang lại cấu hình mạnh mẽ với chip A15 Bionic, khả năng chụp ảnh đẹp và dung lượng pin rất tốt.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED" },
            { key: "Hệ điều hành", value: "iOS 15" },
            { key: "Chip xử lý (CPU)", value: "Apple A15 Bionic" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB" },
            { key: "Camera sau", value: "Chính 12 MP & Phụ 12 MP" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.8, total: 140, breakdown: { "5": 84, "4": 13, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB"],
            ram: ["4 GB"],
            camera: [
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["60Hz"]
        }
    },

    "13pro-512": {
        title: "iPhone 13 Pro",
        oldPrice: "20.990.000đ",
        image: "/img/ip13-promax-blue.webp",
        storages: [
            { label: "128GB", price: "16.990.000đ" },
            { label: "256GB", price: "18.990.000đ" },
            { label: "512GB", price: "20.990.000đ" }
        ],
        colors: [
            { name: "Xanh Dương", hex: "#a7c1d4", img: "/img/ip13-promax-blue.webp" },
            { name: "Vàng", hex: "#f9e5c9", img: "/img/ip13-promax-gold.webp" },
            { name: "Xám", hex: "#4e4e4e", img: "/img/ip13-promax-black.webp" },
            { name: "Xanh Lá", hex: "#335831", img: "/img/ip13-promax-green.webp" },
            { name: "Bạc", hex: "#ececec", img: "/img/ip13-promax-lightgrey.webp" }
        ],
        thumbnails: [
            "/img/ip13-promax-blue.webp",
            "/img/ip13pr-1.webp",
            "/img/ip13pr-2.webp",
            "/img/ip13pr-3.webp",
            "/img/ip13pr-4.webp",
            "/img/ip13pr-5.webp",
            "/img/ip13pr-6.webp",
            "/img/ip13pr-7.webp",
            "/img/ip13pr-8.webp",
            "/img/ip13pr-9.webp",
            "/img/ip13pr-10.webp",
            "/img/ip13pr-11.webp"
        ],
        highlights: [
            "Màn hình ProMotion 120Hz lần đầu xuất hiện siêu mượt mà.",
            "Chế độ chụp cận cảnh Macro chi tiết cực kỳ ấn tượng.",
            "Khung thép không gỉ bền bỉ, mặt lưng kính nhám cao cấp.",
            "Chip A15 Bionic với 5 nhân GPU thỏa sức chơi game.",
            "Màu Xanh Sierra Blue siêu thời thượng."
        ],
        description: `
        <p><strong>iPhone 13 Pro</strong> đánh dấu bước tiến lớn với màn hình ProMotion 120Hz mượt mà và khả năng chụp ảnh cận cảnh Macro độc đáo, mang lại trải nghiệm đỉnh cao trong tầm giá.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.1 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 15" },
            { key: "Chip xử lý (CPU)", value: "Apple A15 Bionic (5-core GPU)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "3 Camera 12 MP (Góc rộng, Siêu rộng, Tele 3x)" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.8, total: 88, breakdown: { "5": 85, "4": 12, "3": 3, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["120Hz"]
        }
    },

    "13promax-256": {
        title: "iPhone 13 Promax",
        oldPrice: "20.990.000đ",
        image: "/img/ip13-promax-blue.webp",
        storages: [
            { label: "128GB", price: "18.990.000đ" },
            { label: "256GB", price: "20.990.000đ" },
            { label: "512GB", price: "22.990.000đ" }
        ],
        colors: [
            { name: "Xanh Dương", hex: "#a7c1d4", img: "/img/ip13-promax-blue.webp" },
            { name: "Vàng", hex: "#f9e5c9", img: "/img/ip13-promax-gold.webp" },
            { name: "Xám", hex: "#4e4e4e", img: "/img/ip13-promax-black.webp" },
            { name: "Xanh Lá", hex: "#335831", img: "/img/ip13-promax-green.webp" },
            { name: "Bạc", hex: "#ececec", img: "/img/ip13-promax-lightgrey.webp" }
        ],
        thumbnails: [
            "/img/ip13-promax-blue.webp",
            "/img/ip13pr-1.webp",
            "/img/ip13pr-2.webp",
            "/img/ip13pr-3.webp",
            "/img/ip13pr-4.webp",
            "/img/ip13pr-5.webp",
            "/img/ip13pr-6.webp",
            "/img/ip13pr-7.webp",
            "/img/ip13pr-8.webp",
            "/img/ip13pr-9.webp",
            "/img/ip13pr-10.webp",
            "/img/ip13pr-11.webp"
        ],
        highlights: [
            "Pin cực trâu từng làm mưa làm gió trong giới công nghệ.",
            "Màn hình lớn 6.7 inch tần số quét ProMotion 120Hz mượt mà.",
            "Cụm 3 camera đỉnh cao hỗ trợ quay phim Cinematic Mode.",
            "Hiệu năng A15 Bionic vẫn thừa sức cân mọi ứng dụng nặng.",
            "Mặt lưng kính nhám cùng khung thép cực kỳ đầm tay và sang trọng."
        ],
        description: `
        <p><strong>iPhone 13 Pro Max</strong> đến nay vẫn là huyền thoại nhờ viên pin trâu xuất sắc, màn hình 120Hz mượt mà cùng hiệu năng dư sức dùng ổn định lâu dài.</p>
    `,
        specifications: [
            { key: "Màn hình", value: "6.7 inch, Super Retina XDR OLED, 120Hz" },
            { key: "Hệ điều hành", value: "iOS 15" },
            { key: "Chip xử lý (CPU)", value: "Apple A15 Bionic (5-core GPU)" },
            { key: "Bộ nhớ trong", value: "128 GB / 256 GB / 512 GB" },
            { key: "Camera sau", value: "3 Camera 12 MP (Góc rộng, Siêu rộng, Tele 3x)" },
            { key: "Camera trước", value: "12 MP" },
            { key: "Cổng sạc", value: "Lightning" }
        ],
        rating: { average: 4.9, total: 195, breakdown: { "5": 92, "4": 8, "3": 0, "2": 0, "1": 0 } },

        // ===== DỮ LIỆU BỘ LỌC (MỚI THÊM) =====
        ready: true,   // Sẵn hàng
        isNew: false,  // Hàng mới về
        filterSpecs: {
            storage: ["128 GB", "256 GB", "512 GB"],
            ram: ["6 GB"],
            camera: [
                "Chụp macro",
                "Chụp xóa phông",
                "Chụp góc rộng",
                "Quay video 4K",
                "Chống rung",
                "Chụp Zoom xa",
                "Camera AI",
                "Chụp ảnh chuyển động",
                "Chụp đêm"
            ],
            screen: ["Tai thỏ"],
            refresh: ["120Hz"]
        }
    },

    // -------------------------------------------------------------------------Phụ kiện---------------------------------------
    // ------------------------------------------------------------------------------------------------------------------------


    "op-ip16-plus-wiwu-mcc201": {
        title: "Ốp lưng iPhone 16 Plus Wiwu MCC-201 trong suốt",
        oldPrice: "390.000đ",
        storages: [
            { label: "iPhone 16", price: "351.000đ" },
            { label: "iPhone 16 Plus", price: "351.000đ" },
            { label: "iPhone 16 Pro", price: "351.000đ" },
            { label: "iPhone 16 Promax", price: "351.000đ" },
        ], // Phụ kiện không có dung lượng
        colors: [
            { name: "Trong suốt", hex: "#ffffff", img: "../img/op-16-1.webp" }
        ],
        thumbnails: [
            "/img/op-16-1.webp",
            "/img/op-16-2.webp",
            "/img/op-16-3.webp",
            "/img/op-16-4.webp",
            "/img/op-16-5.webp",

        ],
        highlights: [
            "Chất liệu nhựa dẻo TPU cao cấp, độ trong suốt cao không lo ngả vàng.",
            "Thiết kế ôm sát thân máy iPhone 16 Plus, bảo vệ tối đa chống va đập.",
            "Các vị trí phím bấm, cổng sạc và camera được cắt gọt tỉ mỉ, chính xác.",
            "Hỗ trợ cầm nắm chắc chắn, chống bám vân tay và mồ hôi hiệu quả."
        ],
        description: `
            <p><strong>Ốp lưng iPhone 16 Plus Wiwu MCC-201 trong suốt</strong> là phụ kiện lý tưởng giúp tôn lên vẻ đẹp nguyên bản của chiếc iPhone 16 Plus mà vẫn đảm bảo khả năng bảo vệ tối ưu.</p>
            <p>Sản phẩm được làm từ chất liệu cao cấp, độ bền cao, hạn chế tối đa tình trạng ố vàng sau thời gian dài sử dụng.</p>
        `,
        specifications: [
            { key: "Thương hiệu", value: "Wiwu" },
            { key: "Mã sản phẩm", value: "MCC-201" },
            { key: "Dòng máy tương thích", value: "iPhone 16 Plus" },
            { key: "Chất liệu", value: "Nhựa TPU trong suốt" },
            { key: "Tính năng", value: "Chống va đập, chống ố vàng, trong suốt khoe màu máy" }
        ],
        rating: { average: 4.8, total: 15, breakdown: { "5": 85, "4": 15, "3": 0, "2": 0, "1": 0 } }
    },



    // 2. CARD 5: op-ip15plus-14plus-mipow-soft-transparent
    "op-ip15plus-14plus-mipow-soft-transparent": {
        title: "Ốp lưng iPhone 15 Plus/ 14 Plus Mipow Soft Transparent",
        oldPrice: "", // Không có giá cũ
        storages: [{ label: "", price: "250.000đ" }],
        colors: [
            { name: "Trong suốt", hex: "#ffffff", img: "../img/op15-1.webp" }
        ],
        thumbnails: [
            "/img/op15-1.webp",
            "/img/op15-2.webp",
            "/img/op15-3.webp",
            "/img/op15-4.webp",
            "/img/op15-5.webp",

        ],
        highlights: [
            "Tương thích dùng chung hoàn hảo cho cả iPhone 15 Plus và iPhone 14 Plus.",
            "Chất liệu Silicone/TPU mềm dẻo, tháo lắp dễ dàng không lo trầy xước viền máy.",
            "Thiết kế siêu mỏng nhẹ, giữ nguyên cảm giác cầm nắm nhẹ nhàng.",
            "Gờ cao bảo vệ cụm camera và màn hình khỏi trầy xước khi đặt trên mặt phẳng."
        ],
        description: `
            <p><strong>Ốp lưng iPhone 15 Plus/ 14 Plus Mipow Soft Transparent</strong> mang lại giải pháp bảo vệ tối giản nhưng vô cùng hiệu quả. Dòng ốp mềm trong suốt từ Mipow giúp khoe trọn sắc màu thời thượng của thiết bị.</p>
        `,
        specifications: [
            { key: "Thương hiệu", value: "Mipow" },
            { key: "Dòng máy tương thích", value: "iPhone 15 Plus / iPhone 14 Plus" },
            { key: "Chất liệu", value: "Silicone dẻo (TPU)" },
            { key: "Tính năng", value: "Mềm dẻo, bảo vệ camera, chống sốc nhẹ" }
        ],
        rating: { average: 5.0, total: 8, breakdown: { "5": 100, "4": 0, "3": 0, "2": 0, "1": 0 } }
    },

    // 3. CARD 8: op-ip17-apple-silicone-magsafe
    "op-ip17-apple-silicone-magsafe": {
        title: "Ốp lưng iPhone 17 Apple Silicone With Magsafe",
        oldPrice: "", // Không có giá cũ
        storages: [
            {
                label: "",
                price: "1.400.000đ"
            }
        ],
        colors: [
            { name: "Kem", hex: "#fffaee", img: "../img/op17-icecream.webp" },
            { name: "Hồng Nhạt", hex: "#fedffd", img: "../img/op17-pink.webp" },
            { name: "Hồng Cam", hex: "#e25959", img: "../img/op17-orangepink.webp" },
            { name: "Rêu Đá", hex: "#6cb571", img: "../img/op17-green.webp" },
            { name: "Vàng Dạ Quang", hex: "#dbf269", img: "../img/op17-yellow.webp" },
            { name: "Xanh Mỏ Neo", hex: "#4d7d95", img: "../img/op17-blue.webp" },
            { name: "Tím Sương Khói", hex: "#493e47", img: "../img/op17-purple.webp" },
            { name: "Đen", hex: "#0a0a0a", img: "../img/op17-black.webp" },

        ],
        thumbnails: [
            "/img/op17-1.webp",
            "/img/op17-2.webp",
            "/img/op17-3.webp",
            "/img/op17-icecream.webp",
            "/img/op17-pink.webp",
            "/img/op17-orangepink.webp",
            "/img/op17-green.webp",
            "/img/op17-yellow.webp",
            "/img/op17-blue.webp",
            "/img/op17-purple.webp",
            "/img/op17-black.webp"

        ],
        highlights: [
            "Sản phẩm chính hãng Apple thiết kế dành riêng cho iPhone 17.",
            "Tích hợp vòng nam châm MagSafe chuẩn xác, hít chặt với các phụ kiện sạc không dây.",
            "Bề mặt Silicone mịn màng, phủ lớp lót sợi Microfiber mềm mại bên trong bảo vệ mặt lưng.",
            "Màu sắc sang trọng, bền màu theo thời gian."
        ],
        description: `
            <p><strong>Ốp lưng iPhone 17 Apple Silicone With Magsafe</strong> là phụ kiện cao cấp chính hãng mang đến sự bảo vệ hoàn hảo và trải nghiệm hoàn thiện cao nhất cho thế hệ iPhone mới.</p>
        `,
        specifications: [
            { key: "Thương hiệu", value: "Apple" },
            { key: "Dòng máy tương thích", value: "iPhone 17" },
            { key: "Chất liệu", value: "Silicone cao cấp, lót nỉ Microfiber" },
            { key: "Công nghệ", value: "Tích hợp sạc không dây MagSafe" }
        ],
        rating: { average: 5.0, total: 0, breakdown: { "5": 92, "4": 8, "3": 0, "2": 0, "1": 0 } }
    },

    // 4. CARD 13: op-ip-air-apple-bumper
    "op-ip-air-apple-bumper": {
        title: "Ốp lưng iPhone Air Apple Bumper",
        oldPrice: "1.180.000đ",
        storages: [{
            label: "",
            price: "980.000đ"
        }],
        colors: [
            { name: "Xanh Dương Nhạt", hex: "#cceaf8", img: "/img/opair-blue.webp" },
            { name: "Đen", hex: "#1d1d1f", img: "/img/opair-black.webp" },
            { name: "Xám Nhạt", hex: "#ccccd3", img: "/img/opair-grey.png" },
            { name: "Nâu Nhạt", hex: "#e0e0d5", img: "/img/opair-brown.webp" },

        ],
        thumbnails: [
            "/img/opair-1.webp",
            "/img/opair-2.webp",

        ],
        highlights: [
            "Thiết kế dạng viền Bumper độc đáo, giữ trọn vẹn vẻ đẹp mặt lưng của iPhone Air.",
            "Khung viền gia cố chống va đập cực tốt tại các góc cạnh nhạy cảm.",
            "Trọng lượng siêu mỏng nhẹ, tối ưu độ mỏng cho dòng iPhone Air.",
            "Thao tác bấm nút dễ dàng, độ phản hồi lực chân thực."
        ],
        description: `
            <p><strong>Ốp lưng iPhone Air Apple Bumper</strong> được thiết kế theo phong cách Bumper viền xung quanh, bảo vệ các góc cạnh va đập quan trọng mà vẫn khoe trọn nét siêu mỏng độc đáo của dòng iPhone Air.</p>
        `,
        specifications: [
            { key: "Thương hiệu", value: "Apple" },
            { key: "Dòng máy tương thích", value: "iPhone Air" },
            { key: "Kiểu dáng", value: "Ốp viền Bumper" },
            { key: "Tính năng", value: "Chống sốc viền, siêu gọn nhẹ, giữ nguyên mặt lưng" }
        ],
        rating: { average: 4.7, total: 19, breakdown: { "5": 80, "4": 20, "3": 0, "2": 0, "1": 0 } }
    },


    // CARD SẠC: sac-25w-typec
    "sac-25w-typec": {
        title: "Sạc Xiaomi cổng USB-A 120W kèm cáp Type-C",
        oldPrice: "1.500.000đ",
        storages: [{
            label: "",
            price: "1.290.000đ"
        }],
        colors: [
            { name: "Trắng", hex: "#ffffff", img: "/img/capsac-3.webp" }
        ],
        thumbnails: [
            "/img/capsac-3.webp"
        ],
        highlights: [
            "Công suất siêu sạc nhanh 120W, nạp đầy pin chỉ trong thời gian cực ngắn.",
            "Bộ sản phẩm đi kèm sẵn cáp sạc Type-C chịu tải cao, đồng bộ chuẩn sạc.",
            "Tích hợp chip thông minh tự động điều chỉnh dòng điện, bảo vệ chống quá nhiệt, quá dòng.",
            "Thiết kế củ sạc nhỏ gọn, vỏ nhựa PC chống cháy an toàn tuyệt đối."
        ],
        description: `
            <p><strong>Bộ sạc Xiaomi 120W kèm cáp Type-C</strong> là giải pháp năng lượng đỉnh cao dành cho các thiết bị hỗ trợ sạc siêu tốc. Trải nghiệm tốc độ sạc vượt trội giúp ông tiết kiệm tối đa thời gian chờ đợi.</p>
            <p>Sản phẩm đi kèm cáp sạc chất lượng cao, đảm bảo truyền tải dòng điện ổn định, an toàn cho cả pin và thiết bị trong suốt quá trình cắm sạc.</p>
        `,
        specifications: [
            { key: "Thương hiệu", value: "Xiaomi" },
            { key: "Đầu vào (Input)", value: "100-240V ~ 50/60Hz" },
            { key: "Giao tiếp", value: "Củ sạc USB-A / Cáp Type-C" },
            { key: "Công suất tối đa", value: "120W" },
            { key: "Tính năng", value: "Sạc siêu nhanh, bảo vệ đa lớp an toàn" }
        ],
        rating: { average: 4.8, total: 42, breakdown: { "5": 88, "4": 12, "3": 0, "2": 0, "1": 0 } }
    }


};


// Sửa đường dẫn ảnh/trang cho đúng, dù trang nằm ở ngoài cùng hay trong detail/
const goc = window.location.pathname.includes('/detail/') ? '../' : '';

function anh(p) {
    if (!p) return '';
    if (p.startsWith('http') || p.startsWith('data:')) return p;
    return goc + p.replace(/^(\.\.\/|\.\/|\/)+/, '');
}

// =========================================================================
// BƯỚC 1 & 2: LẤY DỮ LIỆU SẢN PHẨM TỪ URL & DOM
// =========================================================================
const urlParams = new URLSearchParams(window.location.search);   // đọc hoặc lấy các gtri trên thanh url
const productId = urlParams.get('id');   //lấy ra id

let currentProduct = databaseProducts[productId];  //tìm sp tg ứng trog database
if (!currentProduct) {
    // Mặc định nếu không tìm thấy ID thì lấy bản 17-256
    currentProduct = databaseProducts["17-256"];
}

// DOM các phần tử hiển thị cơ bản
const mainImgElement = document.getElementById('main-product-img');
const titleElement = document.getElementById('product-title');
const oldPriceElement = document.getElementById('old-price');
const currentPriceElement = document.getElementById('current-price');

// Đổ thông tin cơ bản
if (titleElement)  //set tên cho tran g
    titleElement.innerText = currentProduct.title;
if (oldPriceElement) // set giá
    oldPriceElement.innerText = currentProduct.oldPrice;
if (mainImgElement) //khi vào trang thì chọn cái màu đầu tiên trog cái database
    mainImgElement.src = anh(currentProduct.colors[0]?.img)

// Cài giá mặc định từ bản dung lượng đầu tiên
if (currentProduct.storages && currentProduct.storages.length > 0) {
    if (currentPriceElement) currentPriceElement.innerText = currentProduct.storages[0].price;
}

// =========================================================================
// BƯỚC 3: DỰNG THUMBNAILS & XỬ LÝ SLIDER
// =========================================================================
const thumbContainer = document.getElementById('thumbnail-list');
const btnLeft = document.getElementById('slide-left-btn');
const btnRight = document.getElementById('slide-right-btn');
let currentTranslate = 0;

if (thumbContainer && currentProduct.thumbnails) {
    thumbContainer.innerHTML = ''; // Clear dữ liệu cũ
    for (let i = 0; i < currentProduct.thumbnails.length; i++) {
        let imgTag = document.createElement('img');  //tạo ảnh
        imgTag.src = anh(currentProduct.thumbnails[i]); // gắn đg dẫn
        imgTag.className = 'thumb-item'; //css
        imgTag.draggable = false;

        if (i === 0) imgTag.classList.add('active'); //ảnh nhỏ đầu tiên đc chọn lm mặc định

        imgTag.onclick = function () {  //click ảnh nào thì ảnh đó thành ảnh chính
            if (mainImgElement) mainImgElement.src = imgTag.src;
            let currentActiveThumb = document.querySelector('.thumb-item.active');
            if (currentActiveThumb) currentActiveThumb.classList.remove('active');
            imgTag.classList.add('active');
        };

        thumbContainer.appendChild(imgTag);
    }
}

function updateSliderButtons() {   //ktra xem có cần kéo k,
    const track = document.querySelector('.thumbnail-track');
    if (!track || !thumbContainer || !btnLeft || !btnRight) return;
    const trackWidth = track.offsetWidth;
    const listRealWidth = thumbContainer.scrollWidth;

    if (listRealWidth <= trackWidth) {
        btnLeft.classList.add('disabled');
        btnRight.classList.add('disabled');
        return;
    }
    if (currentTranslate >= 0) btnLeft.classList.add('disabled');
    else btnLeft.classList.remove('disabled');

    if (Math.abs(currentTranslate) >= (listRealWidth - trackWidth)) btnRight.classList.add('disabled');
    else btnRight.classList.remove('disabled');
}

if (btnRight) {
    btnRight.onclick = function () {
        const track = document.querySelector('.thumbnail-track');
        if (!track) return;
        const trackWidth = track.offsetWidth;
        const listRealWidth = thumbContainer.scrollWidth;
        const maxScroll = listRealWidth - trackWidth;

        currentTranslate -= (76 + 10) * 2;
        if (Math.abs(currentTranslate) > maxScroll) currentTranslate = -maxScroll;

        thumbContainer.style.transform = `translateX(${currentTranslate}px)`;
        updateSliderButtons();
    };
}

if (btnLeft) {
    btnLeft.onclick = function () {
        currentTranslate += (76 + 10) * 2;
        if (currentTranslate > 0) currentTranslate = 0;

        thumbContainer.style.transform = `translateX(${currentTranslate}px)`;
        updateSliderButtons();
    };
}

setTimeout(updateSliderButtons, 150);

// =========================================================================
// BƯỚC 4: SINH NÚT DUNG LƯỢNG
// =========================================================================
const storageContainer = document.getElementById('storage-group');

if (storageContainer && currentProduct.storages && currentProduct.storages.length > 0) {
    storageContainer.innerHTML = '';

    if (currentProduct.storages[0].label === "") {
        storageContainer.style.display = "none";

        if (currentPriceElement) {
            currentPriceElement.innerText = currentProduct.storages[0].price;
        }
    } else {
        storageContainer.style.display = "";

        currentProduct.storages.forEach((storageObj, index) => {  //duyệt dung lg
            let btnStorage = document.createElement('button');
            btnStorage.className = 'option-btn';
            btnStorage.innerText = storageObj.label;

            if (index === 0) btnStorage.classList.add('active');

            btnStorage.onclick = function () {
                let activeStorage = storageContainer.querySelector('.option-btn.active');
                if (activeStorage) activeStorage.classList.remove('active');

                btnStorage.classList.add('active');

                if (currentPriceElement) {
                    currentPriceElement.innerText = storageObj.price;
                }
            };

            storageContainer.appendChild(btnStorage);
        });
    }
}

// =========================================================================
// BƯỚC 5: SINH KHỐI MÀU SẮC
// =========================================================================
const colorContainer = document.getElementById('color-grid');

if (colorContainer && currentProduct.colors) {
    colorContainer.innerHTML = '';
    for (let i = 0; i < currentProduct.colors.length; i++) {
        let mauSacObj = currentProduct.colors[i];
        if (!mauSacObj.name) continue;

        let btnColor = document.createElement('button');
        btnColor.className = 'color-btn';
        if (i === 0) btnColor.classList.add('active');

        let dot = document.createElement('span');
        dot.className = 'color-dot';
        dot.style.backgroundColor = mauSacObj.hex;

        let infoDiv = document.createElement('div');
        infoDiv.className = 'color-info';

        let strongName = document.createElement('strong');
        strongName.innerText = mauSacObj.name;
        let spanSub = document.createElement('span');
        spanSub.innerText = 'Chính hãng';

        infoDiv.appendChild(strongName);
        infoDiv.appendChild(spanSub);

        btnColor.appendChild(dot);
        btnColor.appendChild(infoDiv);

        btnColor.onclick = function () {
            let activeColor = colorContainer.querySelector('.color-btn.active');
            if (activeColor) activeColor.classList.remove('active');
            btnColor.classList.add('active');
            if (mainImgElement) mainImgElement.src = anh(mauSacObj.img);
        };

        colorContainer.appendChild(btnColor);
    }
}

// =========================================================================
// BƯỚC 6: ĐỔ ĐẶC ĐIỂM NỔI BẬT (HIGHLIGHTS)
// =========================================================================
const highlightsContainer = document.getElementById('product-highlights');
if (highlightsContainer && currentProduct.highlights) {
    highlightsContainer.innerHTML = '';
    let ul = document.createElement('ul');
    ul.className = 'highlight-list';

    currentProduct.highlights.forEach(item => {
        let li = document.createElement('li');
        li.innerText = item;
        ul.appendChild(li);
    });
    highlightsContainer.appendChild(ul);
}

// =========================================================================
// BƯỚC 7: ĐỔ BÀI VIẾT MÔ TẢ CHI TIẾT (DESCRIPTION)
// =========================================================================
const descriptionContainer = document.getElementById('product-description');
if (descriptionContainer && currentProduct.description) {
    descriptionContainer.innerHTML = currentProduct.description;
}

// =========================================================================
// BƯỚC 8: ĐỔ BẢNG THÔNG SỐ KỸ THUẬT (SPECIFICATIONS)
// =========================================================================
const specContainer = document.getElementById('product-specifications');
if (specContainer && currentProduct.specifications) {
    specContainer.innerHTML = '';
    let table = document.createElement('table');
    table.className = 'spec-table';

    currentProduct.specifications.forEach(spec => {
        let tr = document.createElement('tr');

        let tdKey = document.createElement('td');
        tdKey.className = 'spec-key';
        let strongKey = document.createElement('strong');
        strongKey.innerText = spec.key;
        tdKey.appendChild(strongKey);

        let tdVal = document.createElement('td');
        tdVal.className = 'spec-value';
        tdVal.innerText = spec.value;

        tr.appendChild(tdKey);
        tr.appendChild(tdVal);
        table.appendChild(tr);
    });
    specContainer.appendChild(table);
}

// =========================================================================
// BƯỚC 9: ĐỔ ĐÁNH GIÁ & ĐIỂM SAO (RATING)
// =========================================================================
// =========================================================================
// BƯỚC 10: XỬ LÝ SỰ KIỆN NÚT MUA NGAY VÀ THÊM VÀO GIỎ (CÓ KIỂM TRA ĐĂNG NHẬP)
// =========================================================================

// Hàm gom dữ liệu sản phẩm hiện tại
function layDataSanPham() {
    let activeColorBtn = document.querySelector('.color-btn.active strong');
    let mauSac = activeColorBtn ? activeColorBtn.innerText : 'Mặc định';

    return {
        maSp: productId || '17-256',
        ten: titleElement ? titleElement.innerText : '',
        gia: currentPriceElement ? currentPriceElement.innerText : '0',
        anh: mainImgElement ? mainImgElement.src : '',
        mau: mauSac,
        soLuong: 1
    };
}

const btnBuyNow = document.getElementById('btn-buy-now');
const btnAddCart = document.getElementById('btn-add-cart');

if (btnBuyNow) {
    btnBuyNow.onclick = async function () {
        const user = await kiemTraDangNhap();

        if (!user) {
            alert("Vui lòng đăng nhập để thực hiện thanh toán!");
            sessionStorage.setItem("redirectAfterLogin", window.location.href);
            window.location.href = goc + "login.html";
            return;
        }

        let sp = layDataSanPham();
        await themVaoGioHang(sp, true);
    };
}

if (btnAddCart) {
    btnAddCart.onclick = async function () {
        const user = await kiemTraDangNhap();

        if (!user) {
            alert("Vui lòng đăng nhập để thực hiện thanh toán!");
            sessionStorage.setItem("redirectAfterLogin", window.location.href);
            window.location.href = goc + "login.html";
            return;
        }

        let sp = layDataSanPham();
        await themVaoGioHang(sp, false);
    };
}