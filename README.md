# Học mạng 26 tuần

Trang web tự học tiếng Việt về mạng doanh nghiệp, trung tâm dữ liệu, mạng không dây và an ninh mạng. Trang gồm 26 tuần, 78 buổi học có thực hành và 26 bài tổng kết có chấm điểm. Nội dung cập nhật ngày 25/12/2026.

Mở được ngay từ máy, không cần cài đặt, không cần máy chủ.

## Mục lục

- [Bắt đầu nhanh](#bắt-đầu-nhanh)
- [Mỗi tuần học thế nào](#mỗi-tuần-học-thế-nào)
- [Lưu tiến độ](#lưu-tiến-độ)
- [Chương trình](#chương-trình)
- [Công cụ cần cho phần thực hành](#công-cụ-cần-cho-phần-thực-hành)
- [Cấu trúc tệp](#cấu-trúc-tệp)
- [Sửa nội dung bài học](#sửa-nội-dung-bài-học)
- [Xử lý sự cố](#xử-lý-sự-cố)
- [Độ tin cậy và giới hạn](#độ-tin-cậy-và-giới-hạn)

## Bắt đầu nhanh

1. Giải nén tệp zip. Đừng mở trang khi tệp còn nằm trong zip.
2. Để ba tệp `index.html`, `app.js`, `bai-hoc.js` trong cùng một thư mục.
3. Nhấp đúp `index.html`. Nên dùng Chrome hoặc Edge bản mới để trang tự ghi tiến độ vào tệp.
4. Bấm số **0/104** ở góc trên bên phải, rồi bấm **Tạo tệp tiến độ** (xem [Lưu tiến độ](#lưu-tiến-độ)).
5. Về trang chủ, chọn bốn ngày học trong tuần và bấm **Vào buổi học**.

Trang tải phông chữ Barlow từ Google Fonts. Khi không có mạng, chữ hiện bằng phông có sẵn trên máy, nội dung vẫn đủ. Các liên kết tài liệu bên ngoài cần có mạng.

## Mỗi tuần học thế nào

Mỗi tuần 7 giờ, chia bốn lần:

| Phần | Thời lượng | Gồm | Tính là xong khi |
| --- | --- | --- | --- |
| Buổi 1, 2, 3 | 2 giờ mỗi buổi | Mục tiêu, bài học, thực hành cuối buổi | Đánh dấu đủ các ô **Đạt khi** |
| Tổng kết tuần | 1 giờ | Ba điều cần nhớ, năm câu hỏi, một sản phẩm nộp | Đúng từ 4/5 câu và đủ các ô **Đạt khi** |

- Trang chủ vẽ một tủ rack. Mỗi hàng là một tuần, mỗi cổng là một phần học. Phần nào xong thì cổng đó được cắm cáp vàng.
- Bài tổng kết làm lại được nhiều lần. Thứ tự đáp án đổi sau mỗi lần, trang giữ điểm cao nhất.
- Lịch mặc định là thứ Ba, thứ Năm, thứ Bảy, tổng kết Chủ nhật. Đổi ngày ở trang chủ thì lịch cả khóa đổi theo.
- Mục **Tìm** tìm được cả khi gõ không dấu, ví dụ `sao luu`.
- Mục **Tham khảo** có bảng so sánh ba hệ thống, công cụ, chứng chỉ, mốc nghiệm thu và nguồn.

## Lưu tiến độ

Trang lưu các ô đã đánh dấu, điểm bài tổng kết, ghi chú và ngày học.

### Tự ghi vào một tệp (Chrome, Edge trên máy tính)

1. Vào mục **Tiến độ của bạn**, bấm **Tạo tệp tiến độ** và chọn nơi lưu. Tên gợi ý là `tien-do-hoc-mang.json`.
2. Từ đó trang tự ghi vào tệp sau mỗi thay đổi. Dòng "Đang tự lưu vào tệp…" cho biết lần ghi cuối.
3. Khi mở lại trang, trình duyệt có thể hỏi lại quyền. Nếu thấy dải vàng, bấm **Nối lại tệp**. Thay đổi làm trong lúc chờ vẫn được giữ và gộp vào.

> **Chú ý:** nếu đã có tệp tiến độ, hãy bấm **Dùng tệp đã có**. Chọn lại tệp cũ bằng nút **Tạo tệp tiến độ** sẽ làm trình duyệt xóa trắng tệp đó.

Nên để tệp tiến độ ngoài thư mục chứa trang, để lần sau tải bản mới không ghi nhầm. Nếu đưa thư mục lên GitHub, hãy thêm `tien-do-hoc-mang*.json` vào `.gitignore`, vì tệp chứa ghi chú cá nhân của bạn.

### Các trường hợp khác

| Bạn muốn | Cách làm |
| --- | --- |
| Dùng trình duyệt không tự ghi tệp được, thường là Firefox, Safari | Tiến độ nằm trong trình duyệt. Bấm **Tải bản sao lưu** sau mỗi buổi |
| Chuyển sang máy khác | Chép tệp tiến độ sang, bấm **Dùng tệp đã có** |
| Chuyển giữa bản trên Claude và bản trên máy | Bấm **Tải bản sao lưu** ở bản này, **Nạp từ bản sao lưu** ở bản kia |
| Cập nhật phiên bản mới của trang | Thay ba tệp của trang, giữ nguyên tệp tiến độ, rồi nối lại tệp |

Khi nạp hoặc nối tệp, trang gộp hai bên và giữ thay đổi mới hơn ở từng mục. Tệp không đúng định dạng của trang sẽ bị từ chối và không bị ghi đè.

Bản trên Claude lưu tiến độ theo tài khoản của bạn. Hai bản không tự đồng bộ với nhau.

## Chương trình

Lịch chạy liên tục từ 28/12/2026 đến 27/06/2027. Nếu trễ, học bù từ 28/06 đến 11/07/2027.

### Phần 1: Mạng văn phòng

| Tuần | Ngày | Học gì | Sản phẩm |
| --- | --- | --- | --- |
| 1 | 28/12–03/01 | Gói tin, địa chỉ IP và ba lớp mạng | Bảng quy hoạch IP cho 300 người, còn dư ít nhất 30% địa chỉ |
| 2 | 04/01–10/01 | VLAN, trunk và định tuyến giữa các VLAN | Sơ đồ logic và bảng VLAN |
| 3 | 11/01–17/01 | Cáp, module quang và tương thích đa hãng | Ma trận tương thích quang cho 5 đường nối của văn phòng |
| 4 | 18/01–24/01 | Chống vòng lặp và gộp đường nối | Báo cáo thời gian gián đoạn trước và sau khi có dự phòng |
| 5 | 25/01–31/01 | Dự phòng gateway, DHCP và nguồn điện | Thiết kế gateway dự phòng |
| 6 | 01/02–07/02 | Định tuyến động với OSPF | Cấu hình OSPF trên GitHub |
| 7 | 08/02–14/02 | Nối Internet, hai nhà mạng và chi nhánh | Thiết kế kết nối Internet và chi nhánh |
| 8 | 15/02–21/02 | Quản lý tập trung và bản thiết kế văn phòng | **Bản thiết kế 1: văn phòng 300 người** |

### Phần 2: Trung tâm dữ liệu

| Tuần | Ngày | Học gì | Sản phẩm |
| --- | --- | --- | --- |
| 9 | 22/02–28/02 | Phần vật lý của trung tâm dữ liệu | Bảng thiết bị, công suất và đường cáp |
| 10 | 01/03–07/03 | Kiến trúc spine-leaf | Topology 2 spine, 3 leaf chạy được, lưu dạng YAML |
| 11 | 08/03–14/03 | Underlay bằng BGP, chia tải và hội tụ nhanh | Báo cáo hội tụ khi mất một spine |
| 12 | 15/03–21/03 | VXLAN và EVPN lớp 2 | Hai máy ở hai leaf nằm chung một mạng lớp 2 |
| 13 | 22/03–28/03 | EVPN lớp 3 và máy chủ nối hai leaf | **Bản thiết kế 2: trung tâm dữ liệu vừa** |
| 14 | 29/03–04/04 | Trung tâm dữ liệu tập đoàn, nhiều địa điểm | Kịch bản khôi phục thảm họa |
| 15 | 05/04–11/04 | Tự động hóa và bản thiết kế tập đoàn | **Bản thiết kế 3: trung tâm dữ liệu tập đoàn** |

### Phần 3: Không dây và vệ tinh

| Tuần | Ngày | Học gì | Sản phẩm |
| --- | --- | --- | --- |
| 16 | 12/04–18/04 | Sóng vô tuyến và Wi-Fi 7 | Sơ đồ đặt access point cho 3 tầng văn phòng |
| 17 | 19/04–25/04 | Quản lý Wi-Fi và xác thực doanh nghiệp | Thiết kế Wi-Fi có ba mạng: nhân viên, khách, IoT |
| 18 | 26/04–02/05 | Vệ tinh và liên kết không dây đường dài | Phương án Internet dự phòng qua vệ tinh |

### Phần 4: An ninh mạng

| Tuần | Ngày | Học gì | Sản phẩm |
| --- | --- | --- | --- |
| 19 | 03/05–09/05 | Vùng mạng, tường lửa và Zero Trust | Bảng luồng được phép giữa các vùng |
| 20 | 10/05–16/05 | Xác thực, phân quyền và ghi vết | Chính sách truy cập theo vai trò |
| 21 | 17/05–23/05 | Mã hóa dữ liệu trên đường truyền | Sơ đồ đường nào mã hóa bằng gì |
| 22 | 24/05–30/05 | Bảo vệ dữ liệu khỏi bị sửa và bị mất | Kế hoạch sao lưu cho ba thiết kế |
| 23 | 31/05–06/06 | Bảo vệ switch, định tuyến và chống DDoS | Cấu hình chuẩn cho switch |
| 24 | 07/06–13/06 | Giám sát và phát hiện tấn công | Bộ cảnh báo có mã ATT&CK |
| 25 | 14/06–20/06 | Quy định Việt Nam và phương án bảo vệ | **Phương án bảo vệ cho ba thiết kế** |
| 26 | 21/06–27/06 | Tổng kết, trình bày và hướng đi tiếp | **Hồ sơ hoàn chỉnh trên GitHub** |

## Công cụ cần cho phần thực hành

Trang chỉ cần trình duyệt. Các bài lab cần thêm công cụ, cài dần theo tuần:

| Công cụ | Tuần | Ghi chú |
| --- | --- | --- |
| Cisco Packet Tracer | 1–8, 17 | Miễn phí khi đăng ký Networking Academy |
| Wireshark | Cả khóa | Chỉ bắt gói trên mạng của bạn hoặc trong lab |
| Cisco Modeling Labs Free | 5, 20, 23 | Tối đa 5 nút, chạy trong máy ảo |
| WSL2, Docker, containerlab | 7, 10–15 | Chạy FRRouting và Nokia SR Linux |
| nftables, FreeRADIUS, WireGuard, Suricata, Zeek, restic | 17–24 | Mã nguồn mở, chạy trên Linux |
| Máy ảo Ubuntu | 18, 21 | Cần khi nhân WSL không có `netem` hoặc MACsec |

Mọi bài giả lập tấn công chỉ chạy trong lab máy ảo của bạn, không nối ra mạng nhà, mạng trường hay mạng công ty.

## Cấu trúc tệp

```
hoc-mang/
├── index.html    Khung trang, giao diện và mục Tham khảo
├── app.js        Điều hướng, chấm bài, lịch học, lưu tiến độ
└── bai-hoc.js    Nội dung 26 tuần, mỗi tuần một dòng
```

Trang viết bằng HTML, CSS và JavaScript thuần, không dùng thư viện và không có bước build.

Tệp tiến độ do trang tạo ra là JSON đọc được bằng trình soạn thảo:

| Khóa | Ý nghĩa |
| --- | --- |
| `ung_dung`, `v` | Dấu nhận biết và phiên bản định dạng |
| `tick` | Ô đã đánh dấu, dạng `tuần.phần.thứ tự`. Số dương là lúc đánh dấu, số âm là lúc bỏ |
| `quiz` | Câu trả lời, điểm gần nhất và điểm cao nhất (`cao`) của từng tuần |
| `note` | Ghi chú của từng tuần |
| `ngay` | Bốn ngày học, 0 là thứ Hai, 6 là Chủ nhật |

## Sửa nội dung bài học

Mở `bai-hoc.js` bằng trình soạn thảo. Mỗi dòng là một tuần ở dạng JSON:

| Khóa | Ý nghĩa |
| --- | --- |
| `n`, `phan`, `ten`, `ngan` | Số tuần, số phần, tên đầy đủ, tên ngắn trên tủ rack |
| `muc`, `sp` | Mục tiêu và sản phẩm của tuần |
| `buoi` | Ba buổi: `ten`, `muc`, `bai` (bài học), `th` và `lam` (thực hành), `kt` (kiểm chứng), `dat` (tiêu chí) |
| `nho` | Ba điều cần nhớ |
| `hoi` | Năm câu hỏi: `q` câu hỏi, `d` đáp án đúng, `s` ba đáp án sai, `v` giải thích |
| `bt` | Sản phẩm cuối tuần: `ten`, `lam`, `dat` |

`bai` và `lam` dùng Markdown rút gọn: đoạn văn, `**đậm**`, mã trong dấu huyền, liên kết `https://`, danh sách một cấp, bảng, khối mã ba dấu huyền. Khối `+++ Tiêu đề` đến `+++` tạo phần đóng mở. Trong chuỗi JSON, xuống dòng viết là `\n`.

Nếu thêm, bớt hoặc đổi thứ tự tiêu chí `dat`, các ô đã đánh dấu của buổi đó có thể lệch, vì tiến độ ghi theo vị trí.

## Xử lý sự cố

| Hiện tượng | Nguyên nhân và cách xử lý |
| --- | --- |
| Trang báo "Chưa tải được bài học" | Thiếu `bai-hoc.js` hoặc đang mở trong zip. Giải nén và để ba tệp chung thư mục |
| Trang báo lỗi trên và trong thư mục có `bai-hoc.json` | Đây là bản zip cũ. Tải lại bản mới |
| Không thấy nút **Tạo tệp tiến độ** | Trình duyệt không hỗ trợ ghi tệp. Dùng Chrome hoặc Edge trên máy tính |
| Dải vàng báo tệp chưa được nối lại | Bấm **Nối lại tệp** và cho phép ghi |
| Báo không thấy tệp tiến độ | Tệp đã bị đổi tên hoặc chuyển chỗ. Bấm **Nối lại tệp** rồi chọn lại |
| Mất tiến độ khi đổi trình duyệt | Mỗi trình duyệt lưu riêng. Bấm **Dùng tệp đã có** hoặc **Nạp từ bản sao lưu** |

Nếu máy bạn hạn chế mở tệp trực tiếp, chạy một máy chủ nhỏ trong thư mục chứa trang (cần Python), rồi vào `http://localhost:8000`:

```bash
python -m http.server 8000
```

Tiến độ lưu trong trình duyệt ở địa chỉ này tách biệt với khi mở trực tiếp. Dùng chung một tệp tiến độ để nối hai cách mở.

Khi đưa trang lên một địa chỉ web khác như GitHub Pages, tính năng ghi tệp và nút tải bản sao lưu không hiện. Tiến độ khi đó chỉ nằm trong trình duyệt.

## Độ tin cậy và giới hạn

- Mục **Kiểm chứng** trong bài học ghi lệnh nào đã được Claude chạy thử ngày 25/12/2026 và lệnh nào chỉ lấy theo tài liệu. Các số đo đến từ mạng ảo trên một máy Linux, không đại diện cho thiết bị thật.
- **Đã chạy thử phần lớn:** FRRouting, nftables, OpenSSL, FreeRADIUS, restic, Suricata, Ansible.
- **Chưa chạy thử:** Cisco IOS, SR Linux, MACsec, netem, Zeek. Cú pháp có thể khác theo phiên bản.
- **Cần đọc văn bản gốc:** ngưỡng cấp độ và yêu cầu kỹ thuật theo quy định Việt Nam ở tuần 25, vì lấy từ một bản tóm lược cộng đồng.
- **Có thể đã thay đổi:** ngày và nội dung chứng chỉ, giá dịch vụ vệ tinh, quy định pháp luật. Hãy kiểm tra lại trước khi dùng.
- Trang được thử trong Chromium. Hộp thoại chọn tệp của Windows chưa được thử trên máy thật.

Danh sách nguồn đầy đủ nằm ở mục **Tham khảo** trong trang.
