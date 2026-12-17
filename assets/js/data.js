/**
 * Dữ liệu tĩnh nhúng sẵn giúp web chạy mượt 100% khi mở trực tiếp bằng đường dẫn file (file:///)
 */
window.HVX_DATA = {
    site: {
        name: 'Hương Vị Xưa',
        tagline: 'Tiệm Bánh Truyền Thống Thủ Công Từ 1986',
        phone: '0904 868 986',
        email: 'tiembanh@huongvixua.vn',
        address: '38 Hàng Điếu, Quận Hoàn Kiếm, Hà Nội',
        freeShippingThreshold: 500000,
        defaultShippingFee: 30000
    },
    categories: {
        'banh-tet-co-truyen': 'Bánh Tết Cổ Truyền',
        'banh-trung-thu': 'Bánh Trung Thu',
        'banh-cuoi-hoi': 'Bánh Cưới Hỏi & Lễ Nghi',
        'banh-thuong-tra': 'Bánh Thưởng Trà',
        'hop-qua-bieu': 'Hộp Quà Biếu Di Sản'
    },
    regions: {
        'bac': 'Bắc Bộ',
        'trung': 'Trung Bộ',
        'nam': 'Nam Bộ'
    },
    vouchers: {
        'HUONGXUA10': { code: 'HUONGXUA10', type: 'percent', value: 10, max_discount: 100000, min_order: 200000, label: 'Giảm 10% (tối đa 100.000đ) cho đơn từ 200.000đ' },
        'TRUNGTHU15': { code: 'TRUNGTHU15', type: 'percent', value: 15, max_discount: 200000, min_order: 500000, label: 'Giảm 15% (tối đa 200.000đ) cho đơn từ 500.000đ' },
        'FREESHIP':   { code: 'FREESHIP',   type: 'shipping', value: 30000, max_discount: 30000, min_order: 150000, label: 'Miễn phí vận chuyển cho đơn từ 150.000đ' },
        'QUABIEU50K': { code: 'QUABIEU50K', type: 'fixed', value: 50000, max_discount: 50000, min_order: 350000, label: 'Giảm trực tiếp 50.000đ cho đơn từ 350.000đ' }
    },
    products: [
  {
    "id": "HVX-01",
    "slug": "banh-chung-lang-tranh-khuc",
    "name": "Bánh Chưng Nếp Cái Hoa Vàng",
    "short_desc": "Gói tay lá dong rừng, nếp cái hoa vàng Điện Biên, đậu xanh bùi và thịt ba chỉ ướp tiêu Bắc, luộc bếp củi 12 tiếng.",
    "description": "Mỗi chiếc bánh chưng tại Hương Vị Xưa được gói hoàn toàn thủ công không dùng khuôn, giữ trọn góc vuông sắc nét và độ rền dẻo đặc trưng. Gạo nếp cái hoa vàng được ngâm cùng nước cốt lá riềng tự nhiên cho sắc xanh ngọc mát mắt, kết hợp đậu xanh tách vỏ đồ chín tơi và thịt ba chỉ nửa nạc nửa mỡ ướp hành tím, tiêu sọ Phú Quốc. Bánh được luộc liên tục 12 giờ trên bếp củi nhãn, tỏa hương lá dong thanh tao.",
    "category": "banh-tet-co-truyen",
    "region": "bac",
    "occasion": ["Tết Nguyên Đán", "Cúng Gia Tiên", "Quà Biếu"],
    "price": 165000,
    "old_price": 190000,
    "weight": "1.2kg / chiếc",
    "shelf_life": "5 ngày nhiệt độ thường · 14 ngày ngăn mát",
    "rating": 4.9,
    "reviews_count": 128,
    "badge": "Bán chạy nhất",
    "featured": true,
    "gift_eligible": false,
    "image": "assets/images/banh-chung.jpg",
    "ingredients": ["Nếp cái hoa vàng Điện Biên", "Đậu xanh lòng vàng", "Thịt ba chỉ heo sạch", "Lá dong rừng Tây Bắc", "Tiêu sọ & hành tím"],
    "tea_pairing": {
      "tea": "Trà Shan Tuyết Cổ Thụ Hà Giang",
      "note": "Vị chát dịu hậu ngọt của trà cổ thụ giúp cân bằng hoàn hảo độ béo ngậy của thịt ba chỉ và độ dẻo của gạo nếp."
    },
    "variants": [
      {"label": "Bánh truyền thống 1.2kg", "price": 165000},
      {"label": "Bánh nếp cẩm 1.2kg", "price": 185000},
      {"label": "Cặp 2 bánh hộp quai xách", "price": 345000}
    ]
  },
  {
    "id": "HVX-02",
    "slug": "banh-trung-thu-sen-trung-muoi",
    "name": "Bánh Nướng Hạt Sen Trứng Muối",
    "short_desc": "Vỏ bánh nướng mật đường ủ 1 năm mềm ẩm, nhân hạt sen Huế sên tay mịn mượt hòa quyện trứng muối bùi béo.",
    "description": "Tinh hoa mùa trăng rằm được chế tác từ hạt sen tịnh tâm xứ Huế, sên nhỏ lửa trong chảo đồng hơn 4 tiếng để đạt độ mịn dẻo, thanh ngọt mà không gắt cổ. Nước đường bánh nướng được nấu và ủ đủ 12 tháng với chanh thơm, mạch nha tạo sắc hổ phách óng ả ngay sau 2 ngày hồi dầu. Từng đường nét hoa sen trên mặt bánh được đóng từ khuôn gỗ thị khắc tay truyền thống.",
    "category": "banh-trung-thu",
    "region": "bac",
    "occasion": ["Trung Thu", "Quà Biếu", "Thưởng Trà"],
    "price": 85000,
    "old_price": 98000,
    "weight": "180g / chiếc",
    "shelf_life": "15 ngày (không chất bảo quản)",
    "rating": 4.9,
    "reviews_count": 214,
    "badge": "Di sản 1986",
    "featured": true,
    "gift_eligible": true,
    "image": "assets/images/banh-trung-thu.jpg",
    "ingredients": ["Hạt sen tươi xứ Huế", "Trứng vịt muối ủ thảo mộc", "Nước đường ủ 1 năm", "Bột mì thượng hạng", "Dầu lạc ép thủ công"],
    "tea_pairing": {
      "tea": "Trà Sen Ướp Gạo Tây Hồ",
      "note": "Hương sen thanh khiết nâng tầm vị bùi ngọt của nhân sen và tạo dư vị thơm mát kéo dài."
    },
    "variants": [
      {"label": "1 trứng muối (180g)", "price": 85000},
      {"label": "2 trứng muối (220g)", "price": 105000},
      {"label": "Hộp 4 bánh sơn mài", "price": 380000}
    ]
  },
  {
    "id": "HVX-03",
    "slug": "banh-com-lang-vong-ha-noi",
    "name": "Bánh Cốm Làng Vòng Hàng Than",
    "short_desc": "Cốm non Mễ Trì xào dẻo thơm hương lúa mới, nhân đậu xanh sên cùng mứt bí đao và sợi dừa non béo nhẹ.",
    "description": "Món quà tinh túy mang trọn hương thu Hà Nội. Hạt cốm non được chọn từ lúa nếp cái hoa vàng vừa chín sữa, giã thủ công rồi xào nhỏ lửa với nước hoa bưởi tinh khiết cho đến khi vỏ bánh dẻo quánh, ánh sắc xanh lục bảo hoàn toàn tự nhiên. Bên trong là lớp đậu xanh đánh tơi hòa quyện cùng sợi dừa non và mứt bí giòn sần sật, ngọt dịu thanh tao.",
    "category": "banh-cuoi-hoi",
    "region": "bac",
    "occasion": ["Cưới Hỏi", "Quà Biếu", "Thưởng Trà"],
    "price": 68000,
    "old_price": null,
    "weight": "Hộp 6 chiếc (480g)",
    "shelf_life": "4 ngày nhiệt độ thường",
    "rating": 4.8,
    "reviews_count": 162,
    "badge": "Thu Hà Nội",
    "featured": true,
    "gift_eligible": true,
    "image": "assets/images/banh-com.jpg",
    "ingredients": ["Cốm non Làng Vòng", "Đậu xanh đãi vỏ", "Dừa non nạo sợi", "Nước hoa bưởi tự nhiên", "Đường phèn tinh luyện"],
    "tea_pairing": {
      "tea": "Trà Nhài Cổ Truyền",
      "note": "Hương hoa nhài quyện cùng mùi cốm non và hoa bưởi mang đến cảm giác thư thái đúng điệu Tràng An."
    },
    "variants": [
      {"label": "Hộp 6 chiếc thưởng trà", "price": 68000},
      {"label": "Hộp 10 chiếc quà biếu", "price": 110000},
      {"label": "Tráp 50 chiếc ăn hỏi", "price": 520000}
    ]
  },
  {
    "id": "HVX-04",
    "slug": "banh-pia-sau-rieng-soc-trang",
    "name": "Bánh Pía Sầu Riêng Trứng Muối Sóc Trăng",
    "short_desc": "Vỏ bánh ngàn lớp mỏng tang nướng vàng ươm, nhân sầu riêng Ri6 tươi sánh quyện đậu xanh và trứng muối đỏ au.",
    "description": "Đậm đà phong vị miền Tây Nam Bộ, bánh Pía Hương Vị Xưa được cán thủ công hơn 16 lớp bột dầu giúp vỏ bánh mềm tơi, thơm nhẹ mà không bị khô. Điểm nhấn là phần nhân sầu riêng Ri6 cơm vàng hạt lép chín cây, kết hợp cùng đậu xanh nhuyễn, mứt bí truyền thống và lòng đỏ trứng muối nướng vừa chín tới, dậy mùi thơm nồng nàn ngay khi vừa mở gói.",
    "category": "banh-thuong-tra",
    "region": "nam",
    "occasion": ["Thưởng Trà", "Quà Biếu"],
    "price": 95000,
    "old_price": 112000,
    "weight": "Hộp 4 chiếc (480g)",
    "shelf_life": "25 ngày nơi thoáng mát",
    "rating": 4.9,
    "reviews_count": 143,
    "badge": "Đặc sản Nam Bộ",
    "featured": true,
    "gift_eligible": true,
    "image": "assets/images/banh-pia.jpg",
    "ingredients": ["Sầu riêng Ri6 chín cây", "Đậu xanh bóc vỏ", "Trứng vịt muối", "Mứt bí đao", "Bột mì cán ngàn lớp"],
    "tea_pairing": {
      "tea": "Trà Ô Long Bảo Lộc",
      "note": "Hương trà Ô Long rang nhẹ làm dịu vị béo nồng của sầu riêng, khiến mỗi miếng bánh càng thêm cuốn hút."
    },
    "variants": [
      {"label": "Hộp 4 chiếc (480g)", "price": 95000},
      {"label": "Hộp 6 chiếc đặc biệt", "price": 139000},
      {"label": "Loại ít ngọt 4 chiếc", "price": 99000}
    ]
  },
  {
    "id": "HVX-05",
    "slug": "banh-dau-xanh-hai-duong-thu-cong",
    "name": "Bánh Đậu Xanh Rồng Vàng Hải Dương",
    "short_desc": "Bột đậu xanh rang chín thơm nghiền siêu mịn, tan ngay đầu lưỡi cùng vị ngọt thanh từ đường phèn kết tinh.",
    "description": "Một thức quà tao nhã gắn liền với văn hóa trà đạo Bắc Bộ. Đậu xanh tiêu hạt nhỏ được đãi sạch vỏ, rang chậm trên chảo gang cho dậy hương thơm bùi rồi xay mịn qua ba tầng rây lụa. Từng viên bánh vuông vức được ép vừa lực để khi đặt vào miệng liền tan mịn như tuyết, hòa cùng chén trà nóng tạo nên dư vị khó quên.",
    "category": "banh-thuong-tra",
    "region": "bac",
    "occasion": ["Thưởng Trà", "Quà Biếu", "Tết Nguyên Đán"],
    "price": 62000,
    "old_price": null,
    "weight": "Hộp thiếc 300g (24 viên)",
    "shelf_life": "45 ngày nơi khô ráo",
    "rating": 4.8,
    "reviews_count": 97,
    "badge": "Thưởng trà",
    "featured": true,
    "gift_eligible": true,
    "image": "assets/images/banh-dau-xanh.jpg",
    "ingredients": ["Đậu xanh hạt tiêu Hải Dương", "Đường phèn xay mịn", "Dầu thực vật tinh khiết", "Tinh dầu hoa bưởi"],
    "tea_pairing": {
      "tea": "Trà Tân Cương Thái Nguyên",
      "note": "Cặp đôi kinh điển của người Việt: một viên đậu xanh tan mịn, một ngụm trà xanh tiền chát hậu ngọt."
    },
    "variants": [
      {"label": "Hộp giấy mỹ thuật 300g", "price": 62000},
      {"label": "Hộp thiếc hoa sen 450g", "price": 95000},
      {"label": "Vị trà xanh Matcha 300g", "price": 72000}
    ]
  },
  {
    "id": "HVX-06",
    "slug": "banh-phu-the-dinh-bang",
    "name": "Bánh Phu Thê (Xu Xê) Đình Bảng",
    "short_desc": "Vỏ bột lọc trong veo ánh vàng hạt dành dành, giòn sần sật sợi đu đủ và dừa tươi, gói hộp lá dứa thắt lạt hồng.",
    "description": "Biểu tượng son sắt của tình nghĩa vợ chồng xứ Kinh Bắc. Bánh Phu Thê Đình Bảng nổi tiếng với lớp vỏ bột lọc gạn kỹ, nhuộm sắc hổ phách tự nhiên từ quả dành dành, điểm xuyết sợi đu đủ xanh nạo giòn và mè trắng rang thơm. Nhân đậu xanh hạt sen thơm bùi, gói gọn trong hộp lá dừa hoặc lá dứa đan tay, thắt dây lạt đỏ đầy trang trọng.",
    "category": "banh-cuoi-hoi",
    "region": "bac",
    "occasion": ["Cưới Hỏi", "Lễ Tết", "Quà Biếu"],
    "price": 75000,
    "old_price": 85000,
    "weight": "Hộp 6 chiếc (450g)",
    "shelf_life": "4 ngày nhiệt độ thường",
    "rating": 4.9,
    "reviews_count": 118,
    "badge": "Bánh Cưới Hỏi",
    "featured": true,
    "gift_eligible": true,
    "image": "assets/images/banh-xu-xe.jpg",
    "ingredients": ["Bột lọc nếp cái", "Quả dành dành tự nhiên", "Đậu xanh & hạt sen", "Đu đủ xanh & dừa sợi", "Vừng trắng rang"],
    "tea_pairing": {
      "tea": "Trà Hoa Cúc Đường Phèn",
      "note": "Hương cúc dịu nhẹ cùng vị giòn mát thanh ngọt của bánh xu xê rất thích hợp đãi khách ngày vui."
    },
    "variants": [
      {"label": "Hộp 6 chiếc lá dứa", "price": 75000},
      {"label": "Hộp 10 chiếc lễ cưới", "price": 120000},
      {"label": "Tráp 60 chiếc ăn hỏi", "price": 690000}
    ]
  },
  {
    "id": "HVX-07",
    "slug": "banh-tet-la-cam-can-tho",
    "name": "Bánh Tét Lá Cẩm Cần Thơ",
    "short_desc": "Sắc tím thủy chung từ nước lá cẩm tươi miền Tây, nếp sáp dẻo thơm xào nước cốt dừa, nhân thịt mỡ trứng muối.",
    "description": "Niềm tự hào của ẩm thực đất Tây Đô mỗi độ xuân về. Gạo nếp sáp ngỗng hạt mẩy được ngâm qua đêm với nước lá cẩm tươi hái tại vườn, sau đó xào sơ với nước cốt dừa Bến Tre béo ngậy trước khi gói trong lá chuối xiêm. Nhân bánh phong phú gồm đậu xanh đánh mịn, thịt ba chỉ ướp ngũ vị, lạp xưởng tươi và lòng đỏ trứng muối mặn mà.",
    "category": "banh-tet-co-truyen",
    "region": "nam",
    "occasion": ["Tết Nguyên Đán", "Quà Biếu", "Cúng Gia Tiên"],
    "price": 155000,
    "old_price": 175000,
    "weight": "1.0kg / đòn",
    "shelf_life": "5 ngày nhiệt độ thường · 14 ngày ngăn mát",
    "rating": 4.9,
    "reviews_count": 89,
    "badge": "Tinh hoa Tây Đô",
    "featured": false,
    "gift_eligible": false,
    "image": "assets/images/banh-tet.jpg",
    "ingredients": ["Nếp sáp ngỗng Long An", "Lá cẩm tím tươi", "Nước cốt dừa Bến Tre", "Đậu xanh, thịt ba chỉ & trứng muối", "Lá chuối xiêm"],
    "tea_pairing": {
      "tea": "Trà Đá Dứa Miền Tây",
      "note": "Vị thơm mát của trà lá dứa làm nổi bật hương nước cốt dừa và vị mặn bùi của bánh tét lá cẩm."
    },
    "variants": [
      {"label": "Nhân mặn trứng muối 1kg", "price": 155000},
      {"label": "Nhân chuối xiêm mật 900g", "price": 125000},
      {"label": "Cặp 2 đòn hộp Tết", "price": 300000}
    ]
  },
  {
    "id": "HVX-08",
    "slug": "banh-deo-thap-cam-hoa-buoi",
    "name": "Bánh Dẻo Thập Cẩm Cổ Truyền",
    "short_desc": "Vỏ bột nếp rang thơm lừng quyện tinh dầu hoa bưởi, nhân thập cẩm lạp xưởng, mứt sen, lá chanh thái chỉ chuẩn vị xưa.",
    "description": "Giữ nguyên công thức bánh dẻo cổ truyền Hà Nội những năm 1980. Bột nếp cái hoa vàng được rang chín, xay mịn rồi đánh đều cùng nước đường trắng trong và nước cất hoa bưởi Diễn. Nhân thập cẩm gồm đủ 11 nguyên liệu truyền thống: hạt dưa, hạt điều, vừng trắng, mứt bí, mứt sen trần, mỡ đường trong veo, lạp xưởng Mai Quế Lộ và lá chanh tươi thái sợi mỏng.",
    "category": "banh-trung-thu",
    "region": "bac",
    "occasion": ["Trung Thu", "Thưởng Trà", "Quà Biếu"],
    "price": 82000,
    "old_price": null,
    "weight": "180g / chiếc",
    "shelf_life": "10 ngày nhiệt độ thường",
    "rating": 4.8,
    "reviews_count": 106,
    "badge": "Vị xưa nguyên bản",
    "featured": false,
    "gift_eligible": true,
    "image": "assets/images/banh-trung-thu.jpg",
    "ingredients": ["Bột nếp cái hoa vàng rang", "Tinh dầu hoa bưởi Diễn", "Lạp xưởng Mai Quế Lộ", "Mứt sen, mứt bí, hạt dưa", "Lá chanh tươi"],
    "tea_pairing": {
      "tea": "Trà Móc Câu Thái Nguyên",
      "note": "Vị trà đậm đà cân bằng hoàn hảo hương hoa bưởi ngọt ngào và vị đậm của nhân thập cẩm."
    },
    "variants": [
      {"label": "Nhân thập cẩm 180g", "price": 82000},
      {"label": "Nhân đậu xanh hạt dưa 180g", "price": 75000},
      {"label": "Cặp Nướng - Dẻo 2 bánh", "price": 175000}
    ]
  },
  {
    "id": "HVX-09",
    "slug": "banh-it-la-gai-binh-dinh",
    "name": "Bánh Ít Lá Gai Xứ Nẫu",
    "short_desc": "Vỏ bánh đen tuyền mềm dẻo thơm mùi lá gai giã nhuyễn, nhân đậu xanh dừa nạo rim đường mật ngọt đằm thắm.",
    "description": "Đặc sản trứ danh đất võ Bình Định với câu ca 'Muốn ăn bánh ít lá gai, lấy chồng Bình Định cho dài đường đi'. Lá gai tươi được luộc kỹ, tước gân và giã nhuyễn cùng bột nếp, đường mía tạo độ dẻo mịn không dính răng. Bên trong là nhân đậu xanh hoặc dừa nạo xào gừng ấm áp, bọc trong chiếc lá chuối xanh tạo hình chóp nhọn mộc mạc.",
    "category": "banh-thuong-tra",
    "region": "trung",
    "occasion": ["Thưởng Trà", "Quà Biếu", "Cúng Gia Tiên"],
    "price": 78000,
    "old_price": 88000,
    "weight": "Hộp 10 chiếc (650g)",
    "shelf_life": "4 ngày nhiệt độ thường",
    "rating": 4.8,
    "reviews_count": 74,
    "badge": "Đặc sản Miền Trung",
    "featured": false,
    "gift_eligible": true,
    "image": "assets/images/banh-com.jpg",
    "ingredients": ["Lá gai tươi Bình Định", "Bột nếp dẻo", "Đậu xanh & dừa nạo", "Đường mía thô", "Gừng già thái sợi"],
    "tea_pairing": {
      "tea": "Trà Gừng Mật Ong",
      "note": "Hương gừng ấm áp hòa cùng vị lá gai dẻo ngọt tạo nên trải nghiệm bình dị đậm chất miền Trung."
    },
    "variants": [
      {"label": "Nhân đậu xanh 10 chiếc", "price": 78000},
      {"label": "Nhân dừa sợi gừng 10 chiếc", "price": 78000},
      {"label": "Mix 2 vị 10 chiếc", "price": 80000}
    ]
  },
  {
    "id": "HVX-10",
    "slug": "banh-in-hat-sen-co-do-hue",
    "name": "Bánh In Hạt Sen Cố Đô Huế",
    "short_desc": "Bánh tiến vua thanh tao in chữ Phúc - Lộc sắc nét, bột bình tinh mịn nhẹ ôm trọn nhân hạt sen Tịnh Tâm.",
    "description": "Từng là thức bánh ngự thiện dâng lên chốn cung đình Huế xưa. Bánh In Hương Vị Xưa được làm từ bột bình tinh (bột dong) hảo hạng trộn đường cát trắng nấu lửa nhỏ, ép chặt trong khuôn gỗ chạm nổi chữ Phúc - Thọ. Khi thưởng thức, vỏ bánh tan nhẹ thanh mát, để lộ lõi nhân hạt sen vàng ươm thơm ngát.",
    "category": "banh-thuong-tra",
    "region": "trung",
    "occasion": ["Tết Nguyên Đán", "Thưởng Trà", "Cúng Gia Tiên"],
    "price": 88000,
    "old_price": null,
    "weight": "Hộp 8 chiếc (400g)",
    "shelf_life": "30 ngày nơi khô ráo",
    "rating": 4.9,
    "reviews_count": 63,
    "badge": "Cung đình Huế",
    "featured": false,
    "gift_eligible": true,
    "image": "assets/images/banh-dau-xanh.jpg",
    "ingredients": ["Bột bình tinh Huế", "Hạt sen hồ Tịnh Tâm", "Đường cát trắng tinh luyện", "Tinh dầu hoa bưởi"],
    "tea_pairing": {
      "tea": "Trà Cung Đình Thảo Mộc Huế",
      "note": "Sự kết hợp đồng điệu của hai tinh hoa Cố Đô, thanh mát và bồi bổ sức khỏe."
    },
    "variants": [
      {"label": "Hộp 8 chiếc chữ Phúc", "price": 88000},
      {"label": "Hộp 12 chiếc quà biếu", "price": 128000}
    ]
  },
  {
    "id": "HVX-11",
    "slug": "hop-qua-di-san-bach-lien",
    "name": "Hộp Quà Sơn Mài — Bách Liên Đoàn Viên",
    "short_desc": "Hộp sơn mài đỏ son khắc nhũ vàng gồm 4 bánh truyền thống tuyển chọn, 1 hộp trà sen Tây Hồ và thiệp thư pháp.",
    "description": "Tuyệt tác quà biếu cao cấp dành cho đối tác, gia đình và những dịp trọng đại. Thiết kế hộp lấy cảm hứng từ tranh sơn mài Việt Nam với họa tiết hoa sen nở rộ trên nền đỏ son trầm ấm. Bên trong gồm 4 thức bánh trứ danh 3 miền (Bánh Nướng Hạt Sen, Bánh Pía Sầu Riêng, Bánh Cốm Làng Vòng, Bánh Đậu Xanh), 50g Trà Sen Tây Hồ đựng trong hũ đồng và thiệp giấy dó viết tay lời chúc.",
    "category": "hop-qua-bieu",
    "region": "bac",
    "occasion": ["Quà Biếu", "Trung Thu", "Tết Nguyên Đán"],
    "price": 590000,
    "old_price": 680000,
    "weight": "Hộp quà 1.1kg kèm túi giấy",
    "shelf_life": "10 - 30 ngày tùy loại bánh",
    "rating": 5.0,
    "reviews_count": 91,
    "badge": "Quà biếu VIP",
    "featured": true,
    "gift_eligible": false,
    "image": "assets/images/hop-qua.jpg",
    "ingredients": ["4 bánh tuyển chọn 3 miền", "50g Trà Sen Tây Hồ", "Hộp sơn mài đỏ son", "Thiệp giấy dó thư pháp", "Túi xách quai lụa"],
    "tea_pairing": {
      "tea": "Đã bao gồm Trà Sen Tây Hồ 50g",
      "note": "Trọn bộ trà bánh sẵn sàng cho buổi quây quần đầm ấm bên người thân."
    },
    "variants": [
      {"label": "Hộp 4 bánh + Trà Sen", "price": 590000},
      {"label": "Hộp 6 bánh + Trà Sen + Dao đồng", "price": 820000}
    ]
  },
  {
    "id": "HVX-12",
    "slug": "hop-qua-tre-dan-huong-que",
    "name": "Hộp Quà Mây Tre Đan — Hương Quê 3 Miền",
    "short_desc": "Hộp mây tre đan thủ công làng Phú Vinh gồm 6 món bánh đặc sản Bắc - Trung - Nam, mộc mạc mà tinh tế.",
    "description": "Gói ghém tình quê mộc mạc trong chiếc hộp mây tre đan thủ công từ làng nghề Phú Vinh hơn 400 năm tuổi. Hộp quy tụ đầy đủ hương vị ba miền: Bánh Cốm & Bánh Đậu Xanh (Bắc), Bánh In Hạt Sen & Bánh Ít Lá Gai (Trung), Bánh Pía Sầu Riêng (Nam) cùng 1 bánh Nướng Hạt Sen đặc biệt. Thân thiện môi trường, có thể tái sử dụng làm khay đựng trà.",
    "category": "hop-qua-bieu",
    "region": "trung",
    "occasion": ["Quà Biếu", "Tết Nguyên Đán", "Thưởng Trà"],
    "price": 460000,
    "old_price": 520000,
    "weight": "Hộp tre đan 1.4kg",
    "shelf_life": "5 - 30 ngày tùy loại bánh",
    "rating": 4.9,
    "reviews_count": 56,
    "badge": "Thủ công xanh",
    "featured": false,
    "gift_eligible": false,
    "image": "assets/images/hop-qua.jpg",
    "ingredients": ["6 món bánh đặc sản 3 miền", "Hộp mây tre đan Phú Vinh", "Lụa tơ tằm buộc hộp", "Thiệp giấy dó"],
    "tea_pairing": {
      "tea": "Trà Ô Long hoặc Trà Shan Tuyết",
      "note": "Hài hòa cùng đa dạng tầng vị từ ngọt thanh, béo bùi đến thơm nồng của 6 loại bánh."
    },
    "variants": [
      {"label": "Bộ 6 món đặc sản 3 miền", "price": 460000},
      {"label": "Bộ 6 món + Trà Shan Tuyết 50g", "price": 545000}
    ]
  }
]
,
    blog: [
  {
    "slug": "nghe-thuat-u-nuoc-duong-banh-nuong-truyen-thong",
    "title": "Nghệ Thuật Ủ Nước Đường Bánh Nướng: Vì Sao Phải Chờ Đủ 12 Tháng?",
    "category": "Bí Quyết Nghề Bánh",
    "author": "Nghệ nhân Nguyễn Văn Minh",
    "date": "2026-11-18",
    "read_time": "5 phút đọc",
    "image": "assets/images/nghe-nhan.jpg",
    "excerpt": "Linh hồn của chiếc bánh nướng cổ truyền không nằm ở hương liệu cầu kỳ, mà ở nồi nước đường được nấu đúng lửa và ủ kiên nhẫn qua bốn mùa nắng mưa.",
    "content": [
      "Nếu có dịp ghé gian bếp của Hương Vị Xưa vào những ngày đầu thu, bạn sẽ bắt gặp những chum sành phủ vải đỏ đặt ngay ngắn nơi góc mát. Bên trong là những mẻ nước đường bánh nướng được nấu từ mùa Trung Thu năm trước — thứ mật ngọt hổ phách quyết định đến 70% sắc, hương và độ mềm mịn của chiếc bánh.",
      "Nước đường mới nấu thường có màu vàng nhạt, vị ngọt gắt và khi trộn bột dễ khiến vỏ bánh bị cứng, khô sau khi nướng. Trái lại, khi được ủ tối thiểu 12 tháng cùng chanh tươi, dứa chín và chút mạch nha nếp, đường chuyển hóa tự nhiên thành dạng mật sánh mịn như mật ong rừng.",
      "Nhờ quá trình chuyển hóa chậm rãi ấy, chiếc bánh nướng khi vừa ra lò có màu vàng nâu ấm áp, để qua hai ngày 'hồi dầu' sẽ tự mềm ẩm, bóng mịn mà hoàn toàn không cần dùng đến chất làm mềm hay phụ gia công nghiệp.",
      "Với người làm bánh truyền thống, chờ đợi cũng là một phần của công thức. Sự kiên nhẫn ấy chính là lời hứa gửi gắm vào từng miếng bánh trao tay thực khách."
    ],
    "related_products": ["banh-trung-thu-sen-trung-muoi", "banh-deo-thap-cam-hoa-buoi"]
  },
  {
    "slug": "hanh-trinh-chiec-banh-chung-bep-cui-12-tieng",
    "title": "Hành Trình Chiếc Bánh Chưng Bếp Củi 12 Tiếng: Từ Lá Dong Rừng Đến Mâm Cỗ Tết",
    "category": "Văn Hóa Ẩm Thực",
    "author": "Trần Thảo Linh",
    "date": "2026-11-05",
    "read_time": "6 phút đọc",
    "image": "assets/images/banh-chung.jpg",
    "excerpt": "Giữa nhịp sống hối hả, vì sao Hương Vị Xưa vẫn giữ cách gói tay không khuôn và thức trắng đêm canh nồi bánh chưng bếp củi nhãn?",
    "content": [
      "Chiếc bánh chưng vuông vắn không chỉ là món ăn ngày Tết mà còn là biểu tượng của đất trời, của lòng biết ơn tổ tiên và sự sum vầy gia đình người Việt suốt hàng nghìn năm.",
      "Để có một chiếc bánh chưng rền dẻo, khâu chọn nguyên liệu bắt đầu từ rất sớm: lá dong rừng Tràng Định bản to, xanh mướt và dẻo dai; gạo nếp cái hoa vàng Điện Biên hạt tròn mẩy; đậu xanh lòng vàng tách vỏ và thịt ba chỉ heo sạch ướp cùng hành tím, tiêu sọ giã dập.",
      "Khi gói tay không dùng khuôn, người nghệ nhân cảm nhận trực tiếp độ chặt lỏng của từng góc lá để khi luộc, hạt gạo nở vừa đủ, ôm khít lấy lớp nhân đậu thịt béo ngậy. Nồi bánh được đun liên tục 12 giờ bằng củi nhãn, tiếp nước sôi đều đặn rồi vớt ra ép bằng ván gỗ nặng để ráo nước.",
      "Khi bóc lớp lá dong còn ấm hơi, mùi thơm đồng nội quyện cùng sắc xanh ngọc của nếp chín khiến ai đi xa cũng thấy lòng chợt nhớ về những cái Tết tuổi thơ."
    ],
    "related_products": ["banh-chung-lang-tranh-khuc", "banh-tet-la-cam-can-tho"]
  },
  {
    "slug": "cach-ket-hop-tra-viet-va-banh-co-truyen",
    "title": "Thưởng Trà Cùng Bánh Cổ Truyền: Nghệ Thuật Cân Bằng Vị Giác Của Người Việt",
    "category": "Trà & Bánh",
    "author": "Lê Hoàng Nam",
    "date": "2026-10-22",
    "read_time": "4 phút đọc",
    "image": "assets/images/banh-dau-xanh.jpg",
    "excerpt": "Bánh ngọt cần trà thanh, bánh béo cần trà đậm — khám phá bí quyết ghép cặp 5 loại trà Việt danh tiếng với từng thức bánh truyền thống.",
    "content": [
      "Trong văn hóa ẩm thực Việt Nam, hiếm khi người ta ăn bánh truyền thống một mình mà thiếu đi ấm trà nóng. Vị ngọt bùi của bánh và vị chát dịu, thơm sâu của trà sinh ra để nâng đỡ nhau, biến một buổi chiều bình thường thành khoảng lặng an yên.",
      "Với những thức bánh tan mịn như Bánh Đậu Xanh Hải Dương hay Bánh In Cố Đô Huế, hãy chọn Trà Tân Cương Thái Nguyên hoặc Trà Sen Tây Hồ pha ở 80°C. Một viên bánh nhỏ tan dần trên đầu lưỡi, tiếp nối bằng ngụm trà nóng thơm ngát sẽ để lại hậu vị ngọt thanh cực kỳ tinh tế.",
      "Riêng với Bánh Pía Sầu Riêng Sóc Trăng hoặc Bánh Nướng Thập Cẩm nhiều tầng hương vị, Trà Ô Long rang nhẹ hay Trà Shan Tuyết cổ thụ lại là lựa chọn lý tưởng giúp làm sạch vòm miệng và cân bằng độ béo.",
      "Tại mỗi trang sản phẩm của Hương Vị Xưa, chúng tôi đều đính kèm mục 'Gợi ý ghép trà' để bạn dễ dàng chuẩn bị một bàn trà bánh trọn vẹn ngay tại nhà."
    ],
    "related_products": ["banh-dau-xanh-hai-duong-thu-cong", "banh-pia-sau-rieng-soc-trang", "hop-qua-di-san-bach-lien"]
  },
  {
    "slug": "y-nghia-banh-com-va-banh-phu-the-trong-le-cuoi-hoi",
    "title": "Ý Nghĩa Cặp Đôi Bánh Cốm & Bánh Phu Thê Trong Tráp Ăn Hỏi Truyền Thống",
    "category": "Phong Tục Việt",
    "author": "Nguyễn Minh Châu",
    "date": "2026-10-10",
    "read_time": "5 phút đọc",
    "image": "assets/images/banh-xu-xe.jpg",
    "excerpt": "Sắc xanh của cốm non, sắc vàng đỏ của bánh phu thê không chỉ đẹp mắt trên mâm lễ mà còn gửi gắm lời chúc trăm năm hòa hợp.",
    "content": [
      "Trong phong tục cưới hỏi miền Bắc, tráp Bánh Cốm và Bánh Phu Thê (Bánh Xu Xê) gần như là lễ vật không thể thiếu. Hai thức bánh song hành tượng trưng cho âm dương hòa hợp, đất trời giao duyên.",
      "Bánh Cốm vuông vức màu xanh ngọc đại diện cho sự tươi mới, sinh sôi và ấm no từ hạt lúa mới của đồng bằng Bắc Bộ. Trong khi đó, Bánh Phu Thê với lớp vỏ trong veo ôm trọn nhân đậu xanh vàng ươm, buộc bằng sợi lạt hồng son lại là lời ước hẹn thủy chung, trong ngoài đồng nhất của đôi vợ chồng trẻ.",
      "Ngày nay, bên cạnh các tráp lễ cưới hỏi trang trọng, nhiều gia đình còn lựa chọn hộp bánh cốm và bánh phu thê phiên bản nhỏ gọn để biếu tặng bạn bè, người thân như một lời sẻ chia niềm vui ngọt ngào."
    ],
    "related_products": ["banh-com-lang-vong-ha-noi", "banh-phu-the-dinh-bang"]
  }
]
,
    defaultReviews: [
  {
    "id": "REV-1",
    "product_slug": "banh-chung-lang-tranh-khuc",
    "name": "Chị Phạm Thu Hà",
    "rating": 5,
    "comment": "Bánh chưng rền dẻo lắm, thơm mùi lá dong và tiêu Bắc chuẩn vị Tết xưa. Nhà mình đặt 6 chiếc biếu ông bà ai cũng khen nức nở!",
    "date": "2026-11-28"
  },
  {
    "id": "REV-2",
    "product_slug": "banh-chung-lang-tranh-khuc",
    "name": "Anh Đỗ Quang Huy",
    "rating": 5,
    "comment": "Gói tay cực kỳ chắc tay và đẹp mắt, cắt ra lớp gạo xanh tự nhiên, thịt ba chỉ mềm không bị khô. Giao hàng đóng gói rất chỉn chu.",
    "date": "2026-11-20"
  },
  {
    "id": "REV-3",
    "product_slug": "banh-trung-thu-sen-trung-muoi",
    "name": "Chị Nguyễn Lan Anh",
    "rating": 5,
    "comment": "Vỏ bánh mềm thơm mùi mật đường cũ, nhân hạt sen mịn và ngọt vừa phải chứ không hề gắt. Ăn cùng trà sen Tây Hồ đúng chuẩn tuyệt phẩm.",
    "date": "2026-11-25"
  },
  {
    "id": "REV-4",
    "product_slug": "banh-com-lang-vong-ha-noi",
    "name": "Anh Vũ Minh Tuấn",
    "rating": 5,
    "comment": "Bánh cốm mới làm trong ngày nên vỏ mềm dẻo, thoang thoảng hương hoa bưởi tự nhiên. Mình đặt 2 tráp ăn hỏi và hộp biếu đều rất ưng ý.",
    "date": "2026-11-22"
  },
  {
    "id": "REV-5",
    "product_slug": "banh-pia-sau-rieng-soc-trang",
    "name": "Chị Trần Ngọc Diệp",
    "rating": 5,
    "comment": "Mở hộp ra là thơm lừng mùi sầu riêng tươi! Nhân mềm dẻo, vỏ ngàn lớp mỏng tơi, trứng muối bùi không bị tanh. Sẽ còn ủng hộ dài dài.",
    "date": "2026-11-19"
  },
  {
    "id": "REV-6",
    "product_slug": "hop-qua-di-san-bach-lien",
    "name": "Anh Hoàng Đức Mạnh",
    "rating": 5,
    "comment": "Hộp sơn mài ngoài đời sang trọng hơn cả ảnh! Mình đặt 15 hộp biếu đối tác doanh nghiệp, thiệp viết thư pháp cực kỳ tinh tế.",
    "date": "2026-11-29"
  }
]
,
    defaultOrders: [
  {
    "order_code": "HVX-20260001",
    "created_at": "2026-12-01 09:30:00",
    "status": "Đang giao hàng",
    "status_step": 3,
    "customer": {
      "name": "Nguyễn Thảo Vy",
      "phone": "0912345678",
      "email": "thaovy@example.com",
      "address": "125 Phố Huế, Hai Bà Trưng, Hà Nội",
      "note": "Giao giờ hành chính, gửi kèm thiệp chúc mừng."
    },
    "payment_method": "Chuyển khoản ngân hàng (VietQR)",
    "items": [
      {
        "name": "Hộp Quà Sơn Mài — Bách Liên Đoàn Viên",
        "variant": "Hộp 4 bánh + Trà Sen",
        "price": 590000,
        "quantity": 1,
        "image": "assets/images/hop-qua.jpg"
      },
      {
        "name": "Bánh Cốm Làng Vòng Hàng Than",
        "variant": "Hộp 6 chiếc thưởng trà",
        "price": 68000,
        "quantity": 2,
        "image": "assets/images/banh-com.jpg"
      }
    ],
    "subtotal": 726000,
    "shipping": 0,
    "discount": 72600,
    "voucher": "HUONGXUA10",
    "total": 653400
  }
]

};