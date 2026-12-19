# Runner 03 · Kiểm thử, hiệu năng và giới hạn

Bản chạy độc lập là `Crownfall-Nexus.html`. Mở trong trình duyệt có WebGL 2. Node chỉ cần khi dựng lại hoặc chạy kiểm thử. Các lệnh cuối trang tạo ảnh và số liệu trong `dist/runner-03`.

## Phạm vi triển khai

Giữ Three.js, khung xương, vật liệu và âm thanh tổng hợp sẵn có. Phần mới đi qua `src/lanes.js` cho trục và định danh mục tiêu, `src/runner.js` cho giao tranh, biến dạng và HUD, `src/effects/runner-feedback.js`, `src/nova.js` và `src/radiance.js` cho hiệu ứng. `src/motion.js` phối chuyển động trượt và phản ứng trúng đòn lên tư thế từng tướng. `src/sound.mjs` điều phối nhạc, âm thanh hành động và giảm nhạc nền theo cảnh báo. Menu, lưu tiến trình, đấu tập, hướng dẫn, nâng cấp và chế độ vô hạn tiếp tục dùng mô hình dữ liệu cũ.

Đã đọc 81 trang thiết kế. Bản dự phòng nguồn được tạo từ mốc Git `76a3661` trước khi sửa, tại `dist/audit/finaxl-76a3661.zip`. SHA-256 là `D997F233EE32BEBB9612C658A88762A4D2FACB4F6A58E761E25C627C080D83E6`. Bản lưu chứa tệp được Git quản lý, không bao gồm hai thư mục ảnh tham khảo chưa theo dõi.

Không tìm thấy `Crownfall-Runner-92-Icons.zip` trong tài liệu nhận được và thư mục Downloads. Dùng 92 ảnh PNG 512 × 512 tách từ trang 78–79, đối chiếu theo thứ tự hồ sơ và phím. Ảnh được đóng gói trong `assets/runner-icons.json` và nhúng vào HTML. Chưa thể đối chiếu từng byte với ZIP gốc. Mẫu ký hiệu bổ sung dùng nét hình học trang trí. Không gán nghĩa hay nguồn chính thức cho glyph tự dựng.

## Bằng chứng kiểm thử

|Hạng mục|Kết quả và giới hạn|
|---|---|
|Dựng và kiểm tra tĩnh|Dựng bản HTML bằng esbuild, kiểm tra cú pháp JS và khoảng trắng Git. Dự án không khai báo lệnh kiểm kiểu hoặc linter riêng.|
|92 ô, 23 hồ sơ|1.012 lượt thử trong Brave qua Playwright. So ID biểu tượng, hồi chiêu, loại và sát thương gốc. Với từng ô, lấy mẫu hình học khi chạy và khi có nhiều hàng. Thử đồng thời tài nguyên thấp, cao, tái kích hoạt, hồi chiêu và thu hồi hàng đợi theo nhánh áp dụng. Chi tiết ở `slots.json` và [ma trận](CROWNFALL_IMPLEMENTATION_STATUS.md).|
|Watoomb|Tại 30, 60 và 120 Hz mô phỏng, tổng 235 / 290 / 345 / 400. Kiểm tra sát thương ngay trước và tại 0,35 / 0,75 / 1,15 / 1,55 / 2,00 giây. Khi boss rời trục cuối, ba ấn còn 275. Có kiểm tra thân boss ở ranh giới, kéo quái nhẹ, giữ chỗ Rune, đạn thường, hố, sét và đòn quét.|
|Darkhold|Kiểm tra nhấn thả, nhánh thiếu ấn, giữ R, vừa chạy vừa đổi làn, nhận đòn trong nghi thức, xung khe, nổ tự nhiên, bấm lại, hủy xung, giới hạn gia hạn, hết hạn và ép thoát theo HP. Nhánh giữ tự động dùng sự kiện phím thật và dịch mốc thời gian trong bài thử. Nhánh cảm ứng có thao tác giữ trên trình duyệt.|
|Sentry và Void|Thử tăng điểm, đổi bộ chiêu, đổi ánh sáng, R chủ động còn hai điểm hồi 24, ép thoát không dùng Dawn và hồi chiêu 12 giây.|
|Doom|Mẫu gốc và màu shader trong [bảng màu](DOOM-BASELINE.md). Sai lệch trung bình so với ảnh chuẩn trên Brave là 0,33 cho Legion, 0,77 cho Ward, 0,00 cho Watoomb và 1,57 cho Void. Có thử tự hủy khi đang tích lực và hết hạn không nổ. Đo Q với hai máy cho 67, có phước lành 73, đang bay và có nâng cấp 86. Các ảnh này không đại diện toàn bộ khung hình Q/E/F/R.|
|Giao tranh|441/441 trận mô phỏng qua với cơ chế hỗ trợ căn trục để kiểm tra sức đánh. Bài vô hạn đi qua 20 boss, 10 bối cảnh và 10 dạng địch hoặc vật cản. Thử 84 bẫy trong Hell Cycle ở ba tần số. Không suy ra tỷ lệ thắng của người chơi.|
|Hình ảnh|Đã xem thêm 276 khung hình từ bản phát triển, ba mốc mỗi ô. Dựng trực tiếp trong WebGL, lấy một thời điểm đại diện mỗi ô. Có cảnh riêng cho Watoomb, khe, triệu hồi, tia Doom, trượt, sét, đổi dạng, màn hình 320 và 390 px. Bài hình học riêng lấy 2.208 mẫu, đỉnh 27.514 trên giới hạn 32.768, 368 mẫu đòn địch. Bài kiểm tra nhóm có 24 lần bàn phím, 48 lần chạm, 20 mốc R và 48 lượt chiến đấu hoặc giảm chuyển động.|
|Âm thanh|So 4.186 cặp dấu âm của 92 kỹ năng. Bộ 24 âm thử không có mẫu vỡ đỉnh. Khi tắt từng kênh, tín hiệu thử của kênh tương ứng về 0. Đã thử xóa danh sách nguồn phát khi rời trận. Nhạc dùng 23 mô-típ tổng hợp với nhịp từ hồ sơ.|
|Tính năng cũ|Đã thử hướng dẫn, lưu tùy chọn, chuyển tab, thao tác offline, huy hiệu, nhận thưởng, sao lưu và phục hồi, trình duyệt chặn bộ nhớ, thay đổi kích thước và tạm dừng.|

Kết quả tổng hợp qua nhiều lượt phát triển. Xem [GitHub Actions](https://github.com/hoaipahm/doomdayss/actions/workflows/deploy.yml) để kiểm tra kết quả của cả 18 bài bắt buộc theo commit. Workflow chỉ phát hành khi tất cả đều qua.

## Đo hiệu năng trên máy này

Số đo tham khảo từ bản phát triển trước khi hoàn tất hiệu ứng. Brave headless, ANGLE Direct3D 11, Intel UHD Graphics, 1280 × 720. Bài `tests/performance/runner-performance.cjs` cho Strange đấu Captain America, chồng R, Q giữ và E, sau đó dùng F, đổi làn và nhảy. Mỗi mức có 36 khung làm nóng và 120 khung đo theo requestAnimationFrame. Bài đo tắt tiếng và sử dụng cùng vòng cập nhật, hiển thị và vẽ của game. P95 là thời gian mà 95% khung hình không vượt quá. Mốc 60 FPS cần khoảng 16,7 ms mỗi khung.

|Chất lượng|FPS trung bình|Trung vị ms|P95 ms|Lượt vẽ trung vị|Tam giác trung vị|
|---|---:|---:|---:|---:|---:|
|Cao|38,05|25,0|41,8|215|267.054|
|Vừa|41,33|24,8|40,1|181|227.832|
|Thấp|64,98|16,6|25,1|170|227.170|

Chọn **Thấp** nếu ưu tiên nhịp chạy trên GPU này. Chưa đạt 60 FPS ổn định. Các khung chậm vẫn có thể nhìn thấy. Bài đo ngắn, số hàng và hiệu ứng có thể khác khi thời gian thực thay đổi. Bài đầu trước khi gộp quầng sáng cho 35,61 / 41,81 / 48,90 FPS và 240 / 190 / 185 lượt vẽ trung vị. Trong một lần đo khi trình duyệt kiểm thử phần mềm cũng đang chịu tải, tốc độ chỉ còn 10,65 / 16,15 / 14,80 FPS. Không quy toàn bộ chênh lệch FPS giữa các lần cho thay đổi mã. Dữ liệu thô của lượt đo riêng là `native.json`. Tệp `perf.json` dùng readPixels đồng bộ ở 800 × 500 để chẩn đoán, không dùng làm số FPS.

### Các thay đổi về hiệu năng

- Gộp 38 quầng đèn trên cầu thành một nhóm instance, tránh vẽ lại cảnh phản chiếu ở mức thấp khi shader không đọc ảnh phản chiếu. Mức thấp dựng cảnh ở 66% chiều rộng và cao, giữ HUD ở độ phân giải màn hình.
- Tái sử dụng 120 hạt theo danh sách trống. Hạ số hạt xa theo chất lượng, giữ dấu khóa và đường cảnh báo. Kiểm tra các hạt đang hoạt động không chia sẻ cùng một đối tượng và tổng số hạt luôn đúng.
- Dùng bộ đệm hình học hiện có cho hiệu ứng đường chạy. Tránh thay lại ảnh SVG khi chỉ số ô không đổi. Nguồn âm ngắn được thu hồi khi kết thúc và dừng theo trạng thái màn chơi.
- Chia bước cập nhật khi khung chậm, kiểm tra đòn theo mốc sự kiện. Chưa đo độ ổn định bộ nhớ trong phiên nhiều giờ. Trình duyệt giữ lại các mô hình đã nạp để dùng lại và một AudioContext dùng chung.

## Giới hạn và bước kiểm tra tiếp theo

1. Khiên, búa, nhóm đạn và đòn lao có lịch va chạm riêng. Một số tia và chiêu diện rộng áp sát thương khi bấm. Chưa kiểm tra đồng bộ âm thanh với từng khung hình trên thiết bị thật.
2. Hoạt ảnh và âm thanh kết hợp tài sản cũ với các lớp mới. Chưa chứng nhận đủ từng giai đoạn chuyển động, độ rõ và độ chân thực của 92 chiêu. Màu tối của Void và phép Darkhold có thể khó đọc trên nền tối. Một số đòn thẳng bị thân nhân vật che ở góc nhìn sau lưng.
3. Chưa thử cảm ứng trên điện thoại vật lý, loa điện thoại và tai nghe thực. Chưa có đánh giá nghe của con người cho toàn bộ 92 chiêu hoặc sự khác biệt của từng mô-típ. Bản tiếng Việt dùng mô tả trích thiết kế, phần tiếng Anh đã cập nhật đủ 92 ô và cần kiểm tra thêm khi chơi.
4. Cảnh thử dùng hố từ đòn boss sẵn có. Chưa bổ sung hệ hố tự sinh độc lập. Một số hiệu ứng đẩy, hất, phân rã và phá nền được biểu diễn bằng hình học và trạng thái va chạm, không có mô phỏng vật lý riêng cho từng vật liệu. Doombot bám đội hình và phối hợp bắn cùng mục tiêu trên trục của Doom. Chưa có bộ lập chiến thuật độc lập cho từng máy.
5. Thử thêm các phiên dài trên thiết bị thật, ghi thời gian khung và âm thanh cùng lúc, kiểm tra từng kỹ năng từ trước lúc bấm đến sau lúc thu chiêu. Giữ trạng thái Runtime Tested cho tới khi đủ chứng cứ đối chiếu.

## Chạy lại

Sau khi cài phụ thuộc bằng `npm ci`, đặt `CHROME` tới Brave hoặc một trình duyệt Chromium nếu không dùng bản do Playwright quản lý. Dùng các lệnh PowerShell sau trong thư mục dự án.

```powershell
npm run build
npm run check:syntax
npm test
node tests/audio/voiceprints.cjs
node tests/performance/runner-performance.cjs
$env:SHOTS='1'
$env:NATIVE_GPU='1'
node tests/browser/runner-03.cjs
$env:PROOF='1'
node tests/browser/runner-03.cjs
Remove-Item Env:PROOF,Env:SHOTS
$env:SEQUENCE='1'
node tests/browser/runner-03.cjs
Remove-Item Env:SEQUENCE,Env:NATIVE_GPU
```
