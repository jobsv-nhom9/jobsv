// ===== 1. DỮ LIỆU =====
// MỚI: mỗi tin có thêm nganh, moTa, lienHe
// Nhớ: có dấu phẩy sau MỖI khối, kể cả khối cuối
const TIN_MAU = [
  { ten: "Gia sư Toán lớp 9", donVi: "Trung tâm gia sư mẫu", diaDiem: "Phường Hà Đông",
    loai: "Part-time", nganh: "Gia sư", luong: "150.000đ/buổi", hanNop: "31/01/2027", daXacMinh: true,
    moTa: "Dạy 2 buổi mỗi tuần vào buổi tối. Ưu tiên sinh viên có điểm Toán cao.",
    lienHe: "Liên hệ qua nhóm (thông tin mẫu)", hinhThuc: "Online" },
  { ten: "Nhân viên phục vụ quán cà phê", donVi: "Quán cà phê mẫu", diaDiem: "Phường Đống Đa",
    loai: "Part-time", nganh: "Dịch vụ, phục vụ", luong: "25.000đ/giờ", hanNop: "15/02/2027", daXacMinh: true,
    moTa: "Ca chiều hoặc ca tối, 3 đến 4 giờ mỗi ca.",
    lienHe: "Liên hệ qua nhóm (thông tin mẫu)", hinhThuc: "Offline" },
  { ten: "Thực tập viên truyền thông", donVi: "Công ty truyền thông mẫu", diaDiem: "Phường Láng",
    loai: "Full-time", nganh: "Thiết kế, truyền thông", luong: "Thỏa thuận", hanNop: "28/02/2027", daXacMinh: false,
    moTa: "Hỗ trợ viết bài và đăng fanpage.",
    lienHe: "Liên hệ qua nhóm (thông tin mẫu)", hinhThuc: "Offline" },
  { ten: "Cộng tác viên nhập liệu", donVi: "Cửa hàng mẫu", diaDiem: "Phường Thanh Xuân",
    loai: "Part-time", nganh: "Nhập liệu, văn phòng", luong: "60.000đ/giờ", hanNop: "20/02/2027", daXacMinh: false,
    moTa: "Nhập dữ liệu vào bảng tính, giờ làm linh hoạt.",
    lienHe: "Liên hệ qua nhóm (thông tin mẫu)", hinhThuc: "Online" },
  { ten: "Giáo viên phụ mầm non", donVi: "Trường mầm non mẫu", diaDiem: "Xã Đan Phượng",
    loai: "Part-time", nganh: "Giáo dục, chăm sóc trẻ", luong: "30.000đ/giờ", hanNop: "20/02/2027", daXacMinh: false,
    moTa: "Hỗ trợ cô giáo chính trông và hướng dẫn trẻ.",
    lienHe: "Liên hệ qua nhóm (thông tin mẫu)", hinhThuc: "Offline" },
   { ten: "Nhân viên cửa hàng tiện lợi", donVi: "Tạp hoá mẫu", diaDiem: "Xã Thanh Trì",
    loai: "Part-time", nganh: "Bán hàng", luong: "20.000đ/giờ", hanNop: "10/02/2027", daXacMinh: false,
    moTa: "Làm việc ở quầy thu ngân, sắp xếp hàng hoá trên kệ",
    lienHe: "Liên hệ qua nhóm (thông tin mẫu)", hinhThuc: "Offline" },
];
const PHUONG = ["Ba Đình", "Bạch Mai", "Bồ Đề", "Cầu Giấy", "Chương Mỹ", "Cửa Nam", "Dương Nội", "Đại Mỗ", "Định Công", "Đông Ngạc", "Đống Đa", "Giảng Võ", "Hà Đông", "Hai Bà Trưng", "Hoàn Kiếm", "Hoàng Liệt", "Hoàng Mai", "Hồng Hà", "Khương Đình", "Kiến Hưng", "Kim Liên", "Láng", "Lĩnh Nam", "Long Biên", "Nghĩa Đô", "Ngọc Hà", "Ô Chợ Dừa", "Phú Diễn", "Phú Lương", "Phú Thượng", "Phúc Lợi", "Phương Liệt", "Sơn Tây", "Tây Hồ", "Tây Mỗ", "Tây Tựu", "Thanh Liệt", "Thanh Xuân", "Thượng Cát", "Tùng Thiện", "Từ Liêm", "Tương Mai", "Văn Miếu - Quốc Tử Giám", "Việt Hưng", "Vĩnh Hưng", "Vĩnh Tuy", "Xuân Đỉnh", "Xuân Phương", "Yên Hòa", "Yên Nghĩa", "Yên Sở"];

const XA = ["An Khánh", "Ba Vì", "Bát Tràng", "Bất Bạt", "Bình Minh", "Chuyên Mỹ", "Chương Dương", "Cổ Đô", "Dân Hòa", "Dương Hòa", "Đa Phúc", "Đại Thanh", "Đại Xuyên", "Đan Phượng", "Đoài Phương", "Đông Anh", "Gia Lâm", "Hạ Bằng", "Hát Môn", "Hòa Lạc", "Hòa Phú", "Hòa Xá", "Hoài Đức", "Hồng Sơn", "Hồng Vân", "Hưng Đạo", "Hương Sơn", "Kiều Phú", "Kim Anh", "Liên Minh", "Mê Linh", "Minh Châu", "Mỹ Đức", "Nam Phù", "Ngọc Hồi", "Nội Bài", "Ô Diên", "Phú Cát", "Phù Đổng", "Phú Nghĩa", "Phú Xuyên", "Phúc Lộc", "Phúc Sơn", "Phúc Thịnh", "Phúc Thọ", "Phượng Dực", "Quảng Bị", "Quang Minh", "Quảng Oai", "Quốc Oai", "Sóc Sơn", "Sơn Đồng", "Suối Hai", "Tam Hưng", "Tây Phương", "Thạch Thất", "Thanh Oai", "Thanh Trì", "Thiên Lộc", "Thuận An", "Thư Lâm", "Thượng Phúc", "Thường Tín", "Tiến Thắng", "Trần Phú", "Trung Giã", "Ứng Hòa", "Ứng Thiên", "Vân Đình", "Vật Lại", "Vĩnh Thanh", "Xuân Mai", "Yên Bài", "Yên Lãng", "Yên Xuân"];

const DIA_DIEM_ONLINE = "Làm online (không cố định)";
const LINK_TIN_DA_DUYET = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ_RBgVK2EHQ1CUpaGGqYVmnOpx6B3cqRReS0RDYqbcBlCH7S-eqbGtjAM3wcifKodPjGFGWm3T5VZD/pub?gid=974233255&single=true&output=csv"; 
let DANH_SACH_TIN = TIN_MAU;
const khungGioiThieu = document.getElementById("gioi-thieu-nganh");
const NGANH_INFO = {
  "Gia sư": { moTa: "Dạy kèm học sinh theo giờ, thường vào buổi tối hoặc cuối tuần.",
    kyNang: "Kiến thức vững, kiên nhẫn, giao tiếp với phụ huynh.",
    luuY: "Hẹn dạy ở nơi có người lớn, thỏa thuận học phí và lịch bằng tin nhắn, không đặt cọc." },
  "Dịch vụ, phục vụ": { moTa: "Phục vụ quán ăn, quán cà phê, cửa hàng theo ca.",
    kyNang: "Nhanh nhẹn, giao tiếp tốt, làm việc theo ca.",
    luuY: "Hỏi rõ lương theo giờ, ca làm và cách trả lương. Không đưa giấy tờ gốc cho chủ quán." },
  "Thực tập": { moTa: "Làm việc ngắn hạn để tích lũy kinh nghiệm theo ngành đang học.",
    kyNang: "Chủ động học hỏi, kỹ năng chuyên môn cơ bản, làm việc nhóm.",
    luuY: "Hỏi rõ người hướng dẫn và nhiệm vụ cụ thể. Thực tập không thu phí." },
  "Thiết kế, truyền thông": { moTa: "Làm đồ họa, viết nội dung, dựng video cho cá nhân và cửa hàng nhỏ.",
    kyNang: "Phần mềm thiết kế, viết, sáng tạo, đúng hạn.",
    luuY: "Thỏa thuận trả công trước khi gửi sản phẩm. Cẩn trọng với yêu cầu làm thử miễn phí kéo dài." },
  "Bán hàng": { moTa: "Bán hàng tại cửa hàng hoặc trực tuyến, chăm sóc khách hàng.",
    kyNang: "Giao tiếp, thuyết phục, trung thực với khách.",
    luuY: "Không tự ứng tiền nhập hàng. Cảnh giác với việc làm yêu cầu tuyển thêm người, dấu hiệu của đa cấp." },
  "Nhập liệu, văn phòng": { moTa: "Nhập dữ liệu, soạn văn bản, hỗ trợ giấy tờ, có thể làm từ xa.",
    kyNang: "Gõ nhanh, Word và Excel cơ bản, cẩn thận.",
    luuY: "Cảnh giác với việc nhập liệu online yêu cầu chuyển tiền hay đặt cọc, đây là kiểu lừa đảo phổ biến." },
  "Khác": { moTa: "Các công việc không thuộc những ngành còn lại.",
    kyNang: "Tùy từng công việc, hãy đọc kỹ mô tả.",
    luuY: "Hỏi rõ công việc, lương và địa điểm trước khi nhận. Cảnh giác việc online yêu cầu chuyển tiền." }
};

const CAM_NANG = [
  { tieuDe: "5 dấu hiệu tin tuyển dụng lừa đảo", tomTat: "Nhận biết trước khi mất tiền",
    noiDung: "<ul><li>Yêu cầu nộp tiền trước: phí hồ sơ, đồng phục, đặt cọc.</li><li>Lương cao bất thường cho việc nhẹ, không cần kinh nghiệm.</li><li>“Làm nhiệm vụ online”, chuyển tiền để nhận hoa hồng.</li><li>Chỉ liên hệ qua nhóm chat hoặc link lạ, không có địa chỉ và người đại diện rõ ràng.</li><li>Hối thúc quyết định ngay, hoặc đòi ảnh CCCD, số tài khoản ngân hàng quá sớm.</li></ul><p>Gặp dấu hiệu này, hãy dừng lại, không chuyển tiền, chụp lại tin nhắn và báo cho nhóm.</p>" },
  { tieuDe: "Làm CV khi chưa có kinh nghiệm", tomTat: "Nên đưa gì, không nên đưa gì",
    noiDung: "<p><strong>Nên có:</strong> họ tên, ngành học và năm học, kỹ năng, hoạt động câu lạc bộ hoặc dự án, lịch rảnh, một email dùng riêng cho việc làm.</p><p><strong>Không nên đưa:</strong> số CCCD, địa chỉ nhà chi tiết, số tài khoản ngân hàng.</p><p><strong>Mẹo:</strong> viết gọn trong một trang, mô tả việc đã làm bằng động từ cụ thể, lưu dạng PDF và đặt tên tệp rõ ràng.</p>" },
  { tieuDe: "Đi phỏng vấn lần đầu", tomTat: "Chuẩn bị và giữ an toàn",
    noiDung: "<ul><li>Tìm hiểu đơn vị trên bản đồ, mã số thuế và fanpage trước khi đến.</li><li>Chuẩn bị 3 câu: giới thiệu bản thân, vì sao ứng tuyển, lịch có thể làm.</li><li>Hỏi lại rõ lương, ca làm và cách trả lương.</li><li>Báo người thân địa điểm và giờ giấc, ưu tiên hẹn ban ngày ở nơi công cộng.</li><li>Đến sớm khoảng 10 phút.</li></ul>" },
  { tieuDe: "Hỏi gì trước khi nhận việc", tomTat: "Những điều cần rõ ràng từ đầu",
    noiDung: "<ul><li>Công việc cụ thể, ca và giờ làm, địa điểm.</li><li>Mức lương, hình thức và ngày trả lương.</li><li>Thời gian làm việc, thời gian thử việc nếu có.</li><li>Người quản lý trực tiếp và cách liên hệ khi có vấn đề.</li><li>Lưu lại các tin nhắn trao đổi. Không giao giấy tờ gốc.</li></ul>" }
];
// ===== 2. LẤY CÁC PHẦN TỬ TRÊN TRANG =====
const oTuKhoa = document.getElementById("o-tu-khoa");
const oDiaDiem = document.getElementById("o-dia-diem");
const nutTim = document.getElementById("nut-tim");
const khungDanhSach = document.getElementById("danh-sach");
const demTin = document.getElementById("dem-tin");
const oChiXm = document.getElementById("chi-xm");
// MỚI
const khungNganh = document.querySelector(".luoi-nganh");
const cacONganh = document.querySelectorAll(".o-nganh");
const hopChiTiet = document.getElementById("hop-chi-tiet");
const noiDungChiTiet = document.getElementById("noi-dung-chi-tiet");
const nutDong = document.getElementById("nut-dong");

// MỚI: ghi nhớ ngành đang chọn ("" nghĩa là chưa chọn)
let nganhDangChon = "";

// ===== TRẠNG THÁI XÁC MINH =====
const TRANG_THAI = {
  da:   { chu: "Đã xác minh",   lop: "tt-da" },
  dang: { chu: "Đang xác minh", lop: "tt-dang" },
  moi:  { chu: "Chưa xác minh", lop: "tt-chua" }
};

function trangThaiCua(tin) {
  if (tin.trangThai === undefined) return tin.daXacMinh ? "da" : "moi"; // tin mẫu
  const t = boDau(String(tin.trangThai).trim());
  if (t === "da duyet" || t === "da xac minh") return "da";
  if (t === "dang xac minh") return "dang";
  return "moi"; // "Mới" hoặc để trống
}

function nhanTrangThai(tin) {
  const t = TRANG_THAI[trangThaiCua(tin)];
  return '<span class="trang-thai ' + t.lop + '">' + t.chu + "</span>";
}

function ghiChuTheoTrangThai(tin) {
  const k = trangThaiCua(tin);
  if (k === "da") return '<p class="phu">Đã xác minh nghĩa là nhóm đã đối chiếu thông tin đăng ký và gọi lại đơn vị. Đây không phải bảo đảm tuyệt đối.</p>';
  if (k === "dang") return "<p><em>Nhóm đang xác minh tin này, chưa có kết quả. Hãy tự kiểm tra kỹ trước khi liên hệ.</em></p>";
  return "<p><em>Tin này chưa được nhóm kiểm tra. Đừng chuyển tiền hay đặt cọc, và hãy hẹn gặp ở nơi công cộng.</em></p>";
}

// Lưới an toàn: không bao giờ hiện tin bị từ chối hay đã gỡ
function duocHienThi(d) {
  const t = boDau(String(d.trangThai || "").trim());
  return Boolean(d.ten) && t !== "tu choi" && t !== "da go";
}
// ===== 3. HÀM BỎ DẤU =====
function boDau(chu) {
  return chu.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}
// Biến các ký tự đặc biệt thành chữ thường để dữ liệu từ ngoài không chạy được như mã
function thoat(chu) {
  return String(chu === undefined || chu === null ? "" : chu)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
// ===== ỨNG TUYỂN TRỰC TIẾP (CV không đi qua web) =====
// Chỉ lấy email và số điện thoại bằng mẫu nhận dạng, không dùng nguyên văn chữ từ bảng tính làm đường link
function tachLienHe(chu) {
  const s = String(chu || "");
  const m1 = s.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/);
  const email = m1 ? m1[0] : "";
  const conLai = s.replace(email, " ").replace(/[\s.\-]/g, "");
  const m2 = conLai.match(/(?:^|\D)((?:84|0)\d{9})(?!\d)/);
  const sdt = m2 ? m2[1].replace(/^84/, "0") : "";
  return { email: email, sdt: sdt };
}

function khoiUngTuyen(tin) {
  const lh = tachLienHe(tin.lienHe);
  const tieuDe = "Ứng tuyển: " + tin.ten;
  const loiNhan =
    "Kính gửi " + tin.donVi + ",\n\n" +
    "Tôi là [Họ và tên], sinh viên [ngành, trường]. Tôi thấy tin tuyển dụng “" + tin.ten +
    "” trên JobSV và muốn ứng tuyển.\nCV của tôi được đính kèm trong email này.\n\n" +
    "Trân trọng,\n[Họ và tên] - [Số điện thoại]";
  let nut = "";
  if (lh.email) {
    const gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(lh.email) +
      "&su=" + encodeURIComponent(tieuDe) + "&body=" + encodeURIComponent(loiNhan);
    const mailto = "mailto:" + lh.email + "?subject=" + encodeURIComponent(tieuDe) +
      "&body=" + encodeURIComponent(loiNhan);
    nut += '<a class="nut-chinh" href="' + thoat(gmail) + '" target="_blank" rel="noopener">Gửi bằng Gmail</a>';
    nut += '<a class="nut-phu" href="' + thoat(mailto) + '">Mở ứng dụng email</a>';
  }
  if (lh.sdt) {
    nut += '<a class="nut-phu" href="https://zalo.me/' + lh.sdt + '" target="_blank" rel="noopener">Nhắn Zalo ' + lh.sdt + "</a>";
    nut += '<a class="nut-phu" href="tel:' + lh.sdt + '">Gọi điện</a>';
  }
  const phanNut = nut
    ? '<div class="hang-nut">' + nut + "</div>"
    : "<p>Tin này chưa ghi email hay số điện thoại rõ ràng. Hãy liên hệ theo cách được ghi ở trên.</p>";
  return '<div class="ung-tuyen"><h3>Ứng tuyển</h3>' +
    '<p class="phu">Hồ sơ được gửi thẳng từ email hoặc Zalo của bạn tới nhà tuyển dụng. JobSV không nhận và không lưu CV.</p>' +
    phanNut +
    '<p class="phu">Đính kèm CV dạng PDF. Đừng đưa số CCCD, địa chỉ nhà hay số tài khoản ngân hàng.</p></div>';
}
// ===== 4. HÀM TẠO HTML CHO MỘT TIN =====
function taoTheViec(tin) {
  const chiSo = DANH_SACH_TIN.indexOf(tin);
  const nhanXacMinh = nhanTrangThai(tin);
  const conLai = ngayConLai(tin.hanNop);
  const nhanHan = (conLai !== null && conLai <= 7)
  ? '<span class="nhan-han">' + (conLai === 0 ? "Hạn nộp hôm nay" : "Còn " + conLai + " ngày") + "</span>"
  : "";
  return `
    <article class="the-viec">
      <div class="logo-dv">${thoat((tin.donVi || "?").charAt(0).toUpperCase())}</div>
      <div class="thong-tin">
        <h3><a href="#" data-chi-so="${chiSo}">${thoat(tin.ten)}</a></h3>
        <p class="ten-dv">${thoat(tin.donVi)} ${nhanXacMinh}</p>
       <div class="nhan">
          <span>${thoat(tin.diaDiem)}</span>
          <span>${thoat(tin.loai)}</span>
          ${tin.hinhThuc ? "<span>" + thoat(tin.hinhThuc) + "</span>" : ""}
          <span>Hạn nộp ${thoat(tin.hanNop)}</span>
          ${nhanHan}
       </div>
      </div>
      <div class="ben-phai">
        <div class="luong">${thoat(tin.luong)}</div>
        <a class="nut-xem" href="#" data-chi-so="${chiSo}">Xem chi tiết</a>
      </div>
    </article>
  `;
}
// Số ngày còn lại tới hạn nộp (dạng dd/mm/yyyy); null nếu không đọc được ngày
function ngayConLai(hanNop) {
  const m = String(hanNop || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  const han = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), 23, 59, 59);
  return Math.floor((han - new Date()) / 86400000);
}

function demLen(el, dich) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = dich; return; }
  const batDau = performance.now();
  function buoc(bay) {
    const t = Math.min((bay - batDau) / 900, 1);
    el.textContent = Math.round(dich * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(buoc);
  }
  requestAnimationFrame(buoc);
}

function capNhatThongKe() {
  const dangTuyen = DANH_SACH_TIN.filter(function (t) {
    const n = ngayConLai(t.hanNop);
    return n === null || n >= 0;
  });
  const donViXm = new Set(dangTuyen.filter(function (t) { return trangThaiCua(t) === "da"; })
    .map(function (t) { return t.donVi; }));
  const khuVuc = new Set(dangTuyen.map(function (t) { return t.diaDiem; })
    .filter(function (d) { return d && d !== DIA_DIEM_ONLINE; }));
  const so = { tin: dangTuyen.length, xacminh: donViXm.size, khuvuc: khuVuc.size };
  document.querySelectorAll("[data-dem]").forEach(function (el) { demLen(el, so[el.dataset.dem]); });
  document.getElementById("thong-ke").hidden = false;
}

function hoanTatTai() {
  napDiaDiem();
  hienThi();
  capNhatThongKe();
}
// ===== 5. HÀM LỌC VÀ HIỂN THỊ =====
function hienThi() {
  const tuKhoa = boDau(oTuKhoa.value.trim());
  const diaDiem = oDiaDiem.value;

  const ketQua = DANH_SACH_TIN.filter(function (tin) {
    const chuCanTim = boDau(tin.ten + " " + tin.donVi + " " + tin.loai);
    const khopTuKhoa = chuCanTim.includes(tuKhoa);
    const khopDiaDiem = diaDiem === "" || tin.diaDiem === diaDiem;
    // MỚI: khớp ngành (ô "Thực tập" là loại việc nên so cả tin.loai)
    const khopNganh = nganhDangChon === "" || tin.nganh === nganhDangChon;
    const conHan = ngayConLai(tin.hanNop);
const chuaHetHan = conHan === null || conHan >= 0;
const khopXm = !oChiXm.checked || trangThaiCua(tin) === "da";
return khopTuKhoa && khopDiaDiem && khopNganh && chuaHetHan && khopXm;
  });
// Tin đã xác minh lên trước, rồi đang xác minh, cuối cùng là chưa xác minh
const thuTu = { da: 0, dang: 1, moi: 2 };
ketQua.sort(function (a, b) { return thuTu[trangThaiCua(a)] - thuTu[trangThaiCua(b)]; });
 
const nhanLoc = nganhDangChon ? " trong mục “" + nganhDangChon + "”" : "";
  demTin.textContent = "Có " + ketQua.length + " tin phù hợp" + nhanLoc;

  if (ketQua.length === 0) {
    khungDanhSach.innerHTML =
      '<p class="khong-co">Chưa có tin phù hợp. Hãy thử từ khóa khác, bỏ bớt bộ lọc hoặc chọn "Tất cả địa điểm".</p>';
    return;
  }
  khungDanhSach.innerHTML = ketQua.map(taoTheViec).join("");
}

// ===== 6. MỚI: TÔ SÁNG Ô NGÀNH ĐANG CHỌN =====
function capNhatONganh() {
  cacONganh.forEach(function (o) {
    o.classList.toggle("dang-chon", o.dataset.nganh === nganhDangChon);
  });
}

// ===== 7. MỚI: MỞ HỘP CHI TIẾT =====
function moChiTiet(chiSo) {
  const tin = DANH_SACH_TIN[chiSo];
  viTriDangXem = tin.ten;
  const nhanXacMinh = nhanTrangThai(tin);
  const mucNhan = (tin.mucNhan && trangThaiCua(tin) === "da") ? " (mức: " + thoat(tin.mucNhan) + ")" : "";
  const ghiChuXacMinh = ghiChuTheoTrangThai(tin);
  noiDungChiTiet.innerHTML = `
    <h2>${thoat(tin.ten)}</h2>
    <p class="ten-dv">${thoat(tin.donVi)} ${nhanXacMinh}${mucNhan}</p>
    <p><strong>Lương:</strong> ${thoat(tin.luong)}</p>
    <p><strong>Địa điểm:</strong> ${thoat(tin.diaDiem)}</p>
    <p><strong>Loại việc:</strong> ${thoat(tin.loai)}</p>
    <p><strong>Hình thức làm việc:</strong> ${thoat(tin.hinhThuc)}</p>
    <p><strong>Hạn nộp:</strong> ${thoat(tin.hanNop)}</p>
    <p><strong>Mô tả:</strong> ${thoat(tin.moTa)}</p>
    <p><strong>Cách liên hệ:</strong> ${thoat(tin.lienHe)}</p>
    <div class="canh-bao">
      ${ghiChuXacMinh}
      <p><strong>Lưu ý an toàn:</strong> đơn vị tuyển dụng thật sự không thu phí hồ sơ hay tiền đặt cọc. Hãy hẹn gặp ở nơi công cộng. Thấy dấu hiệu đáng ngờ, hãy báo cho nhóm.</p>
    </div>
    ${khoiUngTuyen(tin)}
    `;
  hopChiTiet.showModal();
}
// ===== 8. GẮN SỰ KIỆN =====
oTuKhoa.addEventListener("input", hienThi);
oDiaDiem.addEventListener("change", hienThi);
nutTim.addEventListener("click", hienThi);
oChiXm.addEventListener("change", hienThi);

// MỚI: bấm ô ngành nghề
khungNganh.addEventListener("click", function (e) {
  const o = e.target.closest(".o-nganh");
  if (!o) return;                      // bấm ra ngoài các ô thì bỏ qua
  e.preventDefault();                  // chặn việc nhảy lên đầu trang của href="#"
  nganhDangChon = (nganhDangChon === o.dataset.nganh) ? "" : o.dataset.nganh; // bấm lại để bỏ lọc
  capNhatONganh();
  hienThi();
  demTin.scrollIntoView({ behavior: "smooth", block: "center" });
});

// MỚI: bấm tên việc hoặc nút "Xem chi tiết"
khungDanhSach.addEventListener("click", function (e) {
  const muc = e.target.closest("[data-chi-so]");
  if (!muc) return;
  e.preventDefault();
  moChiTiet(Number(muc.dataset.chiSo));
});

// MỚI: đóng hộp chi tiết bằng nút Đóng hoặc bấm ra nền tối
nutDong.addEventListener("click", function () { hopChiTiet.close(); });
hopChiTiet.addEventListener("click", function (e) {
  if (e.target === hopChiTiet) hopChiTiet.close();
});
// ===== 9. ĐĂNG NHẬP VÀ NỘP CV (MÔ PHỎNG), ĐĂNG TIN (BIỂU MẪU THẬT) =====
const hopDangNhap = document.getElementById("hop-dang-nhap");
const hopNopCv = document.getElementById("hop-nop-cv");
const hopDangTin = document.getElementById("hop-dang-tin");
const nutDangNhap = document.getElementById("nut-dang-nhap");
const nutDangTin = document.getElementById("nut-dang-tin");
const ghiChuDangNhap = document.getElementById("ghi-chu-dang-nhap");
const oViTriCv = document.getElementById("cv-vi-tri");

let daDangNhap = false; // false nghĩa là chưa đăng nhập
let viTriDangXem = "";  // tên tin vừa xem chi tiết
let hanhDongSau = null; // việc cần làm tiếp sau khi đăng nhập xong

function moHop(hop) {
  const tb = hop.querySelector(".thong-bao-ok");
  if (tb) tb.hidden = true;
  hop.showModal();
}

function capNhatNutDangNhap() {
  nutDangNhap.textContent = daDangNhap ? "Đăng xuất" : "Đăng nhập";
}

function moDangNhap(ghiChu, tiepTuc) {
  ghiChuDangNhap.textContent = ghiChu || "";
  hanhDongSau = tiepTuc || null;
  moHop(hopDangNhap);
}

function moFormNopCv() {
  if (daDangNhap) { oViTriCv.value = viTriDangXem; moHop(hopNopCv); return; }
  moDangNhap("Hãy đăng nhập để nộp CV.", moFormNopCv);
}

nutDangNhap.addEventListener("click", function (e) {
  e.preventDefault();
  if (daDangNhap) { daDangNhap = false; capNhatNutDangNhap(); return; }
  moDangNhap("");
});

nutDangTin.addEventListener("click", function (e) {
  e.preventDefault();
  moHop(hopDangTin);
});

noiDungChiTiet.addEventListener("click", function (e) {
  if (!e.target.closest("[data-nop-cv]")) return;
  hopChiTiet.close();
  moFormNopCv();
});

document.getElementById("form-dang-nhap").addEventListener("submit", function (e) {
  e.preventDefault();
  daDangNhap = true;
  capNhatNutDangNhap();
  hopDangNhap.close();
  if (hanhDongSau) { const viec = hanhDongSau; hanhDongSau = null; viec(); }
});

document.querySelectorAll(".form-mo-phong").forEach(function (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.reset();
    form.querySelector(".thong-bao-ok").hidden = false;
  });
});

document.querySelectorAll("[data-dong]").forEach(function (nut) {
  nut.addEventListener("click", function () { nut.closest("dialog").close(); });
});

document.querySelectorAll("dialog").forEach(function (hop) {
  hop.addEventListener("click", function (e) { if (e.target === hop) hop.close(); });
});
function chuyenDongThanhTin(d) {
  const mucNhan = (d.mucNhan || "").trim();
  return { ten: d.ten, donVi: d.donVi, diaDiem: d.diaDiem, loai: d.loai, nganh: d.nganh,
           luong: d.luong, hanNop: d.hanNop, moTa: d.moTa, lienHe: d.lienHe,
           hinhThuc: d.hinhThuc,
           mucNhan: mucNhan, trangThai: d.trangThai || "" };
}
const luoiCamNang = document.getElementById("luoi-cam-nang");
luoiCamNang.innerHTML = CAM_NANG.map(function (b, i) {
  return '<button type="button" class="bai-cn" data-bai="' + i + '"><strong>' +
         b.tieuDe + "</strong><span>" + b.tomTat + "</span></button>";
}).join("");

luoiCamNang.addEventListener("click", function (e) {
  const nut = e.target.closest("[data-bai]");
  if (!nut) return;
  const b = CAM_NANG[Number(nut.dataset.bai)];
  noiDungChiTiet.innerHTML = "<h2>" + b.tieuDe + "</h2>" + b.noiDung +
    '<p class="phu">Nội dung tham khảo, không phải tư vấn pháp lý.</p>';
  hopChiTiet.showModal();
});

function napDiaDiem() {
  const dangChon = oDiaDiem.value;
  oDiaDiem.innerHTML = "";

  function themOption(cha, giaTri, chu) {
    const o = document.createElement("option");
    o.value = giaTri;
    o.textContent = chu;
    cha.appendChild(o);
  }

  themOption(oDiaDiem, "", "Tất cả khu vực");
  themOption(oDiaDiem, DIA_DIEM_ONLINE, DIA_DIEM_ONLINE);
  [["Phường", PHUONG], ["Xã", XA]].forEach(function (nhom) {
    const og = document.createElement("optgroup");
    og.label = nhom[0] + " (" + nhom[1].length + ")";
    nhom[1].forEach(function (ten) {
      themOption(og, nhom[0] + " " + ten, ten);
    });
    oDiaDiem.appendChild(og);
  });
  oDiaDiem.value = dangChon;
}

function taiTin() {
  if (!LINK_TIN_DA_DUYET) { hoanTatTai(); return; }
  Papa.parse(LINK_TIN_DA_DUYET, {
    download: true, header: true, skipEmptyLines: true,
    complete: function (kq) {
      DANH_SACH_TIN = kq.data.filter(duocHienThi).map(chuyenDongThanhTin);
      hoanTatTai();
    },
    error: function (loi) {
      console.log("Lỗi tải bảng tính:", loi);
      DANH_SACH_TIN = TIN_MAU;
      hoanTatTai();
      demTin.textContent += " (đang dùng tin mẫu vì chưa tải được bảng tính)";
    }
  });
}
khungDanhSach.innerHTML = '<div class="khung-cho"></div>'.repeat(3);
taiTin() ; // chạy một lần khi mở trang