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
  /** Tiêu đề lớn trên tờ thiệp. */
  kicker: "Lễ Mừng Thọ",
  /** Câu chúc in nghiêng dưới tiêu đề. */
  blessing: "Phúc như Đông Hải · Thọ tỷ Nam Sơn",
  /** Dòng in nghiêng dưới tên hai cụ. */
  tagline: "Mừng thọ 70 tuổi", // TODO: chỉnh lại nếu cần
  /** Cách gọi đối tượng trong ô lời chúc. */
  toWhom: "hai cụ",
  /** Tiêu đề khi chia sẻ link (Zalo/Messenger). */
  shareTitle: "Lễ mừng thọ hai cụ",
  /** Tiêu đề tab trình duyệt và link preview. */
  metaTitle: "Kính mời dự lễ mừng thọ hai cụ",
  metaDescription: "Gia đình trân trọng kính mời quý khách đến dự lễ mừng thọ hai cụ.",
};

export const PARTY = {
  /** Giờ bắt đầu / kết thúc theo giờ Việt Nam, định dạng YYYY-MM-DDTHH:mm. */
  start: "2026-12-06T15:00",
  /** Giờ kết thúc chỉ dùng cho lịch (Google Calendar), không hiện trên thiệp. */
  end: "2026-12-06T18:00",
  /** Ngày âm lịch — để "" nếu không muốn hiện. */
  lunar: "Tức ngày 28 tháng 10 âm lịch", // 06/12/2026 = 28/10 năm Bính Ngọ
  venueName: "Tư gia",
  address: "Số nhà 128A, thôn Yên Nội, xã Nguyệt Đức, tỉnh Phú Thọ",
  /** Gần ngã tư nào — hiện nhỏ dưới địa chỉ (để "" nếu không cần). */
  landmark: "",
  /** Link Google Maps chính xác (nếu có). Để "" thì tự tìm theo địa chỉ. */
  mapsUrl: "",
};

export const INVITE = {
  greeting: "Gia đình chúng tôi trân trọng kính mời",
  /** Hiện khi mở link chung (không có tên khách riêng). */
  defaultGuest: "Quý họ hàng, bà con và bạn bè",
  occasion: "tới dự bữa cơm thân mật mừng thọ",
  closing: "Sự hiện diện của quý khách là niềm vinh hạnh cho gia đình chúng tôi.",
  /** Người đứng tên mời (vd "Con trưởng Dương Văn A"). Để "" thì chỉ hiện dòng `signature`. */
  host: "", // TODO
  signature: "Con cháu đồng kính",
  /** Số điện thoại nhận xác nhận tham dự, vd "0912 345 678". Để "" thì nút dẫn tới form xác nhận. */
  phone: "", // TODO
};

export type Photo = { src: string; alt: string; w: number; h: number };

/*
 * Ảnh: đặt file vào public/images/ đúng tên dưới đây (nên nén ~1600px cạnh dài).
 * w:h phải khớp với tỉ lệ thật của ảnh. Ảnh preview khi gửi Zalo/Facebook: src/app/opengraph-image.jpg (1200×630).
 */

// TODO: ảnh tạm — thêm ảnh riêng của hai cụ khi có
/** Album — thứ tự hiển thị. Để [] thì ẩn mục album. Ví dụ: { src: "/images/anh-01.jpg", alt: "Hai cụ bên nhau", w: 1600, h: 1067 } */
export const PHOTOS: Photo[] = [
  { src: "/images/anh-01.jpg", alt: "Hai cụ cùng đại gia đình", w: 1567, h: 1045 },
];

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
