// Sửa toàn bộ chữ giao diện và thông số tại đây. Vị trí x/y tính theo % khung.
window.CONFIG = {
 title: 'Bước Tiến Liều Lĩnh', system: 'LYMBO / HỒ SƠ KHẢO SÁT', finish: 'Hoàn tất', back: 'Quay lại', close: 'Chạm bên ngoài để đóng', start: 'Bắt đầu', progress: 'Tiến độ khám phá', completed: 'Đã hoàn tất khảo sát', requireAll: false,
 mapBackground: 'assets/backgrounds/nen-giao-dien-doc.webp',
 // true: giữ nguyên ảnh gốc. false: phủ nhãn tiếng Việt lên chữ địa điểm.
 originalLabels: false,
 // Tọa độ x, y, rộng, cao (%) theo ảnh gốc, không theo màn hình.
 hotspots: [[6.3,24.4,42.5,11.5],[58.4,27.7,38.1,10.8],[6.1,39.5,42.5,11.4],[58.6,42.1,38,10.9],[6.3,55.7,42.3,11.3],[58.6,57.1,38.2,11.1]],
 finishPosition: [70,89,25,3],
 popupBackground: 'assets/backgrounds/cua-so-pop-up.webp',
 subtitle: '',
 mapTitlePosition: [8,9,50,0],
 subtitlePosition: [8,17.4,84,2.5],
 progressPosition: [8,78,84,4],
 labelPositions: [[10,33.1,30,2],[61.5,35.9,26,2],[10,48.1,30,2],[61.5,50.3,26,2],[10,63.9,30,2],[61.5,65,26,2]],
 opening: {video:'assets/videos/opening.mp4', text:'Để điều tra tình hình của Sylus tại Lymbo, tôi thâm nhập vào pháo đài thép biệt lập dưới thân phận “Quản trị viên Z.”\n\nVới hệ thống hành lang chằng chịt như mê cung cùng những quy định nghiêm ngặt tại đây, tôi cần nhanh chóng làm quen với cơ sở này trước khi có thể tiến sâu hơn vào bên trong...', x:50,y:80,width:35,size:18,color:'#ffffff',align:'center',lineHeight:1.65,speed:37,hold:1000,shade:0.12,muted:true},
 ending: {video:'assets/videos/ending.mp4', text:'Tôi đã nắm khá rõ bố cục các khu vực của Lymbo, và việc âm thầm hợp tác với Sylus cũng đang diễn ra suôn sẻ.\n\nThế nhưng, mục đích thực sự của anh vẫn còn là một ẩn số, và dường như pháo đài thép này còn chôn giấu những bí mật sâu xa hơn...', x:50,y:80,width:35,size:18,color:'#ffffff',align:'center',lineHeight:1.65,speed:37,shade:0.12,muted:true},
 characters: {sylus:{name:'Sylus',avatar:'assets/avatars/sylus.webp',side:'left'},mc:{name:'MC',avatar:'assets/avatars/mc.webp',side:'right'}},
 locations: ['Hành lang vòng','Sảnh Một','Nhà ăn quản trị viên','Sảnh Hai','Trường năng lượng ngầm','Tầng điều khiển trung tâm'].map((name,i)=>({name,image:`assets/locations/${i+1}.webp`}))
};
window.STORIES = {};
