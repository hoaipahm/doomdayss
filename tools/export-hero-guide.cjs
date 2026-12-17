const fs=require('node:fs'),path=require('node:path'),{buildSync}=require('esbuild')
const code=buildSync({stdin:{contents:'export {kits,traits,resist,classes} from "./arsenal.js";export {skillText,talent} from "./locale.js"',resolveDir:path.join(process.cwd(),'src')},bundle:true,write:false,platform:'node',external:['three']}).outputFiles[0].text
const loaded={exports:{}}
new Function('require','module','exports',code)(require,loaded,loaded.exports)
const {kits,resist,classes,skillText,talent}=loaded.exports
const notes={
 0:[
  'Xuyên 2 hàng, gây 33 sát thương; có lệnh phản công cộng 16. Mở cửa sổ bắt khiên trong 2,2 giây.',
  'Tạo 42 điểm khiên trong 3 giây. Đỡ trong khoảng 0,38 giây đầu tích một lệnh phản công.',
  'Lướt né 1,2 giây. Nếu dùng trong 2,2 giây sau Q: cộng 24 sát thương, phá hố và đánh dấu địch trong 5 giây.',
  'Hồi 14 HP và làm mới F. Tiêu lệnh phản công để cộng 35 sát thương, hoặc cộng 58 nếu mục tiêu đã bị đánh dấu; đồng thời tăng 2 hàng và ngắt boss 0,9 giây.'
 ],
 1:[
  'Gây 28 sát thương, đánh dấu 5 giây và chuẩn bị một lần vồ nhanh. Dấu giúp Q/F bỏ qua kháng của boss.',
  'Trong 1,4 giây, hấp thụ trọn một đòn; tích sát thương đã hấp thụ thành động năng, tối đa 34. Cửa sổ kết thúc sau một lần hấp thụ. Không tạo điểm khiên.',
  'Lướt né 1,1 giây. Mục tiêu có dấu chịu thêm 18 sát thương; nếu Q đã chuẩn bị cú vồ, lần dùng này chỉ hồi 0,48 giây.',
  'Gây 65 cộng toàn bộ động năng; mục tiêu đã có dấu cộng thêm 18. Mỗi 12 động năng mở thêm một hàng, làm tròn lên. Có động năng sẽ làm chậm 1,15 giây. Tiêu kho động năng, đánh dấu địch và làm mới Q/F.'
 ],
 2:[
  'Gây 29 sát thương và nạp một vạch điện, tối đa 3. Giữ 0,35 giây hoặc bắn khi đang bay: thêm 10 sát thương, thêm một hàng và đánh dấu 5 giây.',
  'Tiêu một vạch điện để hồi 28 HP; hết điện hồi 14 HP. Luôn đánh dấu mục tiêu cho R. Không tạo khiên.',
  'Bay 3,2 giây và nạp một vạch điện. Khi bay, Q tự có hiệu ứng khóa mục tiêu.',
  'Gây 108 + 15 mỗi vạch điện; mục tiêu đã có dấu cộng 12. Tiêu hết điện. Đủ 3 vạch sẽ phá hố và đánh thêm 2 hàng, tổng 5 hàng.'
 ],
 3:[
  'Vỗ tay gây 43 sát thương qua 2 hàng, phá hố và xóa đòn boss thông thường bị chạm. Phá vật cản giúp tích Nộ.',
  'Nhấn để hồi 18 HP. Giữ 0,35 giây khi có Nộ: tiêu một nấc để hồi 47 HP.',
  'Bật lên 1,6 giây, gây 21 sát thương và phá hố. Phá vật cản giúp tích Nộ.',
  'Gây 83 + 20 mỗi Nộ và thêm một hàng mỗi Nộ. Đủ 3 Nộ ngắt boss 1,25 giây. Tiêu hết Nộ; sau đó có 3 dư chấn cách nhau 0,55 giây, mỗi đợt gây 18 + 4 × số Nộ lúc tung chiêu.'
 ],
 4:[
  'Ném búa gây 36 sát thương và tích một điện. Bấm lại trong 2,4 giây để gọi về dù Q đang hồi: thêm 18 sát thương, thêm một hàng và tích thêm một điện.',
  'Mở cửa sổ 1,1 giây để chặn một đòn và phản 160% sát thương đã tính kháng của đòn đó; tích một điện. Không tạo khiên. Nếu búa đang ở xa, gọi búa về để gây thêm 18 sát thương và tích điện.',
  'Bay 3,2 giây, gây 17 sát thương. Nếu búa đang ở xa: gọi về, thêm 18 sát thương, thêm một hàng và tích một điện.',
  'Đòn mở đầu gây 78 + 19 mỗi điện; thêm một hàng mỗi điện. Có điện sẽ ngắt boss 0,9 giây. Tiêu hết điện, gọi bão 5 giây với 10 đợt sét cách nhau 0,5 giây; mỗi đợt gây 15 + 4 × số điện ban đầu.'
 ],
 5:[
  'Gây 38 sát thương qua 2 hàng và tích một ấn. Giữ 0,65 giây: thay sát thương gốc bằng 76, phá giáp/hố và đánh dấu 3 giây. Q tích ấn cả khi không có boss.',
  'Gây 32 sát thương qua 2 hàng, tích một ấn, ngắt boss và làm chậm 1,8 giây. Đây là dải trói phép, không phải khiên.',
  'Gây 35 sát thương, né 1,6 giây, bay 3,2 giây và tích một ấn. Dịch chuyển sang làn được chọn là an toàn. Bấm F lần nữa trong 2 giây để trở về. Trong cửa sổ cổng, đòn boss chạm vào có thể bị trả lại.',
  'Nhấn: gọi Images of Ikonn, gây 72 + 15 mỗi ấn, tiêu hết ấn, phá hố, ngắt boss 4 giây và giảm tốc đường chạy còn 20% trong khoảng này. Có 8 đợt hợp kích cách nhau 0,5 giây, mỗi đợt gây 18 + 3 × số ấn ban đầu. Giữ R 0,45 giây khi đủ 3 ấn và ít nhất 15% HP: mở nghi thức 0,65 giây để vào Darkhold; không dùng đòn Ikonn.'
 ],
 6:[
  'Thắp cặp đá Q, đánh dấu 5 giây, gây 37 + 12 sát thương và thêm một hàng.',
  'Thắp cặp đá E, biến đổi cổng, tường và quái giả dạng trong 3 hàng phía trước; ngắt boss một giây. Không tạo khiên và không gây sát thương trực tiếp lên boss.',
  'Thắp cặp đá F, dịch sang làn an toàn, gây 17 sát thương, né 1,3 giây và làm chậm 2 giây.',
  'Chỉ mở khi đã dùng đủ Q/E/F để thắp 6 đá. Gây 94 + 22 sát thương; mục tiêu đã có dấu dùng mức cộng 48 thay cho 22. Xét tối đa 6 hàng và xóa một nửa số mục tiêu thường trong vùng, ngắt boss một giây, rồi xóa trạng thái 6 đá.'
 ],
 7:[
  'Gây 29 sát thương và đánh dấu 5 giây; dấu giúp R cộng 17 sát thương.',
  'Hồi 22 HP. Nếu lượng hồi vượt HP tối đa, thêm một lông vũ, tối đa 3. Không tạo khiên từ phần máu dư.',
  'Bay 2 giây, gây 15 sát thương và bắt đầu lại bộ lông vũ ở mức một. Đổi sang các làn khác nhau khi đang bay để tích đủ 3 lông.',
  'Gây 87 + 14 mỗi lông; có dấu Q cộng thêm 17. Thêm một hàng mỗi lông và tiêu hết lông. Có 6 đợt thiêu đốt cách nhau 0,5 giây; mỗi đợt gây 12 + 4 × số lông lúc tung chiêu.'
 ],
 8:[
  'Gây 30 sát thương và tích một Điềm; đánh đúng làn được báo trước sẽ tích 2, tối đa 3.',
  'Né xuyên đòn 1,15 giây, tích một Điềm và cho biết đường an toàn trong 4 giây. Không tạo khiên.',
  'Gây 12 sát thương, xuyên đòn 1,4 giây và bay 3,2 giây. Có Điềm sẽ thêm 30 sát thương và một hàng; chiêu này không tiêu Điềm.',
  'Gây 89 + 16 mỗi Điềm, tiêu hết Điềm; đủ 3 Điềm ngắt boss một giây. Gọi thêm 3 đợt sao cách nhau 0,6 giây, mỗi đợt gây 15 + 4 × số Điềm ban đầu.'
 ],
 9:[
  'Gây 42 sát thương. Nếu mục tiêu đang có dấu từ F: cộng 20 và thêm một hàng.',
  'Trong 3 giây, cơ thể thép giảm 65% sát thương nhận vào. Không tạo điểm khiên.',
  'Lướt né 1,2 giây, phá hố, đánh dấu 5 giây và đánh thêm một hàng. Gây 18 + 12 sát thương; nếu E đang hoạt động dùng mức cộng 24. Mỗi vật bị phá tạo một Vết nứt, tối đa 3.',
  'Gây 84 + 20 mỗi Vết nứt; có vết ngắt boss 1,15 giây. Giảm thời gian hồi Q/F mỗi chiêu một giây cho mỗi vết. Tiêu hết vết, tạo một dư chấn sau 0,65 giây gây 24 + 8 × số vết ban đầu.'
 ],
 10:[
  'Gây 39 sát thương phép. Khi có 2 Doombot, mức gốc thành 67 trước bổ trợ nhờ hai phát bắn phụ; Q được thêm một hàng, bỏ qua kháng của boss và tiêu lượng lực dự trữ, tối đa cộng 38. Máy bị nhắm thay cũng có thể nạp lực dự trữ.',
  'Tạo 24 điểm khiên trong 2,4 giây. Trong quân đoàn, tổng khiên là 40. Khiên chặn đòn khi có máy giúp tích lực cho Q hoặc tự hủy, tối đa 38.',
  'Bay 1,8 giây. Khi có máy: dịch sang làn an toàn và thu Rune ở mọi làn khi bay.',
  'Cần 5 Rune để gọi 2 Doombot trong 10 giây, tiêu Rune và làm mới Q/E/F. Khi có máy, Q/E/F hồi 1 giây. Nhấn R lần nữa để tự hủy, gây 86 cộng lực dự trữ qua 3 hàng. Hết 10 giây máy biến mất; mã hiện tại không tự kích hoạt đòn nổ 86 khi hết giờ. Có thể tích lại 5 Rune để gọi đợt sau.'
 ],
 11:[
  'Quất xích qua 2 hàng, gây 35 sát thương, làm chậm một giây và đánh dấu 5 giây. Có mục tiêu sẽ tích một dấu tội.',
  'Gây 14 sát thương lúc kích hoạt. Trong 3 giây, mỗi lần thực sự nhận đòn sẽ phản 16 sát thương và tích một dấu tội. Không tạo khiên.',
  'Gây 24 sát thương qua 2 hàng, tích một dấu tội và cưỡi Hell Cycle trong 1,8 giây. Tốc độ ×4,5, miễn các đòn và vật cản trong lúc cưỡi; vẫn đổi làn và nhảy được.',
  'Gây 83 + 16 mỗi dấu, tiêu hết dấu. Đủ 3 dấu ngắt boss 0,8 giây; khi đấu Iron Man/Ultron, thay bằng khả năng phá hố và thêm một hàng. Có 6 đợt thiêu đốt cách nhau 0,5 giây; mỗi đợt gây 12 + 3 × số dấu ban đầu.'
 ],
 12:[
  'Phi tiêu qua 2 hàng, gây 29 sát thương và đánh dấu mục tiêu.',
  'Hồi 28 HP, ghi nhận pha E trong chu kỳ trăng. Không tạo khiên.',
  'Bay lượn 2,2 giây, gây 17 sát thương. Mục tiêu đã bị đánh dấu chịu thêm 18 và thêm một hàng.',
  'Gây 89 sát thương. Nếu đã dùng đủ 3 phím Q/E/F khác nhau: cộng 42, hồi 24 HP, làm mới Q, ngắt boss 0,7 giây và gọi thêm 3 đợt lưỡi liềm cách nhau 0,4 giây, mỗi đợt 22 sát thương. Sau R, chu kỳ trăng được đặt lại.'
 ],
 13:[
  'All-Black chém 3 hàng, gây 41 sát thương và gieo một ổ tại làn hiện tại. Mục tiêu đã chạm chịu thêm 3 nhịp chảy máu cách nhau 0,45 giây, mỗi nhịp 12. Chảy máu không chuyển sang địch mới.',
  'Gây 30 sát thương qua 2 hàng, làm chậm 1,8 giây và ngắt boss 1,8 giây. Nếu có ổ: tiêu một ổ, cộng 28 sát thương và tăng ngắt boss lên 2,4 giây. Không tạo khiên.',
  'Gây 23 sát thương, bay 2 giây và gieo ổ ở làn cất cánh.',
  'Gây 101 + 21 mỗi ổ, thêm một hàng mỗi ổ, phá hố và tiêu hết ổ. Đủ 3 ổ ngắt boss 1,1 giây.'
 ],
 14:[
  'Gây 35 sát thương qua 2 hàng. Có mục tiêu sẽ đánh dấu 5 giây và tích một Đói, tối đa 3.',
  'Có Đói: tiêu một để hồi 38 HP. Hết Đói: hồi 18 HP. Không tạo khiên.',
  'Lướt né 1,4 giây và gây 26 sát thương. Vồ vào mục tiêu đã có dấu: cộng 18, thêm một hàng và tích một Đói.',
  'Gây 85 + 15 mỗi Đói, thêm một hàng và hồi 7 HP mỗi Đói. Tiêu hết Đói, phá hố và làm mới F.'
 ],
 15:[
  'Giăng tơ qua 2 hàng, gây 26 sát thương, làm chậm 0,8 giây và đánh dấu điểm đu trong 5 giây.',
  'Né 1,5 giây, làm chậm 2 giây và cho biết làn an toàn trong 3 giây. Không tạo khiên.',
  'Đu tơ 2,1 giây, gây 18 sát thương. Có dấu Q thì thêm 15. Đổi làn khi đu tích Đà.',
  'Gây 80 + 16 mỗi Đà, thêm một hàng mỗi Đà và tiêu hết Đà. Trói/ngắt boss 2 giây; có 3 cú đánh theo sau cách nhau 0,35 giây, mỗi cú gây 15 + 4 × số Đà ban đầu. Nếu dùng khi đang đu, làm mới Q.'
 ],
 16:[
  'Phóng thép qua 2 hàng, gây 34 sát thương. Có mục tiêu sẽ tích một mảnh kim loại, tối đa 3.',
  'Gây 26 sát thương qua 2 hàng, tích một mảnh, làm chậm và ngắt boss 1,6 giây. Không tạo khiên.',
  'Bay 3,2 giây và hút Rune mọi làn. Lưu ý đối chiếu mã: game mô tả cộng 6 sát thương mỗi mảnh, nhưng F có sát thương gốc bằng 0 và không đi vào nhánh gây sát thương trực tiếp. Vì vậy bản hiện tại không nên tính phần cộng này vào combo sát thương.',
  'Gây 89 + 15 mỗi mảnh, tiêu hết mảnh và làm chậm 2 giây. Gặp Iron Man/Ultron ngắt boss 1,3 giây. Thả 3 đợt thiên thạch cách nhau 0,65 giây, mỗi đợt gây 18 + 6 × số mảnh ban đầu.'
 ],
 17:[
  'Gây 32 sát thương và đánh dấu 5 giây. Địch đã có dấu chịu thêm 13 và 3 nhịp chảy máu cách nhau 0,45 giây: mỗi nhịp 9, hoặc 15 trong Cuồng nộ. Trong Cuồng nộ đánh thêm một hàng; nối Q cách 1,1 giây, dung sai 0,29 giây, cộng thêm 21.',
  'Hồi 7 HP mỗi giây trong 4 giây. Nhận sát thương thực sẽ ngắt hồi nhanh.',
  'Lướt né 1,3 giây, gây 25 sát thương. Vồ trúng dấu sẽ cộng 22 và làm mới Q.',
  'Gây 76 sát thương, hoặc thêm 24 khi địch đã có dấu. Vào Cuồng nộ 5 giây, làm mới Q và giảm hồi Q xuống 1,1 giây. Chảy máu được cường hóa trong khoảng này.'
 ],
 18:[
  'Ném dao qua 2 hàng, gây 32 + 9 mỗi ảnh đang có. Không tiêu ảnh.',
  'Tạo 2 ảnh trong 5 giây. Mỗi ảnh đỡ một đòn, rồi biến mất. Lưu lực đòn gần nhất: 40 nếu là đòn boss, 24 với đòn thường; không cộng dồn vô hạn.',
  'Gây 18 sát thương, né 1,15 giây và đổi chỗ với điểm neo/ảnh hoặc sang làn an toàn. Thêm một ảnh, tối đa 2, làm mới thời gian ảnh lên 5 giây.',
  'Gây 85 + 20 mỗi ảnh cộng lực đòn đã ghi; tiêu tài nguyên cũ và dừng đường chạy/đồng hồ boss 1,5 giây. Hồi chiêu vẫn chạy. Sau đó để lại một ảnh mới trong 5 giây.'
 ],
 19:[
  'Gây 34 sát thương qua 2 hàng và tạo một drone, tối đa 3. Nếu trước khi bắn đã có ít nhất 2 drone, đánh thêm một hàng.',
  'Có drone: tiêu một để hồi 32 HP. Không có drone: hồi 16 HP. Không tạo khiên.',
  'Gây 19 sát thương, bay 3,2 giây và tạo một drone.',
  'Nhấn: gây 86 + 13 mỗi drone, giữ drone và gọi 10 đợt hành quyết trong 5 giây; mỗi đợt gây 12 + 4 × số drone ban đầu. Giữ 0,35 giây: gây 86 + 28 mỗi drone, tiêu hết drone để dồn lực ngay và không duy trì các đợt bắn. Cả hai cách thêm một hàng mỗi drone và phá hố.'
 ],
 20:[
  'Quang tuyến gây 42 sát thương qua 2 hàng và đánh dấu 5 giây.',
  'Hồi 18 HP và tích một điểm Ổn định, tối đa 3. Không tạo khiên.',
  'Bay 2,3 giây, gây 28 sát thương. Địch có dấu chịu thêm 24 và thêm một hàng.',
  'Gây 92 sát thương Vũ trụ, chuyển sang The Void và làm mới Q/E/F. Quái/vật cản thường trong vùng có thể bị xóa thành bóng và hồi 3 HP mỗi mục tiêu. Thêm 4 điểm điều khiển vào lượng Ổn định đang có, tối đa khởi đầu 7 nếu đã tích đủ 3. Hồi chiêu R lần vào Void là 1,5 giây.'
 ]
}
const darkNotes=[
 'Gây 85 sát thương phép gốc; giữ 0,65 giây đổi thành 170 và phá giáp/hố. Có 2 đợt âm chú cách nhau 0,32 giây, mỗi đợt 19 hoặc 28 khi giữ. Trong Mộng hành, bản sao đánh vọng sau 0,23 giây bằng 90% đòn Q đã được tăng 35% sức mạnh phép.',
 'Gọi 8 oan hồn trong 4 giây. Có 8 đợt hút sinh lực cách nhau 0,5 giây, mỗi đợt 16 sát thương phép gốc; nếu đã dùng F trước, tăng thành 30. Hồi 25% sát thương thực gây được. Trong thời gian này giảm khoảng 50% sát thương nhận vào và có phản kích hút máu. Không tạo điểm khiên.',
 'Gây 115 sát thương phép gốc và tạo bản sao trong 6 giây. Bản sao vọng lại Q và cường hóa E. Bấm lại F trước khi hết hạn để đổi làn với ảnh, phát nổ 72 sát thương và kết thúc ảnh. Nếu không đổi chỗ, ảnh phát nổ khi hết hạn. Đòn nổ 72 đi qua hàm đánh riêng, không nhân thêm hệ số tha hóa 35%.',
 'Gây 440 sát thương Vũ trụ cộng 10 cho mỗi giây tha hóa còn lại, lấy phần nguyên, tối đa cộng 170: trần 610 trước các hệ số khác. Xóa vật cản, ngắt boss 3 giây và trở về Strange thường; Q/E/F được làm mới, R về hồi chiêu 22 giây.'
]
const voidNotes=[
 'Gây 52 sát thương Vũ trụ qua 3 hàng và đánh dấu vết rạn 5 giây. Xóa quái/vật cản thường thành bóng, hồi 3 HP mỗi mục tiêu bị xóa; boss chỉ nhận sát thương, không bị xóa.',
 'Gây 38 sát thương qua 2 hàng, ngắt boss 1,2 giây. Có vết rạn thì cộng 16 sát thương và thêm một hàng. Có thể xóa mục tiêu thường thành bóng; không tạo khiên.',
 'Bay/xuyên vùng nguy hiểm 2 giây, gây 32 sát thương qua 2 hàng, làm chậm 1,8 giây. Có dấu thì thêm 26 sát thương và tiêu dấu. Có thể xóa mục tiêu thường thành bóng.',
 'Gây 88 sát thương Năng lượng qua 3 hàng, trở về Sentry và hồi 14 + 5 mỗi điểm điều khiển còn lại trước khi đổi dạng. Làm mới Q/E/F; R sau khi trở về hồi 12 giây.'
]
const passives={
 0:'Đỡ chuẩn bằng E để giữ một lệnh phản công. Q được cộng lực nhưng không tiêu lệnh; R mới tiêu lệnh. F bắt khiên tạo dấu để R mạnh hơn.',
 1:'Dự trữ tối đa 34 động năng từ E hấp thụ một đòn. Q/F khai thác dấu truy đuổi; chỉ R tiêu kho động năng.',
 2:'Q và F nạp điện, tối đa 3 vạch. E và R dùng chung nguồn điện: chọn sửa giáp hay giữ điện cho Unibeam.',
 3:'Nhận sát thương hoặc phá vật cản bằng Q/F để tích tối đa 3 Nộ. Sau 5 giây không được làm mới, mất một nấc; các nấc tiếp theo giảm cách nhau 2 giây. E giữ có thể tiêu một Nộ; R tiêu hết.',
 4:'Ném/gọi búa về và phản kích tích tối đa 3 điện. R tiêu điện để tăng cả đòn mở đầu lẫn từng nhịp bão.',
 5:'Q/E/F mỗi lần tung tích một ấn, tối đa 3. Dùng R ngắn để hợp kích Ikonn; giữ R khi đủ ấn để mở Darkhold. Tướng không cần đỡ bằng khiên để tích ấn.',
 6:'Q/E/F thắp 3 cặp đá khác nhau. Dùng lặp một phím không thay thế cặp đá còn thiếu. Chỉ khi đủ cả ba cặp mới dùng R được.',
 7:'Máu hồi dư từ E có thể cho một lông vũ. F bắt đầu bộ lông ở một, đổi làn khác nhau trong lúc bay để đạt 3; R tiêu lông.',
 8:'Tích tối đa 3 Điềm. Q đúng làn dự báo tích nhanh hơn; E vừa né vừa thêm Điềm và báo đường an toàn.',
 9:'E giảm sát thương bằng cơ thể thép. F phá mục tiêu tạo tối đa 3 Vết nứt cho R; không còn cơ chế nuôi khiên đứng yên.',
 10:'Nhặt 5 Rune để mở quân đoàn 2 Doombot. Các máy hỗ trợ bắn, bay và hút sự chú ý của đòn đánh; lượng lực chặn được có thể nạp cho Q/tự hủy.',
 11:'Q có mục tiêu, F và các đòn thực sự nhận trong thời gian E tích dấu tội, tối đa 3. R tiêu dấu để phán xét.',
 12:'Mỗi phím Q/E/F khác nhau ghi một pha trăng. Dùng đủ cả ba để có Trăng tròn; dùng lặp một phím không thêm pha mới.',
 13:'Q và F gieo một ổ tại làn hiện tại. Ba làn cho tối đa 3 ổ; E tiêu một ổ, R tiêu toàn bộ. Đổi làn mới tạo được mạng bầy đàn đầy đủ.',
 14:'Q có mục tiêu và F theo dấu tích Đói, tối đa 3. E dùng một Đói để hồi nhiều hơn; R dùng hết để tăng sát thương và hồi máu.',
 15:'Né chuẩn hoặc đổi làn khi đang đu tích Đà, tối đa 3. Né chuẩn làm mới Q. Khi thực sự mất máu, Đà về 0.',
 16:'Q có mục tiêu và E thu kim loại, tối đa 3 mảnh. F tận dụng nhưng không tiêu mảnh; R tiêu hết cho thiên thạch.',
 17:'Sau khoảng 3 giây không mất máu, bắt đầu cơ chế tự hồi 2 HP theo nhịp một giây. E là hồi nhanh có thể bị ngắt; R giúp nối Q theo nhịp 1,1 giây.',
 18:'Có tối đa 2 ảnh thế thân. Ảnh chặn đòn sẽ mất và ghi lại lực đòn gần nhất cho R; ảnh đã mất không còn tăng sát thương Q/R.',
 19:'Q/F tạo tối đa 3 drone. Nếu còn ít nhất một drone và chưa dùng lần cứu mạng trong trận, đòn chí mạng sẽ tiêu toàn bộ drone để trở lại với 32 HP và một giây bảo hộ. Giữ drone cho cứu mạng hoặc tiêu chúng cho E/R.',
 20:'Dạng Sentry giảm 35% sát thương nhận vào. E tích tối đa 3 Ổn định; R chuyển sang The Void với lượng dự trữ này cộng thêm 4.'
}
const combos=['E sát đòn → Q → F trong 2,2 giây → R.','E đón đòn → Q → F → F khi hồi nhanh → R → Q/F.','F → Q trên không → R; dùng E khi cần đổi một vạch điện lấy máu.','Q/F tích Nộ → giữ E nếu cần máu, hoặc giữ 3 Nộ cho R.','Q → Q gọi về → F/E → R khi có 3 điện.','Q → E → F → giữ R khoảng nửa giây để hóa thân; hoặc nhấn R để dùng Ikonn.','Q → E → F → R; cần đủ ba phím cơ bản.','Q đánh dấu → F → đổi sang các làn khác nhau → R.','Q ở làn tiên tri → E để đủ 3 Điềm → R.','E → F phá tuyến → Q vào dấu → R khi có nhiều Vết nứt.','Nhặt 5 Rune → R → Q/E/F; bấm R nữa để tự hủy đúng lúc.','Q → F tích dấu → E nếu chuẩn bị chịu đòn → R.','Q → E → F → R khi Trăng tròn.','Q ở một làn → đổi làn, F → đổi làn, Q → R khi có 3 ổ.','Q → F theo dấu → R → F; dùng E để hồi máu khi có Đói.','Q tạo điểm neo → F → đổi làn khi đu → R trên không → Q.','Q → E → Q khi hồi để có 3 mảnh → R; F giúp hút Rune.','Q đánh dấu → F làm mới Q → R → nối Q theo nhịp 1,1 giây.','E → Q → F → R; giữ ảnh nếu ưu tiên sống sót.','Q → F → Q để có 3 drone; nhấn R để giữ cứu mạng, giữ R để dồn lực.','E tích Ổn định → Q → F vào dấu → R; trong Void dùng Q/E/F có tính toán.']
const fmt=n=>String(n).replace('.',','),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const slug=id=>'hero-'+id
const forms=[]
for(const [id,k] of kits.entries()){
 forms.push({id,key:slug(id),name:k.name,hp:k.hp,resistance:classes[resist[id]],passive:passives[id],combo:combos[id],skills:k.skills.map((s,i)=>({...s,key:'QEFR'[i],vi:skillText(id,i).name,detail:notes[id][i]}))})
 if(id===5)forms.push({id,key:'dark-strange',name:'Dark Strange · Dạng Darkhold',hp:k.hp,resistance:classes[resist[id]],passive:'Tồn tại 18 giây, có thể kéo dài tối đa 25 giây tính từ lúc vào dạng. Mỗi lần hạ mục tiêu có hiệu lực sẽ hồi 2 HP và thêm 0,5 giây trong giới hạn trên. Tăng 35% sát thương loại Phép; mất 1,5% HP tối đa mỗi giây. Tự thoát khi hết hạn hoặc HP dưới 15%. Chuyển dạng làm mới Q/E/F; khi trở về R hồi 22 giây.',combo:'F → giữ Q → E → Q; đổi chỗ bằng F khi cần, dùng R trước khi hết tha hóa.',skills:k.darkSkills.map((s,i)=>({...s,key:'QEFR'[i],vi:skillText(id,i,true).name,detail:darkNotes[i]}))})
 if(id===20)forms.push({id,key:'the-void',name:'The Void · Dạng của Sentry',hp:k.hp,resistance:classes[resist[id]],passive:'Mỗi Q/E/F tiêu một điểm điều khiển. Hết điểm sau khi dùng chiêu sẽ tự trở về Sentry, không nhận hồi máu của R; Q/E/F được làm mới và R hồi 12 giây. The Void không có giảm 35% sát thương của dạng Sentry. R chủ động trở về có thể hồi máu theo điểm còn lại.',combo:'Q tạo vết rạn → E hoặc F khai thác; dùng R khi vẫn còn điểm nếu cần hồi máu.',skills:k.voidSkills.map((s,i)=>({...s,key:'QEFR'[i],vi:skillText(id,i,true).name,detail:voidNotes[i]}))})
}
const intro=[
 'Tài liệu đối chiếu mã local ngày 17/12/2026. Bao gồm 21 tướng, 2 dạng thay thế và 92 vị trí kỹ năng Q/E/F/R. Đây là luật của Crownfall, không phải bảng sức mạnh chính thức trong truyện Marvel.',
 'Hồi chiêu và sát thương gốc trong bảng được lấy từ bộ kỹ năng sau khi áp dụng cập nhật roster. Cột sát thương gốc không phải tổng combo: hãy đọc phần hiệu lực để biết đòn cộng thêm, đợt đánh sau và điều kiện tài nguyên.',
 'Các số trong hiệu lực là trước thánh vật, kháng và hệ số tình huống, trừ khi được nói rõ. Boss kháng đúng loại thường nhận ít hơn 12%; địch thường kháng đúng loại ít hơn 9%. Đánh dấu hoặc cơ chế xuyên kháng có thể bỏ qua giảm kháng của boss. Dark Strange được tăng 35% với sát thương loại Phép; Incursion là loại Vũ trụ nên không tự hưởng hệ số này.',
 '“Hàng” là một đợt vật cản/địch dọc đường chạy; “làn” là một trong ba vị trí trái, giữa, phải. Một chiêu có thể đánh nhiều mục tiêu trong các hàng được chọn, không đồng nghĩa chỉ bắn đúng một làn.',
 '“Ngắt boss” xóa các đòn đã được chuẩn bị và hoãn đợt chuẩn bị tiếp theo. “Làm chậm” tác động nhịp đường chạy. Thời gian bay/né vẫn cần phân biệt: sét của Thor hoặc viên đá tương ứng của Thanos có thể đánh trúng người đang bay; lướt né còn hiệu lực là một lớp bảo hộ khác.',
 'Hồi máu không vượt HP tối đa. Khiên là lượng điểm hấp thụ riêng, có thời hạn. Hiện E của Captain America và Doom tạo điểm khiên; các tướng khác dùng cơ chế phòng thủ khác. Đỡ chuẩn của khiên mặc định nằm trong khoảng 0,38 giây đầu, trước bổ trợ.',
 'Né/đỡ hoàn hảo có thể giảm thời gian hồi các chiêu đang hồi 1,2 giây trước thánh vật, với giới hạn kích hoạt liên tiếp 0,45 giây. Vì vậy thời gian hồi thực tế trong trận có thể ngắn hơn bảng.',
 'Các đợt bão/hợp kích có thể tìm mục tiêu còn sống. Chảy máu từ Knull/Wolverine bám mục tiêu đã trúng và không chuyển sang địch mới. Đợt sát thương theo thời gian thường xét tối đa hai hàng ở mỗi nhịp; chảy máu giữ các hàng đã đánh ban đầu.',
 'Giữ chiêu: Strange Q 0,65 giây; Strange thường R 0,45 giây; Iron Man Q, Hulk E, Ultron R 0,35 giây. Chiêu có giữ thường thực thi khi thả nút; bấm ngắn dùng phiên bản thường. Biến hình Strange còn cần 0,65 giây nghi thức và R sẵn sàng.',
 'Solar Regent, Storm Oracle và Iron Colossus là tên đang được dùng trong game. Tài liệu giữ nguyên các tên này, không tự gán thành tên nhân vật Marvel khác.'
]
let md='# Crownfall · Sổ tay kỹ năng toàn bộ tướng\n\n'+intro.map(s=>'- '+s).join('\n\n')+'\n\n## Mục lục\n\n'+forms.map(f=>'- ['+f.name+'](#'+f.key+')').join('\n')+'\n\n'
for(const f of forms){
 md+='<a id="'+f.key+'"></a>\n\n## '+f.name+'\n\n**HP cơ bản:** '+f.hp+' · **Kháng:** '+f.resistance+'\n\n**Nội tại và tài nguyên:** '+f.passive+'\n\n| Phím | Kỹ năng | Hồi chiêu gốc | Sát thương gốc | Loại |\n|---|---|---:|---:|---|\n'+f.skills.map(s=>'| '+s.key+' | '+s.vi+' / '+s.name+' | '+fmt(s.cd)+' giây | '+(s.power||'—')+' | '+classes[s.type]+' |').join('\n')+'\n\n'+f.skills.map(s=>'### '+s.key+' · '+s.vi+'\n\n'+s.detail).join('\n\n')+'\n\n**Cách phối hợp:** '+f.combo+'\n\n'
}
const footer='Nguồn đối chiếu: src/arsenal.js (bộ chiêu), src/hero-identities.js (cập nhật roster), src/midnight.js (nhóm tướng mở rộng), src/locale.js (tên hiển thị), src/runner.js (sát thương, tài nguyên, phòng thủ, chuyển dạng và thao tác giữ). Tài liệu mô tả hành vi đọc từ mã local; không thay thế kết quả thử cân bằng bằng người chơi. Bộ hồi quy toàn phần của lượt nâng cấp trước chưa được chốt hoàn tất do bước tải HTML ngoại tuyến bị timeout.'
md+='## Phạm vi và nguồn\n\n'+footer+'\n'
const body=forms.map((f,n)=>'<section class="hero" id="'+f.key+'"><div class="eyebrow">CROWNFALL · HỒ SƠ '+String(n+1).padStart(2,'0')+' / '+forms.length+'</div><h1>'+esc(f.name)+'</h1><div class="stats"><span>'+f.hp+' HP</span><span>Kháng '+esc(f.resistance)+'</span></div><div class="passive"><b>Nội tại & tài nguyên</b><p>'+esc(f.passive)+'</p></div><table><thead><tr><th>Phím</th><th>Kỹ năng</th><th>Hồi</th><th>Gốc</th><th>Loại</th></tr></thead><tbody>'+f.skills.map(s=>'<tr><td><strong>'+s.key+'</strong></td><td>'+esc(s.vi)+'<small>'+esc(s.name)+'</small></td><td>'+fmt(s.cd)+' s</td><td>'+(s.power||'—')+'</td><td>'+esc(classes[s.type])+'</td></tr>').join('')+'</tbody></table><div class="skills">'+f.skills.map(s=>'<article><h2><span>'+s.key+'</span> '+esc(s.vi)+'</h2><p>'+esc(s.detail)+'</p></article>').join('')+'</div><div class="combo"><b>Phối hợp gợi ý</b><p>'+esc(f.combo)+'</p></div></section>').join('')
const html='<!doctype html><html lang="vi"><meta charset="utf-8"><title>Crownfall · Sổ tay kỹ năng</title><style>@page{size:A4;margin:14mm 15mm 16mm}*{box-sizing:border-box}body{margin:0;color:#182833;background:#e8edef;font:10pt/1.5 Arial,"Segoe UI",sans-serif}.cover,.reading,.hero,.sources{background:#fff;padding:26px;max-width:850px;margin:22px auto;break-before:page}.cover{min-height:800px;display:flex;flex-direction:column;justify-content:center;border-top:10px solid #d37c22}.cover h1{font-size:40pt;line-height:1.08;max-width:650px;letter-spacing:-1.5px}.cover p{font-size:14pt;max-width:600px}.eyebrow{font-size:8pt;letter-spacing:2px;color:#8b5b24;font-weight:bold}h1{font-size:25pt;line-height:1.15;margin:12px 0 14px}h2{font-size:11pt;margin:0 0 5px;color:#122b37}p{margin:5px 0 10px}.stats{display:flex;gap:12px;margin-bottom:15px}.stats span{background:#eaf0f1;padding:5px 10px;border-radius:4px;font-weight:bold}.passive{border-left:3px solid #d8943b;background:#f6f2e9;padding:9px 12px;margin-bottom:14px}.passive p,.combo p{margin-bottom:0}table{width:100%;border-collapse:collapse;font-size:8.5pt;margin:0 0 15px}th{text-align:left;background:#173442;color:#fff}th,td{padding:7px;border-bottom:1px solid #dce3e6;vertical-align:top}td:first-child{width:35px;color:#96581e}small{display:block;color:#61737d;font-size:8pt}article{break-inside:avoid;margin-bottom:12px}h2 span{display:inline-block;background:#173442;color:#fff;min-width:22px;text-align:center;padding:1px 3px;margin-right:4px;font-size:9pt}.combo{padding:9px 12px;background:#eaf1f0;border-left:3px solid #4a7c70;margin-top:12px}.toc{columns:2;column-gap:25px;padding:0;list-style:none}.toc li{break-inside:avoid;padding:5px 0;border-bottom:1px solid #e2e6e8}.toc a{color:#244854;text-decoration:none}.reading li{margin:0 0 10px}.sources{font-size:9pt}@media print{body{background:white}.cover,.reading,.hero,.sources{margin:0;padding:0;max-width:none;box-shadow:none}.cover{min-height:245mm}.hero{break-after:page}a{color:inherit}}@media(max-width:600px){.cover,.reading,.hero,.sources{margin:8px;padding:16px}.cover h1{font-size:30pt}h1{font-size:23pt}.toc{columns:1}table{font-size:8pt}th,td{padding:5px}}</style><body><section class="cover"><div class="eyebrow">CROWNFALL · NEXUS</div><h1>Sổ tay kỹ năng<br>toàn bộ tướng</h1><p>21 tướng · 2 dạng thay thế · 92 kỹ năng</p><p>Nội tại, hồi chiêu, sát thương, biến hình và cách phối hợp — theo mã game local ngày 17/12/2026.</p><p style="font-size:10pt;color:#697a80">Bao gồm Doctor Doom, Dark Strange và The Void.</p></section><section class="reading"><div class="eyebrow">TRA CỨU NHANH</div><h1>Mục lục</h1><ul class="toc">'+forms.map((f,n)=>'<li><a href="#'+f.key+'">'+String(n+1).padStart(2,'0')+' · '+esc(f.name)+'</a></li>').join('')+'</ul></section><section class="reading"><div class="eyebrow">TRƯỚC KHI ĐỌC</div><h1>Cách đọc thông số</h1><ul>'+intro.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></section>'+body+'<section class="sources"><h1>Phạm vi & nguồn</h1><p>'+esc(footer)+'</p><p>Các tên chiêu gốc được giữ bên cạnh tên tiếng Việt để tiện đối chiếu với game.</p></section></body></html>'
fs.mkdirSync('docs',{recursive:true})
fs.writeFileSync('docs/SO-TAY-KY-NANG.md',md)
fs.writeFileSync('docs/SO-TAY-KY-NANG.html',html)
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/hero-guide-data.json',JSON.stringify(forms,null,2))
if(forms.length!==23||forms.reduce((n,f)=>n+f.skills.length,0)!==92)throw Error('Incomplete roster export')
console.log('Exported 21 heroes, 23 form profiles and 92 skills to Markdown/HTML')
