# Crownfall · Nexus

**[Ch?i ngay](https://hoaipahm.github.io/doomdayss/)** ? [T?i HTML](https://github.com/hoaipahm/doomdayss/raw/refs/heads/main/Crownfall-Nexus.html) ? [M? th? vi?n c?c b?](START.html) ? [T?i li?u](docs/) ? [C?c nh?m ki?m th?](tests/)

## Runner 03 · bản chạy cục bộ

Mở [Crownfall-Nexus.html](Crownfall-Nexus.html) trong trình duyệt hỗ trợ WebGL 2. Vào **Tướng** để xem kỹ năng, chọn **Đấu tập** để thử với boss. Dùng A/D hoặc ←/→ đổi làn, Space hoặc ↑ để nhảy, S hoặc ↓ để trượt. Điện thoại hỗ trợ vuốt theo bốn hướng. Các phím Q, E, F, R cũng nhận 1–4. Nhấn P hoặc Esc để tạm dừng.

- Strange tích tối đa ba ấn bằng Q/E/F. Chạm R để mở Cuồng phong Watoomb. Giữ R 0,45 giây khi đủ ấn và còn ít nhất 15% máu để bắt đầu nghi thức Darkhold dài 0,65 giây. Trong dạng tối, F neo khe, F lần nữa trở về khe. R chủ động dùng Incursion.
- Sentry dùng E để tích Ổn định trước khi nhấn R. Void tiêu một điểm mỗi lần dùng Q/E/F. Trở về sớm bằng R để hồi máu. Nếu tiêu hết điểm, bạn tự trở về và không được hồi.
- Doom nhặt năm Rune rồi dùng R, chặn bằng E trong đội hình để dự trữ lực. Q hoặc lần bấm R tiếp theo tiêu lực này. Nếu đợi quá mười giây, máy tự thu hồi.
- Chọn chất lượng và giảm hiệu ứng trong cài đặt. Để dựng lại bản HTML, chạy `npm ci` rồi `npm run build`. Chạy `npm run check:syntax` và `npm test`. Đặt biến môi trường `CHROME` trỏ tới trình duyệt Chromium tương thích nếu chưa có trình duyệt Playwright.

Xem [ma trận 92 ô](docs/CROWNFALL_IMPLEMENTATION_STATUS.md), [cân bằng](docs/RUNNER-BALANCE.md), [kiểm thử và hiệu năng](docs/RUNNER-QA.md) và [màu gốc của Doom](docs/DOOM-BASELINE.md). Bản lưu V1 và các bảng chiêu lịch sử bên dưới mô tả phiên bản cũ.

## Điện Latveria

Bấm biểu tượng Doom trên thanh công cụ để mở thiết lập đồ họa/âm thanh, hướng dẫn tương tác, tổng hiệu lực thánh vật, nhiệm vụ có thưởng và sao lưu dữ liệu. Bốn ảnh ngai vàng/thánh đường được nhúng trong bản HTML; bấm **Xem ảnh** để xem trọn từng ảnh. Có thể bắt đầu hướng dẫn từ **Học chơi / Cách chơi**.

Thống kê và tiến độ được lưu trên thiết bị. Tải bản sao lưu JSON để chuyển sang thiết bị khác. [Chi tiết tính năng và kiểm tra phát hành](docs/gameplay-upgrade.md).

Mở **Crownfall-Nexus.html** trong Chrome hoặc Edge có WebGL 2. Bản chơi đã nhúng mã, phông chữ, hình nền và Three.js, có thể mở ngoại tuyến. Trình xem tệp chỉ hiện văn bản thì hãy mở tệp đã tải bằng trình duyệt. Game khởi động âm thanh sau lần tương tác đầu tiên.

## Thư viện tướng và kỹ năng

![21 tướng và dạng The Void của Sentry](screenshots/overview/portraits.jpg)

[Xem từng chân dung](screenshots/models) · [So sánh ba góc nhìn](screenshots/overview/hair.jpg)

Mỗi chiêu có ba khung hình từ lúc lấy đà đến khi kết thúc. Các cột lần lượt là Q, E, F và R.

- [Captain America đến Doctor Doom](screenshots/overview/skills1.jpg)
- [Ghost Rider đến Sentry và The Void](screenshots/overview/skills2.jpg)
- [Ảnh chiêu thức riêng lẻ](screenshots/actions) · [Bốn phong cảnh mới](screenshots/realms)

![Hiệu ứng chiến đấu và các vùng đất mới](screenshots/overview/arenas.jpg)

## Ảnh minh họa (Screenshots)

### Màn hình chính — Crownfall · Heroes · Nexus
![Màn hình chính Crownfall Heroes Nexus](screenshots/gameplay/01-main-menu.jpg)
*Giao diện chính với tạo hình Doctor Doom, tùy chọn chạy vô hạn, chọn tướng, chọn vùng đất, Đấu tập với boss, chuyển đổi ngôn ngữ VI/EN và Sổ chiến tích.*

### Chọn tướng 3D — Magneto
![Màn hình chọn tướng Magneto](screenshots/gameplay/02-hero-magneto.jpg)
*Mô hình 3D xoay tự do, thông số nội tại, bộ 4 kỹ năng (Q/E/F/R), chế độ xem Cận cảnh / Combo và danh sách 21 nhân vật.*

### Chọn tướng 3D — Sentry (Dạng Thần & The Void · 8 kỹ năng)
![Sentry Dạng Thần Hoàng Kim](screenshots/gameplay/06-sentry-golden.jpg)
![The Void Bàn Tay Hư Vô](screenshots/gameplay/07-sentry-void.jpg)
*Sentry bay lơ lửng vĩnh viễn trên không với 2 trạng thái biến đổi qua R (12s hồi chiêu, hồi ngay Q/E/F): Dạng Thần Hoàng Kim giảm 35% sát thương nhận và phóng Tia Mặt Trời; The Void giơ bàn tay 5 ngón ép quái thường/vật cản thành vệt bóng dưới đất (+3 HP).*

### Chiêu cuối 3D — Doctor Strange · Winds of Watoomb
![Doctor Strange gọi cuồng phong](tests/visual/strange-watoomb.png)
*Bốn nhịp gió quét ba làn. Đòn kết giữ trục lúc nhả R.*

### Chọn tướng 3D — Doctor Doom
![Màn hình chọn tướng Doctor Doom](screenshots/gameplay/03-hero-doctor-doom.jpg)
*Doctor Doom với vòng pháp trận xanh ngọc, cơ chế tích 5 Rune triệu hồi bản sao Doombot và xem trước từng chiêu thức.*

### Chọn tướng 3D — Knull
![Màn hình chọn tướng Knull](screenshots/gameplay/04-hero-knull.jpg)
*Knull (King in Black) cùng đôi cánh symbiote và thanh kiếm All-Black trên nền hiệu ứng không gian.*

### Lối chơi chạy 3 làn — Neon Reach
![Gameplay Doctor Doom tại Neon Reach](screenshots/gameplay/05-gameplay-neon-reach.jpg)
*Lối chơi chạy 3 làn góc nhìn thứ ba: thu thập Rune tích điểm nhân chuỗi, né vật cản, dùng 4 kỹ năng Q/E/F/R và đối đầu boss theo chặng.*

## Loki và Ultron

Mở **Tướng**. Hai nút đầu tiên là **LK** và **UL**. Chạm từng thẻ để xem chiêu và nghe âm thanh. Trong phòng trưng bày, bản xem trước cho thấy hiệu ứng khi có đủ ảo ảnh hoặc drone. Trong trận, nhìn dòng nội tại để biết số lượng đang có.

### LK · Loki · 119 HP

Dùng **E → Q → R** khi cần dồn sát thương. Nếu sắp bị trúng đòn, hãy giữ ảo ảnh. Một ảo ảnh đã đỡ đòn sẽ biến mất và không còn tăng sát thương. Bộ áo có các vạt riêng, viền vàng và bề mặt vải dệt. Hai bản sao có đường quét xuyên sáng và cử động theo khớp của Loki.

| Phím | Kỹ năng | Hồi chiêu | Tác dụng trong trận |
|---|---|---:|---|
| Q | Song đao ảo ảnh | 2,4 giây | Đánh hai hàng, 32 sát thương phép. Mỗi ảnh cộng 9 và vẫn tồn tại sau khi ném. |
| E | Ảo ảnh thế thân | 7,5 giây | Tạo hai ảnh trong 5 giây. Mỗi ảnh chặn một lần nhận sát thương, kể cả từ boss. |
| F | Bước qua không gian | 5,6 giây | Dịch chuyển đến làn Rune tiếp theo, gây 18 sát thương, né trong 1,15 giây. Thêm một ảnh, tối đa hai và làm mới thời gian tồn tại. |
| R | Thần kể chuyện | 12 giây | Dừng đường chạy và đồng hồ boss 1,5 giây. Hồi chiêu vẫn tiếp tục. Quét ba hàng, gây 85 sát thương vũ trụ và tiêu hao mỗi ảnh để cộng 20. |

### UL · Ultron · 156 HP

Dùng **Q → F → Q** khi Q sáng trở lại để có ba drone. Giữ cả ba nếu máu thấp. Khi một đòn có thể hạ gục Ultron, ý thức sẽ chuyển sang bầy máy, tiêu hao ba drone và trở lại với 32 HP cùng một giây miễn sát thương. Nếu đã dùng E hoặc R, cần tích lại đủ ba chiếc để kích hoạt nội tại. Những mảng giáp thép chồng lên lõi máy đỏ. Tia năng lượng và vệt bay bám vào tay, chân cùng drone đang hoạt động.

| Phím | Kỹ năng | Hồi chiêu | Tác dụng trong trận |
|---|---|---:|---|
| Q | Tia chấn động | 2,35 giây | Hai tia từ lòng bàn tay xuyên hai hàng, gây 34 sát thương năng lượng và tạo một drone. |
| E | Tái cấu trúc | 7,4 giây | Tạo 26 khiên trong 3 giây. Thu hồi toàn bộ drone để chữa 11 HP mỗi chiếc. |
| F | Bay phản trọng lực | 6,1 giây | Gây 19 sát thương và bay trong 2,6 giây. Tạo một drone. Sét vẫn đánh trúng khi đang bay. |
| R | Mệnh lệnh Ultron | 11,8 giây | Pháo hội tụ quét ba hàng, gây 86 sát thương năng lượng và tiêu hao mỗi drone để cộng 15. |

Sát thương trong bảng là giá trị trước khi tính kháng. Tên chiêu, thời gian và thông số do Crownfall điều chỉnh cho lối chơi chạy ba làn. Mở `nexus.js` để xem mô hình và khớp của hai tướng. Chạy `node tools/nexus-reel.cjs` sau khi dựng game để xuất video tám kỹ năng nếu đã cài Chromium và FFmpeg.

## Ghost Rider · Hell Cycle

Chọn Ghost Rider rồi chạm Mô tô hoặc nhấn F. Trong 1,8 giây, tốc độ chạy gấp 4,5 lần tốc độ thường của chặng hiện tại. Hồi chiêu 5,9 giây tính từ lúc kích hoạt. Có thể đổi làn, nhảy hoặc dùng chiêu khác khi đang chạy xe.

- Xe vượt qua mọi hàng vật cản và đòn boss mà không mất máu, khiên hay chuỗi Rune. Bạn vẫn phải đi đúng làn Rune để nhặt vật phẩm.
- Tốc độ xe không bị giảm khi kết hợp với R. Nếu thời gian làm chậm còn lại sau khi xuống xe, nó tiếp tục có hiệu lực. Sát thương ban đầu vẫn áp dụng cho tối đa hai hàng và F khắc một dấu.
- Tia lửa, vệt cháy và đốm than đi theo vị trí hai bánh xe. Tiếng lửa và động cơ dùng âm thanh tổng hợp trong game.
- Sau khi dựng game, chạy node tests/browser/cycle-test.cjs để kiểm tra tốc độ, va chạm ở đầu và cuối chiêu, đổi làn, nhảy và tạm dừng. Chạy node tools/hell-cycle.cjs để xuất video nếu có FFmpeg.

## Điều khiển

- Mở Tướng, chọn một nhân vật và kéo ngang để xoay mô hình. Chạm Q, E, F hoặc R để xem chiêu. Dùng phần xem chuỗi động tác để kiểm tra chuyển động trước khi vào trận.
- Thử R của Black Panther để thấy bóng báo và vệt vuốt chéo. Lõi ngực và hai bàn tay Iron Man hội tụ năng lượng khi dùng R. Thanos giữ năm viên đá theo cơ chế của Crownfall.
- Trên màn hình cảm ứng, vuốt ngang đổi làn, vuốt lên nhảy. Lệnh được xử lý ngay khi vượt ngưỡng vuốt. Trong 115 mili giây cuối của hồi chiêu hoặc trước lúc chạm đất, người chơi có thể bấm trước một lần. Tạm dừng sẽ xóa lệnh chờ.
- forge.js dựng các phần trang phục theo xương cho nhóm tướng cũ. stage.js xử lý phông nền, tư thế và điểm đặt chân ở màn hình chọn tướng. tailor.js xử lý vật liệu và áo choàng. motion.js điều khiển chuyển động bổ sung. nova.js và radiance.js dựng hiệu ứng.
- Để kiểm tra sau khi sửa mã, chạy node build.cjs rồi chạy các tệp kiểm thử bằng Node. Đặt biến CHROME trỏ tới Chromium có hỗ trợ WebGL 2. Có thể dùng SKIP_SHOTS=1 để bỏ xuất ảnh kiểm tra.

## Hiệu ứng và kỹ năng

Chọn **Tướng**, nhấn một trong bốn thẻ chiêu rồi kéo để xem chuyển động từ bên cạnh. Trong trận, dùng Q, E, F, R hoặc bốn nút ở cạnh dưới. Bản này giữ thông số chiến đấu của Nova, gồm sát thương, thời gian hồi và điều kiện trúng đòn. Ánh sáng còn lưu lại sau cú đánh không gây thêm sát thương. Trạng thái né và bay kết thúc theo đồng hồ trên màn hình.

### Xem và nghe chuyển động

Nhấn **Tướng**, chọn **IM** rồi nhấn **Combo** ở cạnh nút phát lại. Trong gần sáu giây, Iron Man chạy, đổi hướng, tăng lực đẩy và bắn Unibeam. Dùng **Dừng**, chạm vào thẻ chiêu hoặc chọn người khác để ngắt màn diễn. Cả 21 tướng có chế độ này. Combo là bản xem trước rút gọn. Trong trận, từng kỹ năng vẫn cần thỏa điều kiện và hồi chiêu như cũ.

- Bật biểu tượng loa để nghe tiếng bước chân và tiếng đổi làn. Dùng tai nghe để nghe rõ hướng di chuyển. Tiếng tua máy của Iron Man thay đổi theo độ nâng và độ nghiêng. Magneto lơ lửng trên đường nên âm nền là từ trường. Khi chạy, Ghost Rider có tiếng mắt xích. Tiếng động cơ xe xuất hiện khi dùng F.
- Kích hoạt E với Moon Knight để xem các dải vải chéo. Với Knull, các gai đỏ đen dựng lên dọc sườn. Với Thor, sét chạy từ trên xuống hai bên búa. Pháp trận của Strange và Doom vẫn hiện ở tay và quanh người khi tạo khiên.
- Các âm thanh được tổng hợp trực tiếp bằng Web Audio. Đây là thiết kế âm thanh riêng cho game, không có bản thu từ phim.
- **Giảm chuyển động** tắt rung và nghiêng máy quay, giảm độ sáng và biên độ chuyển động phụ.

### Thử cảm giác bay

| Tướng | Phím F | Điểm dễ thấy khi đổi làn |
| --- | --- | --- |
| Iron Man | Jet Boost | Luồng phản lực ở đế giày và lòng bàn tay uốn theo hướng bay. |
| Hulk | Meteor Leap | Đá vỡ khi bật nhảy, vệt gamma khi lao xuống và sóng tiếp đất. |
| Thor | Bifrost | Dải sáng bảy màu sau chân và tia sét nối với búa. |
| Solar Regent | Wing Flare | Cánh mở rộng, lông vũ vàng và vệt sáng từ đầu cánh. |
| Doctor Doom | Jet Flight | Phản lực xanh ngọc cho cả Doom và hai bản sao. Tích 5 Rune, dùng R rồi F để thử. |
| Moon Knight | Cape Glide | Vệt bạc và trăng khuyết ở hai mép áo choàng. |
| Knull | Wings of Darkness | Màng cánh đỏ đen, gân cánh ở cả hai phía và vệt đỏ trên đầu cánh. |
| Spider-Man | Web Swing | Sợi tơ xoắn từ cổ tay hướng lên điểm neo, chuyển động theo vòng cung. |
| Magneto | Magnetic Flight | Mảnh kim loại chạy theo đường sức từ, tia điện nối từ chân tới các mảnh thép đang bay. |

### Thử phối hợp kỹ năng

- Iron Man có thể dùng F rồi R để bắn từ trên cao. Chùm tia chính xuất phát từ ngực.
- Magneto tích thép bằng Q hoặc dùng E để đỡ đòn trước khi kích hoạt xung từ R.
- Wolverine dùng Q → R → Q để cào chéo rồi chém tiếp ngay khi Cuồng nộ bắt đầu.
- Chế độ **Giảm chuyển động** giảm mật độ hạt và độ sáng của các đường năng lượng. Đường bay của nhân vật vẫn tuân theo cùng quy tắc.

### Mã nguồn và kiểm tra

Mô-đun motion.js điều chỉnh nhịp chạy, lấy đà, xoay thân, nghiêng và tiếp đất của từng tướng. Mô-đun nova.js tạo hình học cho vệt chuyển động, cạnh phát sáng, mảnh vỡ và hiệu ứng kỹ năng. radiance.js phối hợp các lớp này với hệ hạt. runner.js điều khiển camera, vị trí khớp và bản xem trước. Chạy `node tests/exploratory/nova-test.cjs` để kiểm tra từng chiêu và chuỗi chiêu chồng nhau ở cả hai chế độ chuyển động. Bài thử kiểm tra giá trị hữu hạn của dữ liệu hình học, giới hạn bộ đệm, cất cánh và hạ cánh. Hình minh họa của các bài thử được ghi vào thư mục chạy lệnh.

## Phòng trưng bày

- Mở **Tướng** rồi chọn một trong 21 nhân vật để xem màn ra mắt có động tác, ánh sáng và âm thanh riêng. Biểu tượng mũi tên vòng tròn sẽ phát lại từ đầu và đưa tướng về góc chính diện.
- **Chân dung** đưa máy quay đến khuôn mặt. Kéo ngang để xem góc nghiêng. Chọn tiếp tướng khác để so sánh ở cùng khoảng cách. Bấm **Toàn thân** để trở về. Các tướng để lộ mặt có tạo hình riêng. Các tướng đeo mặt nạ và mũ kín có thiết kế riêng, giữ mặt nạ của Doom.
- Bàn tay trái và phải có hướng ngón cái riêng. Các đốt ngón gập về phía lòng bàn tay. Khi thi triển, Doctor Strange hướng hai lòng bàn tay về trước, Iron Man để lộ bộ phát sáng và Thanos đưa mu găng đính năm viên đá ra trước.
- Nếu bật giảm chuyển động, màn ra mắt được giản lược. Bấm nút sóng ở thanh trên để đổi chế độ.

## Magneto, Wolverine và nhóm Midnight

Trong **Tướng**, hai nút kế bên UL là **MG** (Magneto) và **WV** (Wolverine). Năm nút kế tiếp là **GR**, **MK**, **KN**, **VN** và **SM**. Mở thẻ chiêu để xem động tác và nghe hiệu ứng. Dùng **Đấu tập với boss** để thử ngay một cặp đấu. Ở màn hình dọc nhỏ, vuốt dọc bảng kỹ năng để thấy nút chọn.

Mỗi nhân vật có một bộ chiêu dùng trong vai trò người chơi. Khi làm boss, mỗi người có một kiểu đòn theo làn riêng, có cảnh báo trước. Tên chiêu Việt hóa, cơ chế tích điểm, hồi chiêu, hồi phục và sát thương là lựa chọn thiết kế của Crownfall. Các phiên bản truyện và phim có thể khác nhau. Mô hình sử dụng hình học 3D cách điệu theo các ảnh tham chiếu và âm thanh tự tổng hợp.

### Magneto · 136 HP

**Từ hóa** cho phép bạn tích tối đa ba mảnh thép. Mỗi lần dùng Q hoặc đỡ đòn bằng khiên E, bạn nhận một mảnh. Nếu sắp gặp đòn khóa làn, bật khiên trước khi tung R để tăng sát thương.

| Phím | Chiêu | Hồi (giây) | Sát thương gốc | Tác dụng |
| --- | --- | ---: | ---: | --- |
| Q | Mưa sắt | 2,6 | 34 | Phóng kim loại xuyên hai hàng. |
| E | Khiên từ trường | 6 | — | Chặn tổng cộng 40 sát thương trong 3,5 giây. |
| F | Bay từ lực | 5,8 | — | Bay và hút Rune từ cả ba làn trong 2,4 giây. Vẫn phải né sét. |
| R | Xung điện từ | 11,5 | 89–128 | Quét ba hàng, làm chậm 2 giây. Tiêu thụ toàn bộ thép, mỗi mảnh cộng 13 sát thương. |

Boss Magneto dùng **Đảo cực**, luân phiên khóa một rồi hai làn bằng vòng từ tím.

### Wolverine · 158 HP

**Tự lành** bắt đầu sau ba giây không mất máu. Mỗi giây tiếp theo hồi 2 HP. Chiêu E tạm thay nhịp hồi này bằng tốc độ cao hơn. Thử Q → R → Q để tận dụng lần đặt lại hồi chiêu.

| Phím | Chiêu | Hồi (giây) | Sát thương gốc | Tác dụng |
| --- | --- | ---: | ---: | --- |
| Q | Vuốt Adamantium | 2,2 | 32 | Chém chéo bằng hai tay vào hàng đầu. |
| E | Tái tạo tế bào | 8 | — | Hồi 7 HP mỗi giây trong 4 giây, kể cả khi trúng đòn. |
| F | Nhảy vồ | 4,8 | 25 | Vồ hàng đầu, né đòn trong 1,3 giây. |
| R | Cuồng nộ | 12 | 76 | Cào ba hàng và hồi ngay Q. Trong 4 giây, Q xuyên hai hàng và chỉ cần 1,1 giây để hồi. |

Boss Wolverine dùng **Vuốt phục kích** để nhắm vào làn bạn đang đứng khi rời đường Rune. Đổi làn khi dấu cào xuất hiện.

### Ghost Rider · 148 HP

**Dấu tội lỗi**. Q và F khắc tối đa 3 dấu. R tiêu thụ mỗi dấu để gây thêm 14 sát thương.

| Phím | Chiêu | Hồi (giây) | Sát thương gốc | Tác dụng |
| --- | --- | ---: | ---: | --- |
| Q | Xích địa ngục | 2,6 | 35 | Quất xích lửa xuyên hai hàng và khắc một dấu. |
| E | Áo choàng lửa | 6,3 | 14 | Thiêu hàng đầu và tạo 30 khiên trong 3 giây. |
| F | Mô tô địa ngục | 5,9 | 24 | Tốc độ ×4,5 trong 1,8 giây. Xuyên mọi vật cản, miễn sát thương và hiệu ứng bất lợi. Khắc một dấu. |
| R | Ánh nhìn phán xét | 12 | 83 | Thiêu đốt ba hàng, làm chậm 2 giây. Tối đa 125 sát thương gốc. |

Khi đối đầu với Ghost Rider, hãy chú ý **Roi hỏa ngục**. Né mắt xích rực lửa. Đòn thứ ba quét cả hai làn nguy hiểm.

### Moon Knight · 135 HP

**Trăng tròn**. Mỗi Q, E hoặc F tăng một pha. Đủ 3 pha, R hồi thêm 24 HP và làm mới Q.

| Phím | Chiêu | Hồi (giây) | Sát thương gốc | Tác dụng |
| --- | --- | ---: | ---: | --- |
| Q | Phi tiêu trăng | 2,1 | 29 | Phóng một loạt phi tiêu xuyên hai hàng. |
| E | Giáp tái sinh | 7,4 | — | Băng vải quấn quanh người, hồi 18 HP và tạo 20 khiên trong 3 giây. |
| F | Lượn cánh trăng | 5,4 | 17 | Bật lên, dang áo choàng và lướt qua mặt đất trong 2,2 giây. |
| R | Quyền Khonshu | 10,8 | 89 | Đánh sập ba hàng kể cả hố sâu, làm chậm 1,5 giây. |

Khi đối đầu với Moon Knight, hãy chú ý **Mưa trăng khuyết**. Phi tiêu trăng lưỡi liềm luân phiên đổi làn. Bám đường Rune.

### Knull · 152 HP

**Vực thẳm sống**. Q tích tối đa 3 mảnh vực thẳm. R đổi mỗi mảnh thành 10 sát thương và 6 khiên trong 4 giây.

| Phím | Chiêu | Hồi (giây) | Sát thương gốc | Tác dụng |
| --- | --- | ---: | ---: | --- |
| Q | Hắc kiếm | 3 | 41 | Vung kiếm xuyên hai hàng, tích một mảnh vực thẳm. |
| E | Giáp vực thẳm | 6 | — | Giáp symbiote chặn 42 sát thương trong 3,5 giây. |
| F | Cánh hắc ám | 6,1 | 23 | Sải cánh trong 2 giây, xé toạc hàng đầu. |
| R | Đàn rồng bóng tối | 13 | 101 | Triệu hồi rồng nuốt bốn hàng, kể cả hố sâu. |

Khi đối đầu với Knull, hãy chú ý **Hắc kiếm**. Đường chém đỏ khóa hai làn ở mỗi đòn chẵn.

### Venom · 168 HP

**Cơn đói**. Q và F tích tối đa 3 điểm. R tiêu thụ mỗi điểm để hồi 7 HP và tăng 9 sát thương.

| Phím | Chiêu | Hồi (giây) | Sát thương gốc | Tác dụng |
| --- | --- | ---: | ---: | --- |
| Q | Roi cộng sinh | 2,5 | 35 | Vươn tua xuyên hai hàng và tích một điểm đói. |
| E | Tái tạo mô | 7,5 | — | Tái tạo 26 HP, tạo 12 khiên trong 2 giây. |
| F | Vồ mồi | 4,9 | 26 | Nhảy vồ, né sát thương trong 1,4 giây và tích một điểm đói. |
| R | Hàm răng Venom | 11,8 | 85 | Khép hàm trên ba hàng và phá hố sâu. Hồi tối đa 21 HP. |

Khi đối đầu với Venom, hãy chú ý **Bẫy tua ký sinh**. Tua ký sinh nhắm làn bạn đang đứng nếu thiếu Rune.

### Spider-Man · 118 HP

**Liên hoàn**. Q giăng tối đa 3 lớp tơ. Mỗi lớp tăng 12 sát thương cho R. Dùng R khi đu tơ để hồi ngay Q.

| Phím | Chiêu | Hồi (giây) | Sát thương gốc | Tác dụng |
| --- | --- | ---: | ---: | --- |
| Q | Bắn tơ | 2 | 26 | Trói hàng đầu, làm chậm 0,8 giây và tích một lớp tơ. |
| E | Giác quan nhện | 5,8 | — | Né mọi đòn trong 1,5 giây. Làm chậm đường chạy 2 giây. |
| F | Đu tơ | 4,8 | 18 | Bám tơ, đu qua vật cản trong 2,1 giây và đá hàng đầu. |
| R | Bốn chân máy | 10,5 | 80 | Bốn chân máy xuyên ba hàng. Tối đa 116 sát thương gốc. |

Khi đối đầu với Spider-Man, hãy chú ý **Bẫy tơ**. Mạng tơ vàng phủ hai làn cách lượt. Nhìn tâm lưới để né.

### Tham khảo về năng lực

- [Magneto](https://en.wikipedia.org/wiki/Magneto_%28Marvel_Comics%29) · Điều khiển từ trường, kim loại, bay và tạo khiên.
- [Wolverine trong hồ sơ nhân vật của Marvel](https://cdn.marvel.com/u/prod/marvel/i/pdf/MMRPG_CharacterProfiles_20240717.pdf#page=23) · Móng vuốt, khả năng tự lành và cuồng nộ.
- [Johnny Blaze](https://en.wikipedia.org/wiki/Ghost_Rider_(Johnny_Blaze)) · Lửa địa ngục, mô tô, dây xích và ánh nhìn phán xét.
- [Moon Knight](https://www.marveldirectory.com/profile.php?slug=marc-spector-616) · Áo choàng lượn và [phi tiêu trăng](https://marvel.fandom.com/wiki/Moon_Knight%27s_Crescent_Darts).
- [Knull trong truyện Marvel](https://share.marvel.com/comics/discover/1956/knull) · Rồng symbiote và [All-Black](https://marvel.fandom.com/wiki/Knull_%28Earth-616%29).
- [Eddie Brock](https://share.marvel.com/comics/discover/713/venom-eddie-brock) · [Symbiote Venom](https://marvel.fandom.com/wiki/Venom_%28Symbiote%29_%28Earth-616%29).
- [Iron Spider](https://spideyodds.com/spider-man/iron-spider/) · Phiên bản trong game dùng bốn chân máy trên giáp đỏ vàng.

## Điều khiển

- **Space, W, ↑, nút Nhảy hoặc vuốt lên** cho mọi tướng nhảy thường trong 0,78 giây, ngay cả khi chiêu 3 đang hồi. Căn thời điểm để vượt tường thấp, quái đất và Mimic. Quái bay, quái lớn, cổng cao và đòn boss vẫn gây sát thương. Khi tướng đang bay, hãy đợi đến khi tiếp đất mới nhảy thường.
- **F hoặc 3** dùng kỹ năng di chuyển riêng. Với Hulk, đây là cú nhảy thiên thạch có sát thương. Với Doom, đây là phản lực. Nút nhảy thường tách riêng ở góc dưới bên phải màn hình.
- Trong mục **Tướng**, kéo để xoay, bấm **Cận cảnh** rồi **Toàn thân** để xem các lớp trang phục. Thẻ chiêu sẽ đưa camera về góc rộng khi phát hiệu ứng.
- 21 mô hình được dựng bằng hình học 3D, vật liệu vải, da và kim loại, khớp tay chân, áo choàng động cho các tướng có áo choàng. Strange có thế tay và pháp trận, Thor nâng Mjolnir, Captain America mang khiên, Thanos có năm viên đá. Từng tướng có âm hiệu, mỗi chiêu có một tổ hợp âm thanh. Âm thanh được tổng hợp bằng Web Audio, không có lồng tiếng.

## Ngôn ngữ và sổ chiến tích

- Dùng nút **VI / EN** ở menu, khi chọn tướng hoặc khi tạm dừng. Bản Việt có cả tên chiêu gốc tiếng Anh. Chạm vào từng thẻ kỹ năng trong **Tướng** để xem trước chuyển động, hiệu ứng và nghe âm thanh. Nút hình sóng giảm chuyển động và độ sáng.
- Nhấn biểu tượng cuộn giấy, kỷ lục hoặc phím **H** để mở **Sổ chiến tích**. Mở sổ khi chạy sẽ tạm dừng. Đóng sổ rồi bấm **Tiếp tục** để trở lại. Đồng hồ trên đường chạy hiển thị thời lượng chơi thực trong game, không tính thời gian tạm dừng.
- Sổ lưu 60 lượt gần đây, tổng lượt, tổng thời gian và điểm tốt nhất của chế độ vô hạn. Chọn **Điểm cao** để xếp hạng các lượt vô hạn còn lưu. **Đấu tập** có danh sách riêng. Mở từng dòng để xem chi tiết, gồm chuỗi Rune dài nhất và số lần dùng từng kỹ năng. Sổ cập nhật sau mỗi 10 giây chơi, khi dừng và khi kết thúc. Thoát đột ngột có thể mất phần chưa lưu. Sổ không khôi phục ván đang chơi sau khi tải lại.
- Dữ liệu nằm trong bộ nhớ cục bộ của trình duyệt. Dùng cùng thiết bị, trình duyệt, tên tệp và đường dẫn để tiếp tục xem lịch sử. Không đồng bộ giữa các máy. Nếu trình duyệt chặn bộ nhớ, sổ chỉ giữ dữ liệu trong phiên hiện tại.

## English quick start

Open **Crownfall-Nexus.html** with WebGL 2 enabled. The single file works offline. Tap **VI / EN** in the menu or while paused. Choose **Heroes**, tap **Combo** to audition a run, sidestep, mobility skill and ultimate, or use **Portrait** to see the face, drag to rotate, or replay the entrance with the circular arrow. Tap any skill card to preview its effects. Pick a hero and start an endless run or choose **Boss practice**.

Swipe, tap either side, or use A/D to change lanes. Tap the four skill icons or press Q, E, F and R. Use Space, W, ↑, the Jump button or swipe up to jump over low walls and smaller ground enemies. F or 3 activates the movement skill. Collect green runes and red health orbs. Doom needs five runes to summon two copies. For ten seconds they mimic his skills and confuse enemies. Press P or Esc to pause. The scroll icon or H opens the run chronicle. Tap a row for details. Practice results do not affect the endless record. The 60 latest runs are kept locally if storage is available. Keep the same file path and browser to retain history.

## Vòng boss và kỹ năng phối hợp

- Mỗi vòng gồm 20 lần chạm trán. Nếu đối thủ trùng với tướng đang chơi, Doom sẽ thay thế. Boss rút lui vẫn được tính là một lần chạm trán. Bảng điểm chỉ cộng mạng khi bạn hạ boss.
- Vòng mới bắt đầu khi boss đầu tiên xuất hiện lại. Boss có thêm máu và sát thương, động tác lấy đà ngắn hơn, các hàng tấn công gần nhau hơn. Thời gian báo đòn giảm từ 2,45 giây ở vòng 1 xuống khoảng 1,92 giây ở vòng 7. Đấu tập giữ thông số gốc.
- Bốn cảnh mới gồm Đèo Hồng Diệp, Vườn Biển Sâu, Đài Thiên Văn Sa Mạc và Xưởng Tàu Mặt Trăng.
- Iron Man dùng F rồi Q để xuyên hai hàng khi bay. Ultron giữ sẵn hai drone rồi dùng Q để đánh ba hàng. Giữ ba drone để dự phòng hồi sinh hoặc tiêu hao chúng với E và R.
- Black Panther dùng E đỡ đòn để tích động năng. Sau đó F hồi ngay Q hoặc R quét ba hàng và làm chậm 1,15 giây. Wolverine dùng R rồi liên tục tung Q trong bốn giây cuồng nộ.
- Chọn SN để thử Sentry. Dùng R để chuyển dạng rồi thử lại Q, E và F. Trong phòng trưng bày, thẻ kỹ năng đổi theo dạng hiện tại.
- Chạy `node tests/exploratory/tour-test.cjs --shots` để kiểm tra mười vòng và xuất ảnh chơi thử vào `dist`.

## Chơi

- Bấm **Tướng** để xem mô hình, nội tại, máu, hệ kháng, thông số và mô tả bốn kỹ năng. Kéo để xoay mô hình. Dùng hai mũi tên hoặc 21 nút viết tắt, rồi bấm **Chọn tướng**.
- Bấm **Bắt đầu** để chạy vô hạn. Chạm hai bên màn hình hoặc vuốt ngang để đổi làn. Trên máy tính dùng A/D hoặc ←/→. Chạm biểu tượng kỹ năng hoặc bấm Q, E, F, R (cũng có thể dùng 1–4). Vuốt lên tương đương phím Space để nhảy thường. P hoặc Esc tạm dừng. Biểu tượng sóng giảm chuyển động.
- Chế độ tự động bắt đầu ở vùng của tướng, chuyển cảnh sau mỗi 540 m. Người chơi có thể chọn cố định một trong mười vùng. Đi theo làn Rune để tránh chướng ngại và đòn đánh. Viên đỏ xuất hiện cùng Rune mỗi 7 hàng, hồi 24 HP hoặc cộng 45 điểm khi đầy.
- Mỗi mét cộng một điểm. Mỗi Rune cộng 100 điểm nhân hệ số. Cứ 4 Rune liên tiếp tăng một bậc cho các Rune tiếp theo, tối đa ×5. Bỏ lỡ Rune hoặc mất máu sẽ đứt chuỗi. Phá mục tiêu cộng 75 điểm. Hạ boss cộng 6 lần máu tối đa của boss. Kỷ lục được lưu trên trình duyệt nếu cho phép bộ nhớ cục bộ.
- **Đấu tập với boss** cho chọn đối thủ tùy ý, kể cả chính mình. Hạ boss trước khi hết giờ. Chế độ này không cộng vào kỷ lục. Chạy vô hạn vẫn tiếp tục nếu boss rút lui.

## Doctor Doom

| Nút | Kỹ năng | Hồi gốc | Tác dụng |
| --- | --- | --- | --- |
| Q | Arcane Beam | 3 giây | 39 sát thương phép. Mỗi bản sao thêm 14, tổng 67 trước kháng. |
| E | Force Field | 4 giây | 24 khiên trong 2,4 giây. Mỗi bản sao thêm 8, tổng 40. |
| F | Jet Flight | 4 giây | Bay 1,8 giây. Bay lại trên không sẽ kéo dài chuyến bay. Sét vẫn đánh trúng. |
| R | Doombot Legion | 6 giây | Tốn 5 Rune. Hai bản sao tồn tại 10 giây, đặt lại ngay thời gian hồi của ba chiêu đầu, sau đó Q/E/F hồi trong 1 giây mỗi lần dùng. |

R không tự tung các chiêu còn lại. Mỗi khi Doom dùng Q, E hay F, hai bản sao cùng bắn, cùng dựng khiên hoặc cùng bay. Khiên được làm mới, không cộng dồn vô hạn. Thời gian hồi 6 giây của R chạy ngay khi gọi quân. Không thể gọi chồng quân. Rune nhặt trong lúc phân thân vẫn tính điểm và chuỗi. Có thể tích tiếp 5 Rune khi máy còn hoạt động.

Khi phân thân, boss chọn ngẫu nhiên một trong ba mục tiêu với xác suất bằng nhau. Dấu ngắm đỏ đánh dấu làn ở thời điểm khóa mục tiêu. Đòn nhắm bản sao không trừ máu Doom kể cả nếu đổi làn sau đó. Khi bị nhắm trực tiếp, Doom có thể né hoặc chắn. Hai quái cùng hàng nhắm hai mục tiêu khác nhau. Đòn đã đến quá gần (dưới khoảng 0,74 giây) giữ nguyên đường đánh. Tường và cổng là vật cản.

## Mười tướng của bản Ascendant

Không cần tích Rune để dùng chiêu cuối. Mỗi tướng có cơ chế riêng. Kháng trùng hệ giảm 12% sát thương nhận vào cho tướng và boss. Các con số trong bảng kỹ năng là sát thương gốc. Mỗi lần tấn công trúng cả boss hiện tại và hàng địch gần nhất trong tầm. Một số chiêu phá nhiều hàng.

| Tướng | HP | Cơ chế riêng |
| --- | ---: | --- |
| Captain America | 150 | Đỡ đòn để lần ném khiên sau tăng 16 sát thương và xuyên hàng thứ hai. |
| Black Panther | 112 | Hấp thụ đòn đánh thành động năng, tăng sát thương cho lần đánh sau. |
| Iron Man | 126 | Pulse và Boost tích điện, Unibeam tiêu thụ tối đa ba mức. |
| Hulk | 182 | Càng mất máu càng mạnh, tối đa +30% sát thương. |
| Thor | 146 | Ném Mjolnir để tăng 18 sát thương cho Bifrost hoặc Storm. |
| Doctor Strange | 108 | Sau khi mở cổng, Bolts mạnh hơn và xuyên hai hàng. |
| Thanos | 156 | Năm viên đá lần lượt tăng sát thương, né đòn, tạo khiên, làm chậm và hồi HP. |
| Solar Regent | 120 | Hồi dư HP sẽ tạo khiên. |
| Storm Oracle | 110 | Spark tích dấu ấn, Tempest giải phóng tối đa ba ấn. |
| Iron Colossus | 170 | Drive chuyển một nửa khiên còn lại thành sát thương. |

Ở vòng đầu, boss xuất hiện lần lượt tại 160, 510, 930, 1.410, 1.970, 2.580, 3.230, 4.050, 4.620 và 5.190 m theo thứ tự trong bảng. Tiếp theo là Ghost Rider ở 5.740 m, Moon Knight ở 6.310 m, Knull ở 6.920 m, Venom ở 7.560 m, Spider-Man ở 8.170 m, Magneto ở 8.800 m, Wolverine ở 9.460 m, Loki ở 10.160 m, Ultron ở 10.860 m và Sentry ở 11.520 m. Nếu chọn tướng trùng boss, Doom sẽ thế chỗ. Mỗi vòng dài 11.560 m. Tốc độ, mật độ chướng ngại và sức mạnh đối phương tăng dần, có giới hạn để giữ khả năng né và hạ boss.

## Mã nguồn và kiểm thử

Chạy các lệnh từ thư mục gốc. Mã game nằm trong `src/`, mô hình riêng trong `src/heroes/`, tài nguyên trong `assets/`, kiểm thử trong `tests/` và công cụ kết xuất trong `tools/`.

Sau khi build, chạy `node tools/review-regent.cjs --oracle` để xuất 11 ảnh vào `dist/storm-oracle/review.html`. Bỏ `--oracle` để xem Solar Regent. Chạy `node tests/exploratory/storm-oracle.cjs` để kiểm tra trục xoay và chuyển động của vòng phép.

Chạy `node tools/roster.cjs` để dựng lại `dist/roster/index.html` từ cảnh 3D của game. Mỗi tướng có ảnh cận mặt, toàn thân và bốn thời điểm ra chiêu. The Void có hàng riêng. Nút dưới ảnh mở trực tiếp mô hình hoặc chiêu trong game. Ví dụ, `Crownfall-Nexus.html#hero-5-3` mở Winds of Watoomb của Doctor Strange. Kéo trên mô hình để xem mặt sau áo choàng.

Chạy `node tests/unit/cast-details.cjs` để kiểm tra tư thế, chuyển động vải và giới hạn bộ đệm khi chồng bốn chiêu ở hai mức chi tiết trong trận và phòng trưng bày.

Nút **Nghe âm** trong bảng tướng phát riêng âm thanh của chiêu ở nhịp trong trận. Có thể mở trang này ngoại tuyến. Chạy `node tests/audio/voiceprints.cjs` để so sánh năng lượng ở sáu dải tần theo từng khoảng 50 ms cho 88 âm chiêu, bao gồm cả hai dạng của Sentry. Phép đo giúp phát hiện âm trùng và tín hiệu quá lớn. Độ tương đồng của phổ âm chưa thể thay thế việc nghe thử.

Chạy `node tests/exploratory/combo-test.cjs` để kiểm tra 20 màn Combo, chuyển sang chiêu khác giữa chừng và bố cục ở bốn kích thước. Chạy `node tests/exploratory/motor-test.cjs` để đo âm thanh lúc chạy, bay và tắt. Chạy `node tests/audio/sounds-test.cjs` để kiểm tra 280 âm hiệu. Chạy `node tests/browser/offline.cjs` để thử bản đóng gói ngoại tuyến và các nút cảm ứng. Các lệnh này dùng Chromium sau khi cài các gói bên dưới.

Dùng Node.js 22 trở lên, chạy `npm ci` rồi `node build.cjs`. Tệp index.html là khuôn đóng gói. Mở Crownfall-Nexus.html sau khi build. Chỉ cần chạy tools/sky.py khi muốn tạo lại bầu trời, với NumPy, SciPy và Pillow.

- midnight.js chứa thông số và bản dịch của mười tướng. mutants.js và night-rig.js dựng hình, khớp và chuyển động. glyphs.js định nghĩa hình dạng cho các hiệu ứng hạt. Chạy `node tests/browser/offline.cjs` để thử bản HTML khi tắt mạng. Chạy `node tests/audio/sounds-test.cjs` để kiểm tra 280 sự kiện âm thanh của nhóm mới.
- radiance.js tạo họa tiết, vệt sáng, tia sét, vụ nổ và pháp trận trong không gian 3D. locale.js chứa bản dịch. journal.js quản lý sổ chiến tích.
- runner.js quản lý vòng lặp, giao diện, điểm, chiến đấu, khóa mục tiêu và bộ đếm thời gian.
- arsenal.js chứa thông số kỹ năng, mô tả, hệ sát thương, nội tại, máu và màu môi trường.
- cast.js quản lý khớp và tư thế. tailor.js tạo hình học và vật liệu. masks.js và portraits.js tạo khuôn mặt, mũ, biểu cảm và tóc. relics.js dựng tay, găng, búa, khiên và vòng phép.
- actors.js và legends.js quản lý đối thủ, thứ tự boss và đòn tấn công. masonry.js tạo bề mặt đá, đồng và vết mòn.
- Chạy `node tests/exploratory/movement.cjs` để thử va chạm, phím nhảy và cảm ứng. Chạy `node tools/studio.cjs` để xuất từng ảnh tướng. Chạy `node tests/audio/score.cjs` để kiểm tra 100 âm hiệu và lưu tệp skills.pcm, PCM 16-bit little-endian, 32 kHz, stereo.
- realms.js dựng mười môi trường, vật phẩm, quái và hiệu ứng chiêu. sound.mjs tổng hợp âm thanh bằng Web Audio.
- Chạy `node tests/exploratory/joints.cjs` để kiểm tra tay và hướng lòng bàn tay. Chạy `node tests/performance/smooth.cjs` để đo thay đổi góc cổ tay trong 220 chuỗi chuyển động.
- Các bài thử trình duyệt dùng Chromium. Chạy `npx playwright install chromium` hoặc đặt biến môi trường CHROME thành đường dẫn đến Chrome hoặc Chromium. Chạy `node tests/exploratory/gallery.cjs` để kiểm tra 21 màn ra mắt, 21 chân dung, 84 thẻ kỹ năng và thao tác xem lại. Chạy `node tools/showcase.cjs` để xuất video 27 giây nếu máy đã cài FFmpeg. Chạy `node tests/browser/verify.cjs` để thử quy tắc, 441 cặp đấu, xác suất chọn mục tiêu, chạy vô hạn và chụp cảnh. `node tests/exploratory/ui.cjs` thử thao tác trên bản HTML ở hai kích thước màn hình. `node tests/audio/audio-check.cjs` kết xuất một đoạn kiểm tra âm thanh. Chạy node tests/exploratory/features.cjs để kiểm tra 80 hiệu ứng, lịch sử, chức năng đổi ngôn ngữ và chụp hình. Chạy các bài thử lần lượt.
- Mô phỏng dùng đường đi an toàn và tung chiêu khi hồi xong. Kết quả không đại diện cho mọi cách chơi hoặc tốc độ khung hình trên từng điện thoại.

Mô hình cách điệu dựa trên hình tham chiếu được cung cấp. Tên nhân vật và hình tham chiếu thuộc chủ sở hữu tương ứng. Giấy phép thư viện và phông chữ nằm cuối tệp HTML.
