/**
 * TOÀN BỘ NỘI DUNG THIỆP Ở ĐÂY — sửa file này là đủ.
 * Các chỗ có "TODO" là thông tin tạm, cần điền thông tin thật.
 */

/** Hai cụ được mừng thọ. `age` để "" nếu không muốn hiện tuổi. */
export const HONOREES = [
  { name: "Cụ Dương Văn Tư", age: "" }, // TODO: thêm tuổi nếu muốn hiện
  { name: "Cụ Ngô Thị Tình", age: "70" },
];

export const CELEBRATION = {
  /** Dòng chữ viết tay ở đầu thiệp. */
  kicker: "Chúc mừng sinh nhật",
  /** Dòng phụ dưới tên hai cụ. */
  tagline: "Mừng thọ 70 tuổi", // TODO: chỉnh lại nếu cần
  /** Cách gọi đối tượng trong ô lời chúc / nến. */
  toWhom: "hai cụ",
  /** Tiêu đề khi chia sẻ link (Zalo/Messenger). */
  shareTitle: "Chúc mừng sinh nhật hai cụ",
  /** Tiêu đề tab trình duyệt và link preview. */
  metaTitle: "Mời dự tiệc mừng thọ hai cụ 🎂",
  metaDescription: "Gia đình trân trọng kính mời bạn đến chung vui buổi tiệc mừng sinh nhật hai cụ.",
};

export const PARTY = {
  /** Giờ bắt đầu / kết thúc theo giờ Việt Nam, định dạng YYYY-MM-DDTHH:mm. */
  start: "2026-12-20T11:00", // TODO: ngày giờ thật
  /** Giờ kết thúc chỉ dùng cho lịch (Google Calendar), không hiện trên thiệp. */
  end: "2026-12-20T13:30", // TODO
  /** Ngày âm lịch — để "" nếu không muốn hiện. */
  lunar: "", // TODO: vd "Nhằm ngày 10 tháng 11 năm Bính Ngọ"
  venueName: "Tên nhà hàng / địa điểm", // TODO
  address: "Địa chỉ tổ chức tiệc", // TODO
  /** Gần ngã tư nào — hiện nhỏ dưới địa chỉ (để "" nếu không cần). */
  landmark: "",
  /** Link Google Maps chính xác (nếu có). Để "" thì tự tìm theo địa chỉ. */
  mapsUrl: "",
};

export const INVITE = {
  title: "Mừng thọ",
  greeting: "Trân trọng kính mời",
  message:
    "Con cháu xin kính mời quý bác, quý cô, quý chú cùng anh chị em đến chung vui buổi tiệc mừng sinh nhật hai cụ. Sự hiện diện của mọi người là niềm vui lớn nhất đối với hai cụ và gia đình.", // TODO: chỉnh lời mời theo ý gia đình
  signature: "Con cháu đồng kính", // TODO
};

export type Photo = { src: string; alt: string; w: number; h: number };

/*
 * Ảnh: đặt file vào public/images/ đúng tên dưới đây (nên nén ~1600px cạnh dài).
 * w:h phải khớp với tỉ lệ thật của ảnh. Ảnh preview khi gửi Zalo/Facebook: src/app/opengraph-image.jpg (1200×630).
 */

/** Ảnh ở màn mở đầu (phong bì) và ảnh chính (hero). */
export const INTRO_PHOTO: Photo = { src: "/images/cu-intro.jpg", alt: "Hai cụ", w: 1067, h: 1600 };
export const HERO_PHOTO: Photo = { src: "/images/cu-hero.jpg", alt: "Hai cụ", w: 1067, h: 1600 };

/** Album — thứ tự hiển thị. Để [] thì ẩn mục album. Ví dụ: { src: "/images/anh-01.jpg", alt: "Hai cụ bên nhau", w: 1600, h: 1067 } */
export const PHOTOS: Photo[] = [];

/**
 * Link Web App của Google Apps Script (dạng https://script.google.com/macros/s/.../exec).
 * Cách tạo: xem README → "Lời chúc & xác nhận tham dự". Để "" thì form vẫn hiện nhưng báo chưa kết nối.
 */
export const GUESTBOOK_API = "";

export const MUSIC = {
  /** Đặt file mp3 vào public/music/ với đúng tên này. Thiếu file thì thiệp vẫn chạy, chỉ không có nhạc. */
  src: "/music/nhac-nen.mp3",
  title: "Nhạc nền",
};
