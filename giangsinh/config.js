// Cấu hình chung cho 8 trang Quà Giáng Sinh 2026 — Đấu Trường Logic
// Chỉ cần sửa file này để cập nhật link Google Sheet hoặc link quà thưởng cho cả 8 trang.
window.GIANGSINH_CONFIG = {
  // Dán URL Web App (/exec) từ Google Apps Script vào đây:
  endpointUrl: "https://script.google.com/macros/s/AKfycbzXHD-JCcnkrm23tyc9MvIcVMNp6hSG88BajqXRIi9AlJYMLZ-smJvJunVXeOMFtnai8A/exec",

  // (Tuỳ chọn) Nếu sau này muốn tặng gói 10 màn thưởng, chỉ cần dán link vào đây.
  // Để trống "" thì trang cảm ơn sẽ không nhắc tới gói thưởng.
  bonusUrl: "",
  bonusButtonText: "Tải 10 màn thưởng miễn phí",

  // Nhóm Zalo — nút "Vào nhóm Zalo" ở trang cảm ơn. Để trống "" thì nút tự ẩn.
  zaloUrl: "https://zalo.me/g/pb8nlhpoddfv1g5mccep",

  // Danh sách 8 quyển — khớp chính xác với mã QR in trên bìa sau
  booklets: {
    c1p1: {
      code: "C1-P1",
      level: "Cấp 1",
      part: "Phần 1",
      games: ["Nối Mạch", "Phân Hình", "Cắm Trại"]
    },
    c1p2: {
      code: "C1-P2",
      level: "Cấp 1",
      part: "Phần 2",
      games: ["Chuỗi Số", "Đặt Sao", "Bậc Số"]
    },
    c2p1: {
      code: "C2-P1",
      level: "Cấp 2",
      part: "Phần 1",
      games: ["Nối Mạch", "Phân Hình", "Cắm Trại"]
    },
    c2p2: {
      code: "C2-P2",
      level: "Cấp 2",
      part: "Phần 2",
      games: ["Chuỗi Số", "Đặt Sao", "Bậc Số"]
    },
    c3p1: {
      code: "C3-P1",
      level: "Cấp 3",
      part: "Phần 1",
      games: ["Nối Mạch", "Phân Hình", "Cắm Trại"]
    },
    c3p2: {
      code: "C3-P2",
      level: "Cấp 3",
      part: "Phần 2",
      games: ["Chuỗi Số", "Đặt Sao", "Bậc Số"]
    },
    c4p1: {
      code: "C4-P1",
      level: "Cấp 4",
      part: "Phần 1",
      games: ["Nối Mạch", "Phân Hình", "Cắm Trại"]
    },
    c4p2: {
      code: "C4-P2",
      level: "Cấp 4",
      part: "Phần 2",
      games: ["Chuỗi Số", "Đặt Sao", "Bậc Số"]
    }
  }
};
