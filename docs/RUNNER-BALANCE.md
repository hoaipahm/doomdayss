# Crownfall Runner 03 · Cân bằng giao tranh

## Phép đo

Mỗi ô bắt đầu ở làn giữa, thiếu 50 HP, không có quái phụ hay vật cản, không có phước lành. Boss Captain America đứng giữa, cách 13 đơn vị, 10.000 HP và kháng vật lý 12%. Chỉ bấm một lần rồi mô phỏng 6,1 giây ở 60 Hz. Đo thay đổi HP boss và người chơi ngay trong hàm cập nhật của trò chơi. Bài đo không cộng lại sát thương từ bảng mô tả. Chênh lệch làm tròn được tính theo từng lần va chạm.

- **Gốc** và **CD** là lực cơ bản và hồi chiêu trong dữ liệu. Cột **Đầu** là sát thương ngay khi bấm. **Tổng** bao gồm các nhịp đến 6,1 giây. **Đầy** dùng cùng kịch bản với thanh tài nguyên đầy. Phép thử giữ nguyên các cơ chế cần dấu, thời điểm phản công hoặc kích hoạt lần hai.
- **DPS** bằng Tổng chia CD gốc. Chỉ số này giúp so sánh áp lực lý thuyết của một phím. Không dùng để cộng thành DPS toàn combo. Biến hình, tiêu tài nguyên, nhánh giữ và hủy sớm thay đổi chu kỳ thực. **ΔHP** gồm cả tái tạo thụ động và hao máu. **Khiên** là lượng được cấp ngay. **Bay**, **Né** và **Ngắt** tính theo giây.
- Ở cột Tổng, Doom được cấp đủ năm Rune, Thanos đủ ba cặp đá để thử R, Void bắt đầu với sáu điểm. R Doom chỉ gọi máy. F Loki đổi sang làn trống nên có thể hụt. R Dark Strange được dùng ngay đầu dạng tối. Bài này không có đòn đánh vào người chơi để kích phản công.
- Trong 441 trận đấu tập tự động, bộ thử đặt boss trên trục khi phát chiêu để tách khả năng gây sát thương khỏi việc ngắm. Các trận đều kết thúc thắng. Sentry và Wolverine hạ boss nhanh hơn đáng kể, còn Hulk, Magneto và Loki phụ thuộc nhiều vào định vị, tích lực hoặc đối thủ đánh lại. Cần thử với người chơi trước khi điều chỉnh con số.

## Các mốc cần bảo toàn

|Cơ chế|Kết quả và cách đọc|
|---|---|
|Watoomb|0–3 ấn cho 235 / 290 / 345 / 400 trước kháng. Đủ ấn, hụt đòn cuối còn 275. Khóa tâm từ lúc nhả R.|
|Darkhold|Q giữ qua khe thêm một đòn 207 sau 0,23 giây. Nổ khe 72. R tối đa 610. Nếu hết thời gian hoặc dưới 15% HP, không phát đòn R.|
|Doom|39 + 14 + 14 cho 67 trước lực dự trữ. E có máy tạo 40 khiên. Tích tối đa 38 để Q hoặc tự hủy sử dụng một lần. R lần hai đạt tối đa 124 trước các hệ số khác. Máy hết giờ tự tắt.|
|Sentry và Void|Sentry giảm 35% trước khiên, tương đương khoảng 1,54 lần HP khi bỏ qua kháng và làm tròn. Void mất mức giảm này. R chủ động hồi 14 + 5 × số điểm còn lại. Cạn điểm chỉ hoàn dạng.|
|Thủ và hồi|Khiên mới thay khiên cũ. Đỡ đúng cửa sổ 0,38 giây có thưởng. Né không đồng nghĩa bay. Trượt qua cổng, bay không tránh được sét. Nhịp phản công, cứu mạng Ultron và phục hồi Wolverine có bài riêng.|
|Nhịp tích|Iron Man cần F và hai Q. Thor ném, gọi búa và phản thành công mới đủ ba. Venom cần Q trúng, F theo dấu rồi Q trúng. F Magneto hút Rune, sát thương trực tiếp bằng 0.|

## Quyết định khi ghép hệ thống

Giữ sát thương gốc, hệ và hồi cơ bản của 92 ô, đối chiếu tự động với bảng trích PDF. Giữ hệ kháng cũ cho boss và giảm 9% khi quái kháng cùng hệ. Không cân lại hàng loạt theo thời gian đấu tập. Các ngoại lệ như xuyên kháng, biến dạng và xóa mục tiêu dùng nhánh riêng. Kỹ năng giữ, nhịp phụ, phát lại và ngắt boss ghi trong [ma trận](../CROWNFALL_IMPLEMENTATION_STATUS.md).

Khoảng tầm chung là 59 đơn vị, so với đường hiển thị 60. Bề ngang va chạm boss dùng bán kính 1,36 đơn vị cho mỗi trục, mỗi đợt chỉ tính một lần. Độ sâu không ghi cụ thể dùng cấu hình sẵn có hoặc một hàng. Boss được xét riêng trong tầm. Ngắt boss loại các đòn còn chuẩn bị, giữ 29% quãng cuối của đòn đã phóng trừ trường hợp kỹ năng hủy trực tiếp. Hố dùng vùng đánh lõm sẵn có của Hulk và viên đá tương ứng của Thanos.

## Đo từng phím

### 01. Captain America · 150 HP · 104 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|33|2.7|0|29|43|10.7|0|0|0|0|0|
|E|0|5|0|0|0|0.0|0|42|0|0|0|
|F|23|5.2|0|20|20|3.8|0|0|0|1.2|0|
|R|78|10|69|69|99|6.9|14|0|0|0|0|

### 02. Black Panther · 112 HP · 126 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|28|2.1|0|25|25|11.9|0|0|0|0|0|
|E|0|5.2|0|0|0|0.0|0|0|0|0|0|
|F|24|4.6|0|21|21|4.6|0|0|0|1.1|0|
|R|65|9|65|65|99|7.2|0|0|0|0|0|

### 03. Iron Man · 126 HP · 132 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|29|2.4|29|29|29|12.1|0|0|0|0|0|
|E|0|6|0|0|0|0.0|14|0|0|0|0|
|F|0|5|0|0|0|0.0|0|0|3.2|0|0|
|R|108|9|108|108|153|12.0|0|0|0|0|0|

### 04. Hulk · 182 HP · 84 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|43|3.2|0|38|38|11.9|0|0|0|0|0|
|E|0|8|0|0|0|0.0|18|0|0|0|0|
|F|21|5.6|0|18|18|3.2|0|0|1.6|0|0|
|R|83|12|73|121|204|10.1|0|0|0|0|0|

### 05. Thor · 146 HP · 96 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|36|3|0|32|32|10.7|0|0|0|0|0|
|E|0|5.7|0|0|0|0.0|0|0|0|0|0|
|F|17|5.5|17|17|17|3.1|0|0|3.2|0|0|
|R|78|10|78|228|405|22.8|0|0|0|0|0|

### 06. Doctor Strange · 108 HP · 108 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|38|2.5|38|38|38|15.2|0|0|0|0|0|
|E|32|5.5|32|32|32|5.8|0|0|0|0|1.7999999999999998|
|F|35|6|0|0|0|0.0|0|0|3.2|1.6|0|
|R|90|11|90|235|400|21.4|0|0|0|0|2|

### 07. Dark Strange · 108 HP · 72 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|85|2|115|167|167|83.5|-9|0|0|0|0|
|E|0|8|0|176|176|22.0|39|0|0|0|0|
|F|115|9|155|227|227|25.2|-9|0|0|0|0|
|R|440|22|610|610|610|27.7|0|0|0|0|3|

### 08. Thanos · 156 HP · 68 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|37|3|49|49|49|16.3|0|0|0|0|0|
|E|0|6|0|0|0|0.0|0|0|0|0|1|
|F|17|5.8|0|0|0|0.0|0|0|0|1.3|0|
|R|94|12|116|116|116|9.7|0|0|0|0|1|

### 09. Solar Regent · 120 HP · 118 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|29|2.5|0|29|29|11.6|0|0|0|0|0|
|E|0|7|0|0|0|0.0|22|0|0|0|0|
|F|15|5|15|15|15|3.0|0|0|2|0|0|
|R|87|10|87|159|177|15.9|0|0|0|0|0|

### 10. Storm Oracle · 110 HP · 112 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|30|2.3|30|30|30|13.0|0|0|0|0|0|
|E|0|5.5|0|0|0|0.0|0|0|0|1.15|0|
|F|12|5|12|12|42|2.4|0|0|3.2|1.4|0|
|R|89|10.5|89|134|218|12.8|0|0|0|0|0|

### 11. Iron Colossus · 170 HP · 90 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|42|3.3|0|37|37|11.2|0|0|0|0|0|
|E|0|6|0|0|0|0.0|0|0|0|0|0|
|F|18|5.2|0|26|26|5.0|0|0|0|1.2|0|
|R|84|11|74|95|169|8.6|0|0|0|0|0|

### 12. Doctor Doom · 132 HP · 80 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|39|3|39|39|39|13.0|0|0|0|0|0|
|E|0|4|0|0|0|0.0|0|24|0|0|0|
|F|0|4|0|0|0|0.0|0|0|1.8|0|0|
|R|0|6|0|0|0|0.0|0|0|0|0|0|

### 13. Ghost Rider · 148 HP · 144 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|35|2.6|0|35|35|13.5|0|0|0|0|0|
|E|14|6.3|14|14|14|2.2|0|0|0|0|0|
|F|24|5.9|24|24|24|4.1|0|0|0|1.8|0|
|R|83|12|83|155|257|12.9|0|0|0|0|0|

### 14. Moon Knight · 135 HP · 94 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|29|2.1|0|26|26|12.4|0|0|0|0|0|
|E|0|7.4|0|0|0|0.0|28|0|0|0|0|
|F|17|5.4|15|15|15|2.8|0|0|2.2|0|0|
|R|89|10.8|89|89|188|8.2|0|0|0|0|0|

### 15. Knull · 152 HP · 66 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|41|3|41|77|77|25.7|0|0|0|0|0|
|E|30|6|30|30|58|5.0|0|0|0|0|1.7999999999999998|
|F|23|6.1|23|23|23|3.8|0|0|2|0|0|
|R|101|13|101|101|164|7.8|0|0|0|0|0|

### 16. Venom · 168 HP · 102 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|35|2.5|0|31|31|12.4|0|0|0|0|0|
|E|0|7.5|0|0|0|0.0|18|0|0|0|0|
|F|26|4.9|0|23|23|4.7|0|0|0|1.4|0|
|R|85|11.8|75|75|114|6.4|0|0|0|0|0|

### 17. Spider-Man · 118 HP · 158 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|26|2|0|23|23|11.5|0|0|0|0|0|
|E|0|5.8|0|0|0|0.0|0|0|0|1.5|0|
|F|18|4.8|16|16|16|3.3|0|0|2.1|0|0|
|R|80|10.5|70|109|185|10.4|0|0|0|0|2|

### 18. Magneto · 136 HP · 86 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|34|2.6|0|34|34|13.1|0|0|0|0|0|
|E|26|6|26|26|26|4.3|0|0|0|0|1.6|
|F|0|5.8|0|0|0|0.0|0|0|3.2|0|0|
|R|89|11.5|89|143|242|12.4|0|0|0|0|0|

### 19. Wolverine · 158 HP · 109 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|32|2.2|0|28|28|12.7|6|0|0|0|0|
|E|0|8|0|0|0|0.0|32|0|0|0|0|
|F|25|4.8|0|22|22|4.6|6|0|0|1.3|0|
|R|76|12|67|67|67|5.6|6|0|0|0|0|

### 20. Loki · 119 HP · 98 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|32|2.4|0|32|50|13.3|0|0|0|0|0|
|E|0|7.5|0|0|0|0.0|0|0|0|0|0|
|F|18|5.6|0|0|0|0.0|0|0|0|1.15|0|
|R|85|12|85|85|125|7.1|0|0|0|0|0|

### 21. Ultron · 156 HP · 128 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|34|2.35|0|34|34|14.5|0|0|0|0|0|
|E|0|7.4|0|0|0|0.0|16|0|0|0|0|
|F|19|6.1|19|19|19|3.1|0|0|3.2|0|0|
|R|86|11.8|86|206|365|17.5|0|0|0|0|0|

### 22. Sentry · 165 HP · 76 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|42|2.3|42|42|42|18.3|0|0|0|0|0|
|E|0|5.5|0|0|0|0.0|18|0|0|0|0|
|F|28|4.8|28|28|28|5.8|0|0|2.3|0|0|
|R|92|1.5|92|92|92|61.3|0|0|0|0|0|

### 23. The Void · 165 HP · 76 BPM

|Phím|Gốc|CD|Đầu|Tổng|Đầy|DPS|ΔHP|Khiên|Bay|Né|Ngắt|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Q|52|2.1|52|52|52|24.8|0|0|0|0|0|
|E|38|5|38|38|38|7.6|0|0|0|0|1.2000000000000002|
|F|32|4.5|32|32|32|7.1|0|0|2|2|0|
|R|88|12|88|88|88|7.3|44|0|0|0|0|
