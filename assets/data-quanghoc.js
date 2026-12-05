/* Kết nối tri thức — hướng học «opt»: Quang học, quang điện tử và chế tạo camera.
   Thêm 14 môn, tài liệu và thẻ ôn tiếng Việt vào dữ liệu chung. Nạp sau data.js, cards.js; trước app.js.
   Bài thực hành đi kèm: hoc/camera-lap-the.html (thiết kế bộ camera lập thể chụp từ trên cao).
   Theo dõi bài báo mới hằng ngày: hoc/cap-nhat.html. Dựng ngày 05/12/2026. */
(function (D, C) {
if (!D) return;

D.tracks.push({
  id: 'opt', vi: 'Quang học, quang điện tử và chế tạo camera', short: 'Quang + camera',
  ru: 'Оптика, оптоэлектроника и разработка камер', find: 'tech', optIn: true,
  links: [
    ['Thực hành: bộ camera lập thể chụp từ trên cao', 'hoc/camera-lap-the.html'],
    ['Cập nhật hằng ngày: tạp chí, tin ngành', 'hoc/cap-nhat.html#opt']
  ],
  desc: 'Từ quang hình, quang học sóng và Fourier đến đo bức xạ, linh kiện quang điện tử, cảm biến ảnh CCD/CMOS, thiết kế ống kính, chuỗi xử lý ảnh trong camera, công nghệ chế tạo và lắp ráp mô-đun camera, hiệu chuẩn camera và camera lập thể; ở mức nghiên cứu là camera hàng không cho UAV, chụp ảnh tính toán và cảm biến thế hệ mới. Hướng này nối trực tiếp với UAV, quang trắc và viễn thám.',
  levelNames: { bac: ['Nền tảng', 'Основы'], mag: ['Nâng cao', 'Углублённо'], asp: ['Nghiên cứu', 'Исследование'], tools: ['Công cụ, nguồn tin', 'Инструменты'] },
  levels: {
    bac: [['Оптика', ['opt_geo', 'opt_wave', 'opt_radio']], ['Оптоэлектроника', ['opt_semi']]],
    mag: [['Фотоприёмники и объективы', ['opt_sensor', 'opt_lens']], ['Камера как система', ['opt_isp', 'opt_manuf', 'opt_calib']]],
    asp: [['Аэросъёмка и новые сенсоры', ['opt_aerial', 'opt_comp', 'opt_metro']]],
    tools: [['', ['opt_tools', 'opt_news']]]
  },
  tipsTitle: 'Cách học hướng này',
  tips: [
    'Học theo chuỗi một tia sáng đi qua camera: vật → ống kính (quang hình, quang sai) → khẩu độ và nhiễu xạ (Fourier, MTF) → điểm ảnh (hiệu suất lượng tử, nhiễu) → ISP → ảnh số → hiệu chuẩn hình học. Mỗi môn trả lời một khâu.',
    'Luôn tính bằng con số: GSD = H·p/f, số F, đĩa Airy 2,44·λ·N, tỉ số tín hiệu/nhiễu. Một bảng tính tự làm giúp nhớ lâu hơn đọc mười trang.',
    'Làm ít nhất một dự án tay: bài «camera lập thể chụp từ trên cao» trong hướng này dùng hai camera Raspberry Pi, đủ chạm vào cảm biến, ống kính, đồng bộ, hiệu chuẩn và dựng 3D.',
    'Ngành thay đổi nhanh (cảm biến xếp chồng, SPAD, quang học phẳng, camera sự kiện): mở trang «Cập nhật hằng ngày» mỗi sáng, đánh dấu đã xem, lưu bài hay vào ghi chú của môn.',
    'Thẻ ôn của hướng này không trộn vào phần ôn phỏng vấn; bấm chip «Quang + camera» ở trang Ôn phỏng vấn để ôn riêng.'
  ]
});

var S = D.subjects;

S.opt_geo = {
  vi: 'Quang hình học và hệ quang học', ru: 'Геометрическая оптика и оптические системы', en: 'Geometrical optics and optical systems',
  tp: ['khúc xạ, phản xạ', 'thấu kính mỏng, dày', 'điểm chính, tiêu điểm', 'chắn sáng, đồng tử', 'số F, độ sâu trường ảnh', 'quang sai Seidel'], h: 10, core: 1,
  qr: 'геометрическая оптика лекции оптические системы', qe: 'geometrical optics lecture lens design first order', qz: '几何光学 课程',
  f: 'Phương trình thấu kính và ma trận ABCD; mặt phẳng chính, tiêu cự hiệu dụng; chắn sáng khẩu độ, chắn sáng trường, đồng tử vào/ra; số F và độ sâu trường ảnh; trường nhìn theo cỡ cảm biến; năm quang sai Seidel (cầu, coma, loạn thị, cong trường, méo) và sắc sai. Biết tính nhanh: ống kính 6 mm trên cảm biến 6,3 mm cho trường nhìn bao nhiêu độ.',
  r: [
    ['course', 'MIT OCW 2.71 Optics (Spring 2014) — bài giảng, bài tập có lời giải, đề thi', 'https://ocw.mit.edu/courses/2-71-optics-spring-2014/', 'en', 'Khoá chuẩn: quang hình + quang học sóng'],
    ['course', 'MIT OCW 2.71 Optics (Spring 2009) — slide bài giảng, dự án mẫu', 'https://ocw.mit.edu/courses/2-71-optics-spring-2009/', 'en', 'Ray-tracing, quang sai, thiết kế ống kính, đo bức xạ'],
    ['course', 'CU Boulder — Optical Engineering Specialization (Coursera, 3 khoá)', 'https://www.colorado.edu/ali/optical-engineering-specialization', 'en', 'First Order Optical System Design → Optical Efficiency and Resolution → High-Performance Optical Systems; dùng OpticStudio'],
    ['free', 'OpenStax University Physics, Volume 3 — quang hình, giao thoa, nhiễu xạ', 'https://openstax.org/details/books/university-physics-volume-3', 'en', 'Sách mở, ôn nền'],
    ['site', 'Edmund Optics Knowledge Center — bài hướng dẫn quang học ứng dụng', 'https://www.edmundoptics.com/knowledge-center/', 'en', 'Chọn ống kính, số F, độ sâu trường ảnh, ống kính telecentric'],
    ['book', 'Заказнов Н. П., Кирюшин С. И., Кузичев В. И. Теория оптических систем', '', 'ru', 'Giáo trình chuẩn của trường Nga'],
    ['book', 'Ландсберг Г. С. Оптика', '', 'ru', 'Kinh điển'],
    ['book', 'Hecht E. Optics', '', 'en', 'Giáo trình phổ biến nhất'],
    ['book', 'Русинов М. М. Техническая оптика', '', 'ru', 'Quang học kỹ thuật, tính toán khuôn khổ']
  ]
};

S.opt_wave = {
  vi: 'Quang học sóng và quang học Fourier', ru: 'Волновая и фурье-оптика', en: 'Wave and Fourier optics',
  tp: ['giao thoa', 'nhiễu xạ Fresnel, Fraunhofer', 'đĩa Airy, giới hạn nhiễu xạ', 'PSF, OTF, MTF', 'phân cực', 'kết hợp (coherence)'], h: 10, core: 1,
  qr: 'фурье-оптика дифракция функция передачи модуляции', qe: 'Fourier optics diffraction MTF lecture', qz: '傅里叶光学 衍射',
  f: 'Nhiễu xạ Fraunhofer qua khẩu độ tròn → đĩa Airy bán kính 1,22·λ·N; tiêu chuẩn Rayleigh; hệ ảnh tuyến tính bất biến dịch: PSF là đáp ứng xung, OTF = biến đổi Fourier của PSF, MTF = |OTF|; tần số cắt 1/(λ·N); so sánh tần số Nyquist của điểm ảnh 1/(2p) với tần số cắt quang học để biết hệ bị giới hạn bởi ống kính hay bởi cảm biến.',
  r: [
    ['course', 'Coursera — Optical Efficiency and Resolution (CU Boulder, R. McLeod)', 'https://www.coursera.org/learn/optical-efficiency-and-resolution', 'en', 'Chùm Gauss, quang học Fourier, độ phân giải, đĩa Airy'],
    ['course', 'MIT OCW 2.71 — phần quang học sóng, lọc không gian 4F', 'https://ocw.mit.edu/courses/2-71-optics-spring-2014/', 'en', ''],
    ['site', 'RP Photonics Encyclopedia — tra cứu khái niệm quang học, laser', 'https://www.rp-photonics.com/encyclopedia.html', 'en', 'Từ điển bách khoa quang tử, rất chuẩn'],
    ['book', 'Goodman J. W. Introduction to Fourier Optics', '', 'en', 'Sách gối đầu cho PSF/MTF'],
    ['book', 'Ахманов С. А., Никитин С. Ю. Физическая оптика', '', 'ru', 'Giáo trình МГУ'],
    ['book', 'Борн М., Вольф Э. Основы оптики', '', 'ru', 'Tham khảo sâu']
  ]
};

S.opt_radio = {
  vi: 'Đo bức xạ, trắc quang và bộ thu bức xạ', ru: 'Радиометрия, фотометрия и приёмники излучения', en: 'Radiometry, photometry and detectors',
  tp: ['bức xạ năng lượng, độ rọi, độ chói', 'đơn vị trắc quang', 'vật đen', 'hiệu suất lượng tử', 'nhiễu lượng tử, nhiễu đọc, dòng tối', 'SNR'], h: 7, core: 1,
  qr: 'радиометрия фотометрия приёмники оптического излучения', qe: 'radiometry photometry detector noise SNR lecture', qz: '辐射度学 光度学',
  f: 'Chuỗi từ độ chói của cảnh đến số điện tử trên điểm ảnh: E = π·L/(4N²)·τ, số photon = E·A·t/(hν), số điện tử = QE·số photon. Nhiễu: lượng tử (căn bậc hai tín hiệu), đọc, dòng tối, lượng tử hoá. Tính SNR và dải động; hiểu vì sao điểm ảnh lớn (3,45 µm) cho ảnh ít nhiễu hơn điểm ảnh 1,55 µm ở cùng số F.',
  r: [
    ['course', 'Coursera — Optical Efficiency and Resolution: phần radiometry, vật đen', 'https://www.coursera.org/learn/optical-efficiency-and-resolution', 'en', ''],
    ['paper', 'EMVA 1288 Release 4.0 Linear — mô hình tín hiệu và nhiễu của camera (PDF)', 'https://www.emva.org/wp-content/uploads/EMVA1288Linear_4.0Release.pdf', 'en', 'Chương mô hình toán là bài đọc nền về SNR'],
    ['site', 'RP Photonics — Photodetectors, Quantum efficiency, Shot noise', 'https://www.rp-photonics.com/photodetectors.html', 'en', ''],
    ['book', 'Ишанин Г. Г., Панков Э. Д., Челибанов В. П. Приёмники излучения', '', 'ru', 'Giáo trình ИТМО'],
    ['book', 'Janesick J. R. Photon Transfer: DN → λ', '', 'en', 'Phương pháp đường cong truyền photon, SPIE Press']
  ]
};

S.opt_semi = {
  vi: 'Quang điện tử bán dẫn: LED, laser, photodiode', ru: 'Полупроводниковая оптоэлектроника', en: 'Semiconductor optoelectronics',
  tp: ['vùng năng lượng, hấp thụ', 'tiếp giáp p-n', 'photodiode PIN, APD, SPAD', 'LED, diode laser', 'quang dẫn', 'lidar, ToF'], h: 8, core: 0,
  qr: 'оптоэлектроника фотодиод лавинный SPAD лекция', qe: 'optoelectronics photodiode APD SPAD lecture', qz: '光电子学 光电二极管',
  f: 'Hấp thụ theo bước sóng và độ rộng vùng cấm (silicon nhạy đến khoảng 1,1 µm); photodiode PIN, APD, SPAD và chế độ Geiger; độ nhạy (A/W) và QE; LED và diode laser, an toàn laser; nguyên lý đo thời gian bay (ToF) của lidar và camera độ sâu. Liên hệ: vì sao camera có bộ lọc IR-cut, vì sao «NoIR» dùng cho chụp cận hồng ngoại.',
  r: [
    ['site', 'RP Photonics — Avalanche photodiodes, Laser diodes, LIDAR', 'https://www.rp-photonics.com/avalanche_photodiodes.html', 'en', ''],
    ['book', 'Saleh B., Teich M. Fundamentals of Photonics', '', 'en', 'Quang tử học, phần bán dẫn và bộ thu'],
    ['book', 'Пихтин А. Н. Оптическая и квантовая электроника', '', 'ru', 'Giáo trình chuẩn'],
    ['book', 'Rosencher E., Vinter B. Optoelectronics', '', 'en', ''],
    ['notes', 'ITMO — chương trình môn «Фотоника» (Лимонов М. В.)', 'https://physics.itmo.ru/sites/default/files/courses/additional_documents/photonicssyllabusphysengdptitmo.pdf', 'ru', 'Đề cương để tự xếp lộ trình']
  ]
};

S.opt_sensor = {
  vi: 'Cảm biến ảnh CCD và CMOS', ru: 'Матричные фотоприёмники: ПЗС и КМОП', en: 'CCD and CMOS image sensors',
  tp: ['photodiode ghim (pinned)', 'BSI, cảm biến xếp chồng', 'màn trập cuộn và toàn cục', 'QE, full well, dải động', 'Bayer, đơn sắc', 'EMVA 1288'], h: 10, core: 1,
  qr: 'КМОП матрица фотоприёмник глобальный затвор', qe: 'CMOS image sensor pixel global shutter lecture', qz: 'CMOS图像传感器 全局快门',
  f: 'Cấu trúc điểm ảnh 4T với photodiode ghim, đọc tương quan kép (CDS); chiếu sáng mặt sau (BSI) và xếp chồng; màn trập cuộn gây méo khi chụp từ UAV đang bay, màn trập toàn cục thì không; dung lượng giếng, nhiễu đọc, dải động; lọc Bayer và demosaic; đọc một bảng dữ liệu EMVA 1288 để so sánh camera công nghiệp. Ví dụ thật: IMX296 (1,6 MP, 3,45 µm, toàn cục) và IMX477 (12,3 MP, 1,55 µm, cuộn).',
  r: [
    ['paper', 'Fossum E. R., Hondongwa D. B. (2014) A review of the pinned photodiode for CCD and CMOS image sensors, IEEE J. Electron Devices Soc.', 'https://doi.org/10.1109/JEDS.2014.2306412', 'en', 'Truy cập mở; bài tổng quan nền tảng'],
    ['paper', 'EMVA Standard 1288 — trang tải bản 4.0 (General, Linear)', 'https://www.emva.org/standards-technology/emva-1288/emva-standard-1288-downloads-2/', 'en', 'Chuẩn đặc tả cảm biến và camera'],
    ['site', 'Image Sensors World — tin cảm biến ảnh cập nhật hằng ngày', 'https://image-sensors-world.blogspot.com/', 'en', 'Theo dõi hằng ngày'],
    ['site', 'Harvest Imaging (A. Theuwissen) — blog và bài giảng về cảm biến ảnh', 'https://harvestimaging.com/blog/', 'en', ''],
    ['site', 'Raspberry Pi — bảng thông số các mô-đun camera (IMX708, IMX477, IMX296…)', 'https://www.raspberrypi.com/documentation/accessories/camera.html', 'en', 'So sánh cỡ điểm ảnh, cỡ cảm biến'],
    ['book', 'Nakamura J. (ed.) Image Sensors and Signal Processing for Digital Still Cameras', '', 'en', ''],
    ['book', 'Theuwissen A. Solid-State Imaging with Charge-Coupled Devices', '', 'en', 'Kinh điển về CCD']
  ]
};

S.opt_lens = {
  vi: 'Thiết kế và tính toán ống kính', ru: 'Расчёт и проектирование объективов', en: 'Lens design',
  tp: ['tính toán khuôn khổ', 'chọn thuỷ tinh, số Abbe', 'tối ưu hoá hàm mục tiêu', 'sơ đồ điểm, MTF', 'dung sai', 'ống kính góc rộng, telecentric'], h: 10, core: 0,
  qr: 'расчёт оптических систем объектив Zemax', qe: 'lens design optimization Zemax OpticStudio tutorial', qz: '光学设计 镜头 Zemax',
  f: 'Đi từ yêu cầu (trường nhìn, số F, cỡ cảm biến, MTF ở Nyquist) đến sơ đồ ban đầu (Cooke triplet, double Gauss, retrofocus), chọn thuỷ tinh theo chiết suất và số Abbe để khử sắc sai, tối ưu hoá, phân tích sơ đồ điểm, MTF, méo; phân tích dung sai để biết ống kính có chế tạo được không. Thực hành bằng Optiland (Python, mã nguồn mở).',
  r: [
    ['course', 'CU Boulder — Design of High-Performance Optical Systems (khoá 3 của chuyên ngành)', 'https://www.colorado.edu/ali/optical-engineering-specialization', 'en', ''],
    ['tool', 'Optiland — thiết kế, phân tích, tối ưu ống kính bằng Python', 'https://github.com/HarrisonKramer/optiland', 'en', 'Có Learning Guide từng bước'],
    ['site', 'Optiland — tài liệu và hướng dẫn', 'https://optiland.readthedocs.io/', 'en', 'Chạy thử ngay trong trình duyệt'],
    ['tool', 'ray-optics — dò tia và phân tích hệ quang học bằng Python', 'https://github.com/mjhoptics/ray-optics', 'en', ''],
    ['data', 'refractiveindex.info — cơ sở dữ liệu chiết suất vật liệu quang học', 'https://refractiveindex.info/', 'en', ''],
    ['book', 'Smith W. J. Modern Optical Engineering', '', 'en', ''],
    ['book', 'Kingslake R., Johnson R. B. Lens Design Fundamentals', '', 'en', ''],
    ['book', 'Слюсарев Г. Г. Расчёт оптических систем', '', 'ru', 'Kinh điển trường Nga']
  ]
};

S.opt_isp = {
  vi: 'Chuỗi xử lý ảnh trong camera (ISP) và ảnh RAW', ru: 'Конвейер обработки изображения в камере (ISP)', en: 'Camera image signal processing pipeline',
  tp: ['mức đen, hiệu chỉnh bóng tối góc', 'demosaic', 'cân bằng trắng, ma trận màu', 'giảm nhiễu, làm nét', 'gamma, nén', 'RAW/DNG'], h: 6, core: 0,
  qr: 'обработка RAW изображений ISP камеры демозаикинг', qe: 'camera ISP pipeline demosaicing raw processing', qz: 'ISP 图像信号处理 RAW',
  f: 'Các khâu từ dữ liệu RAW đến JPEG: trừ mức đen, sửa điểm ảnh hỏng, hiệu chỉnh tối góc (lens shading), demosaic, cân bằng trắng, ma trận màu, giảm nhiễu, làm nét, gamma. Với quang trắc nên lưu RAW/DNG và tắt làm nét, giảm nhiễu mạnh vì chúng làm sai vị trí điểm đặc trưng. Thực hành với libcamera và rpicam-apps trên Raspberry Pi (tuỳ chọn --raw, điều khiển phơi sáng tay).',
  r: [
    ['site', 'Raspberry Pi — Camera software: rpicam-apps, Picamera2, chụp RAW, điều khiển phơi sáng', 'https://www.raspberrypi.com/documentation/computers/camera_software.html', 'en', 'Tài liệu chính thức'],
    ['site', 'libcamera — thư viện camera mã nguồn mở cho Linux', 'https://libcamera.org/', 'en', ''],
    ['tool', 'rawpy — đọc và xử lý ảnh RAW bằng Python (LibRaw)', 'https://github.com/letmaik/rawpy', 'en', ''],
    ['free', 'Szeliski R. Computer Vision: Algorithms and Applications, 2nd ed. — chương 2 về hình thành ảnh và camera', 'https://szeliski.org/Book/', 'en', 'Sách mở']
  ]
};

S.opt_manuf = {
  vi: 'Công nghệ chế tạo và lắp ráp camera', ru: 'Технология изготовления и сборки камер', en: 'Camera manufacturing and assembly',
  tp: ['mài, đánh bóng thấu kính', 'thấu kính đúc thuỷ tinh, nhựa', 'màng phủ chống phản xạ', 'đóng gói cảm biến, COB', 'căn chỉnh chủ động (active alignment)', 'kiểm tra MTF, cạnh nghiêng'], h: 7, core: 0,
  qr: 'технология изготовления оптических деталей сборка камерного модуля', qe: 'camera module manufacturing active alignment lens molding', qz: '摄像头模组 制造 主动对准 AA',
  f: 'Chuỗi sản xuất: chế tạo thấu kính (mài, đánh bóng cho thuỷ tinh lớn; đúc ép cho thuỷ tinh và nhựa trong camera điện thoại), màng phủ, lắp ống kính vào thân; đóng gói cảm biến; căn chỉnh chủ động — dịch, nghiêng ống kính trong khi đọc ảnh từ cảm biến đến khi MTF đạt đỉnh rồi đóng rắn keo bằng UV; kiểm tra cuối bằng bảng cạnh nghiêng (slanted edge) theo ISO 12233. Với dự án tự làm: lấy nét ống kính CS bằng bảng thử, khoá vòng lấy nét bằng keo để không trôi khi rung.',
  r: [
    ['site', 'Edmund Optics Knowledge Center — chế tạo quang học, màng phủ, dung sai', 'https://www.edmundoptics.com/knowledge-center/', 'en', ''],
    ['site', 'Imatest — tài liệu đo độ nét bằng cạnh nghiêng (ISO 12233)', 'https://www.imatest.com/docs/sharpness/', 'en', 'Hiểu cách đo MTF trong nhà máy'],
    ['tool', 'MTF Mapper — đo MTF bằng cạnh nghiêng, mã nguồn mở', 'https://sourceforge.net/projects/mtfmapper/', 'en', 'Tự đo độ nét ống kính của mình'],
    ['paper', 'US 9,210,306 — Single frame camera module active alignment tilt correction (mô tả quy trình căn chỉnh chủ động)', 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9210306', 'en', 'Bằng sáng chế đọc như một bài giảng công nghệ'],
    ['book', 'Malacara D. Optical Shop Testing', '', 'en', 'Kiểm tra quang học trong xưởng'],
    ['book', 'Окатов М. А. (ред.) Справочник технолога-оптика', '', 'ru', '']
  ]
};

S.opt_calib = {
  vi: 'Hiệu chuẩn camera và camera lập thể', ru: 'Калибровка камер и стереосистем', en: 'Camera and stereo calibration',
  tp: ['tham số trong, méo Brown', 'phương pháp Zhang', 'hiệu chuẩn lập thể, R và T', 'nắn ảnh epipolar', 'thị sai, độ sâu', 'hiệu chuẩn camera–IMU'], h: 8, core: 1,
  qr: 'калибровка камеры стереопара OpenCV', qe: 'stereo camera calibration rectification OpenCV', qz: '双目相机 标定 OpenCV',
  f: 'Mô hình lỗ kim với tiêu cự, điểm chính và méo xuyên tâm/tiếp tuyến; hiệu chuẩn bằng bàn cờ hay ChArUco theo Zhang; hiệu chuẩn lập thể ra phép quay R và tịnh tiến T (đường đáy); nắn ảnh để đường epipolar nằm ngang; Z = f·B/d và sai số σZ = Z²/(f·B)·σd. Sai số chiếu lại dưới 0,3–0,5 px là đạt.',
  r: [
    ['site', 'OpenCV — Camera Calibration (Python)', 'https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html', 'en', ''],
    ['site', 'OpenCV — Depth Map from Stereo Images', 'https://docs.opencv.org/4.x/dd/d53/tutorial_py_depthmap.html', 'en', ''],
    ['paper', 'Zhang Z. (2000) A flexible new technique for camera calibration, IEEE TPAMI 22(11)', 'https://doi.org/10.1109/34.888718', 'en', 'Bài gốc của phương pháp bàn cờ'],
    ['tool', 'Kalibr — hiệu chuẩn nhiều camera và camera–IMU', 'https://github.com/ethz-asl/kalibr', 'en', ''],
    ['book', 'Hartley R., Zisserman A. Multiple View Geometry in Computer Vision', '', 'en', ''],
    ['notes', 'Bài thực hành trong web: hiệu chuẩn bộ camera lập thể tự làm', 'hoc/camera-lap-the.html#hieu-chuan', 'vi', '']
  ]
};

S.opt_aerial = {
  vi: 'Camera hàng không và camera lập thể cho UAV', ru: 'Аэрофотокамеры и стереосистемы для БПЛА', en: 'Aerial and UAV stereo cameras',
  tp: ['GSD, vệt phủ', 'tỉ số đường đáy/độ cao B/H', 'độ phủ dọc, ngang', 'nhoè chuyển động', 'đồng bộ, gắn thời gian GNSS', 'camera đo (metric)'], h: 8, core: 1,
  qr: 'аэрофотосъёмка БПЛА стереокамера базис фотографирования', qe: 'UAV stereo camera base height ratio photogrammetry', qz: '无人机 双目 摄影测量 基高比',
  f: 'Hình học chụp: GSD = H·p/f, vệt phủ, độ phủ dọc 70–80% và ngang 60–70%; B/H quyết định độ chính xác độ cao — đường đáy cố định vài chục cm chỉ cho B/H rất nhỏ khi bay cao, nên camera lập thể gọn hợp với độ cao thấp, còn bay cao thì dựa vào lập thể theo hướng bay; nhoè chuyển động = v·t/GSD; màn trập toàn cục; đồng bộ phần cứng và gắn thời gian GNSS. Xem bảng tính trong bài thực hành.',
  r: [
    ['notes', 'Bài thực hành: thiết kế bộ camera lập thể nhỏ gọn chụp từ trên cao', 'hoc/camera-lap-the.html', 'vi', 'Có máy tính GSD, B/H, sai số độ cao'],
    ['paper', 'Haubeck K., Prinz T. (2013) A UAV-based low-cost stereo camera system for archaeological surveys, ISPRS Archives XL-1/W2', 'https://doi.org/10.5194/isprsarchives-XL-1-W2-195-2013', 'en', 'Camera lập thể rẻ trên UAV; độ chính xác DTM phụ thuộc độ cao bay'],
    ['paper', 'Piras M. et al. (2017) UAV photogrammetric solution using a Raspberry Pi camera module and smart devices, ISPRS Archives XLII-2/W6', 'https://doi.org/10.5194/isprs-archives-XLII-2-W6-289-2017', 'en', ''],
    ['paper', 'Belcore E. et al. (2019) Raspberry Pi 3 multispectral low-cost sensor for UAV based remote sensing, ISPRS Archives XLII-2/W13', 'https://doi.org/10.5194/isprs-archives-XLII-2-W13-207-2019', 'en', 'Hai camera Pi trên UAV'],
    ['book', 'Luhmann T. et al. Close-Range Photogrammetry and 3D Imaging', '', 'en', ''],
    ['book', 'Михайлов А. П., Чибуничев А. Г. Фотограмметрия', '', 'ru', 'Giáo trình МИИГАиК']
  ]
};

S.opt_comp = {
  vi: 'Chụp ảnh tính toán và cảm biến thế hệ mới', ru: 'Вычислительная фотография и новые сенсоры', en: 'Computational imaging and emerging sensors',
  tp: ['HDR, ghép nhiều khung', 'camera sự kiện', 'SPAD, đếm photon', 'quang học phẳng, metasurface', 'ảnh đa phổ, siêu phổ nhỏ gọn', 'quang học khả vi'], h: 6, core: 0,
  qr: 'вычислительная фотография событийная камера', qe: 'computational imaging event camera SPAD metasurface', qz: '计算成像 事件相机',
  f: 'Hướng nghiên cứu đang chạy nhanh: ghép nhiều khung để giảm nhiễu và tăng dải động; camera sự kiện (đo thay đổi độ sáng từng điểm ảnh, độ trễ micro giây, hợp với UAV bay nhanh); cảm biến SPAD; thấu kính phẳng bằng metasurface; thiết kế đồng thời quang học và thuật toán bằng tối ưu khả vi. Theo dõi qua arXiv eess.IV và physics.optics.',
  r: [
    ['course', 'Stanford EE367 — Computational Imaging', 'https://web.stanford.edu/class/ee367/', 'en', 'Slide, bài tập'],
    ['site', 'Event-based Vision Resources (UZH RPG) — danh mục tài liệu camera sự kiện', 'https://github.com/uzh-rpg/event-based_vision_resources', 'en', ''],
    ['site', 'arXiv eess.IV — bài mới về xử lý ảnh và video', 'https://arxiv.org/list/eess.IV/new', 'en', 'Cập nhật hằng ngày'],
    ['site', 'arXiv physics.optics — bài mới về quang học', 'https://arxiv.org/list/physics.optics/new', 'en', 'Cập nhật hằng ngày']
  ]
};

S.opt_metro = {
  vi: 'Đo kiểm và đặc tả camera', ru: 'Метрология и испытания камер', en: 'Camera testing and characterization',
  tp: ['đường cong truyền photon', 'đo MTF', 'méo, quang sai màu', 'độ đồng đều (PRNU, DSNU)', 'độ ổn định nhiệt', 'thử rung'], h: 5, core: 0,
  qr: 'испытания камер МПФ шумы матрицы', qe: 'camera characterization photon transfer MTF measurement', qz: '相机 测试 MTF 光子转移',
  f: 'Tự đo được camera của mình: đường cong truyền photon (độ lợi, nhiễu đọc, giếng đầy) từ các cặp ảnh phẳng; MTF bằng cạnh nghiêng; méo từ hiệu chuẩn; PRNU/DSNU; kiểm tra tiêu cự có trôi theo nhiệt và rung không — điều quan trọng với camera gắn UAV, vì tham số hiệu chuẩn chỉ đúng khi ống kính không xê dịch.',
  r: [
    ['paper', 'EMVA 1288 Release 4.0 General (PDF)', 'https://emva.org/wp-content/uploads/EMVA1288General_4.0Release.pdf', 'en', ''],
    ['site', 'Imatest — Sample EMVA 1288 report (Canon EOS 40D)', 'https://www.imatest.com/wp-content/uploads/2023/08/sample_emva_report.pdf', 'en', 'Xem một báo cáo đặc tả thực'],
    ['tool', 'MTF Mapper', 'https://sourceforge.net/projects/mtfmapper/', 'en', '']
  ]
};

S.opt_tools = {
  vi: 'Công cụ: thiết kế quang, xử lý ảnh, dựng 3D', ru: 'Инструменты: оптический расчёт, обработка, 3D', en: 'Tools for optics and cameras',
  tp: ['Optiland, ray-optics', 'OpenCV', 'Picamera2, rpicam-apps', 'COLMAP, OpenDroneMap', 'Kalibr', 'DepthAI'], h: 6, core: 0,
  qr: 'OpenCV стерео Raspberry Pi камера', qe: 'Picamera2 OpenCV stereo tutorial', qz: '树莓派 双目 OpenCV',
  f: 'Bộ công cụ tối thiểu cho một dự án camera: Optiland để kiểm tra ống kính; Picamera2/rpicam-apps để chụp; OpenCV để hiệu chuẩn và tính thị sai; COLMAP hoặc OpenDroneMap để dựng mô hình 3D, DSM, trực ảnh; Kalibr khi cần hợp nhất với IMU.',
  r: [
    ['tool', 'Optiland', 'https://github.com/HarrisonKramer/optiland', 'en', ''],
    ['tool', 'OpenCV', 'https://opencv.org/', 'en', ''],
    ['site', 'Raspberry Pi Camera software (rpicam-apps, Picamera2)', 'https://www.raspberrypi.com/documentation/computers/camera_software.html', 'en', ''],
    ['tool', 'COLMAP — Structure-from-Motion và Multi-View Stereo', 'https://colmap.github.io/', 'en', ''],
    ['tool', 'OpenDroneMap — xử lý ảnh UAV ra trực ảnh, DSM', 'https://www.opendronemap.org/', 'en', ''],
    ['site', 'Luxonis DepthAI — tài liệu camera lập thể OAK (tham khảo thiết kế thương mại)', 'https://docs.luxonis.com/', 'en', '']
  ]
};

S.opt_news = {
  vi: 'Tạp chí và tin ngành quang học, camera', ru: 'Журналы и новости оптической отрасли', en: 'Journals and industry news',
  tp: ['Optics Express, Applied Optics', 'Компьютерная оптика, Оптический журнал', 'Image Sensors World', 'optics.org, Phys.org', 'arXiv physics.optics'], h: 2, core: 0,
  qr: 'новости фотоники оптики', qe: 'optics photonics news', qz: '光学 新闻',
  f: 'Mỗi ngày 10–15 phút: mở trang «Cập nhật hằng ngày», xem bài mới tải tự động từ các tạp chí, lướt tin ngành, đánh dấu đã xem. Bài nào dùng được cho luận án thì ghi vào phần ghi chú của môn liên quan.',
  r: [
    ['notes', 'Trang Cập nhật hằng ngày (bài mới từ tạp chí, tự tải)', 'hoc/cap-nhat.html#opt', 'vi', ''],
    ['journal', 'Optics Express (Optica, truy cập mở)', 'https://opg.optica.org/oe/', 'en', ''],
    ['journal', 'Applied Optics', 'https://opg.optica.org/ao/', 'en', ''],
    ['journal', 'Компьютерная оптика (Самарский университет)', 'https://www.computeroptics.ru/', 'ru', 'Danh mục VAK, Scopus'],
    ['journal', 'Оптический журнал', 'https://opticjourn.ru/', 'ru', ''],
    ['journal', 'Известия вузов. Приборостроение (ИТМО)', 'https://pribor.ifmo.ru/', 'ru', ''],
    ['journal', 'Научно-технический вестник информационных технологий, механики и оптики (ИТМО)', 'https://ntv.ifmo.ru/', 'ru', ''],
    ['site', 'optics.org — tin công nghiệp quang tử', 'https://optics.org/news', 'en', ''],
    ['site', 'Фотоника — журнал và tin ngành Nga', 'https://www.photonics.su/', 'ru', '']
  ]
};

/* Thẻ ôn — tiếng Việt, không trộn vào ôn phỏng vấn (optIn) */
var K = [
  ['opt_geo', 'Số F là gì, ảnh hưởng tới gì?', 'N = f/D (tiêu cự chia đường kính đồng tử vào).\nĐộ rọi trên cảm biến tỉ lệ 1/N².\nN lớn: độ sâu trường ảnh lớn hơn nhưng đĩa nhiễu xạ to hơn (≈ 2,44·λ·N).'],
  ['opt_geo', 'Tính trường nhìn ngang của ống kính 6 mm trên cảm biến rộng 5,02 mm (IMX296)?', 'FOV = 2·arctan(w/2f) = 2·arctan(5,02/12) ≈ 45°.'],
  ['opt_geo', 'Kể năm quang sai Seidel.', 'Cầu, coma, loạn thị, cong trường, méo hình. Thêm sắc sai dọc và ngang khi xét nhiều bước sóng.'],
  ['opt_wave', 'Đĩa Airy và tiêu chuẩn Rayleigh?', 'Ảnh của một điểm qua khẩu độ tròn: bán kính vòng tối đầu tiên r = 1,22·λ·N.\nHai điểm phân biệt được khi tâm cái này rơi vào vòng tối đầu của cái kia.'],
  ['opt_wave', 'PSF, OTF, MTF liên hệ thế nào?', 'PSF là ảnh của một điểm. OTF = biến đổi Fourier của PSF. MTF = |OTF| — độ tương phản còn lại theo tần số không gian. MTF của cả hệ = tích MTF ống kính, cảm biến, chuyển động.'],
  ['opt_wave', 'Làm sao biết hệ bị giới hạn bởi ống kính hay bởi điểm ảnh?', 'So tần số Nyquist 1/(2p) với tần số cắt quang học 1/(λN).\nVí dụ p = 1,55 µm → Nyquist ≈ 323 vạch/mm; λ = 0,55 µm, N = 2,8 → cắt ≈ 649 vạch/mm, nhưng MTF ống kính ở 323 vạch/mm đã thấp: ống kính thường là giới hạn với điểm ảnh nhỏ.'],
  ['opt_radio', 'Các nguồn nhiễu chính của một điểm ảnh?', 'Nhiễu lượng tử photon (√tín hiệu), nhiễu đọc, nhiễu dòng tối (tăng theo nhiệt độ, thời gian phơi), nhiễu lượng tử hoá ADC, không đồng đều cố định (PRNU, DSNU).'],
  ['opt_radio', 'Vì sao điểm ảnh lớn ít nhiễu hơn?', 'Cùng số F thì độ rọi như nhau; điểm ảnh diện tích lớn gấp k lần thu gấp k lần photon → SNR do nhiễu lượng tử tăng √k. 3,45 µm so với 1,55 µm: diện tích gấp ≈ 5 lần.'],
  ['opt_semi', 'SPAD khác photodiode thường thế nào?', 'Phân cực ngược trên điện áp đánh thủng (chế độ Geiger): một photon gây thác lũ → đếm từng photon và đo thời gian tới cỡ picô giây; dùng cho lidar, ToF.'],
  ['opt_semi', 'Vì sao camera có bộ lọc IR-cut?', 'Silicon nhạy đến ≈ 1,1 µm; không chặn cận hồng ngoại thì màu sai và ảnh mờ do sắc sai. Bỏ lọc (NoIR) để chụp NIR, ví dụ tính NDVI.'],
  ['opt_sensor', 'Màn trập cuộn và toàn cục khác nhau ra sao, chọn gì cho UAV?', 'Cuộn: các hàng phơi lệch thời gian → méo «nghiêng», «thạch» khi camera chuyển động. Toàn cục: mọi điểm ảnh phơi cùng lúc. UAV đang bay, đo đạc: ưu tiên toàn cục; nếu dùng cuộn thì phơi ngắn, bay chậm, mô hình hoá màn trập cuộn trong phần mềm.'],
  ['opt_sensor', 'BSI và cảm biến xếp chồng là gì?', 'BSI: chiếu sáng từ mặt sau, ánh sáng không phải đi qua lớp dây kim loại → QE cao hơn ở điểm ảnh nhỏ. Xếp chồng: tầng điểm ảnh và tầng mạch logic chế tạo riêng rồi ghép → đọc nhanh, thêm xử lý trên chip.'],
  ['opt_sensor', 'EMVA 1288 dùng để làm gì?', 'Chuẩn của Hiệp hội thị giác máy châu Âu để đo và trình bày thông số cảm biến, camera (QE, nhiễu đọc, giếng đầy, dải động, SNR, độ không đồng đều) theo cùng một cách → so sánh khách quan các camera.'],
  ['opt_lens', 'Số Abbe dùng để làm gì trong thiết kế ống kính?', 'Đo độ tán sắc của thuỷ tinh. Ghép một thấu kính hội tụ tán sắc thấp (crown) với một thấu kính phân kỳ tán sắc cao (flint) → doublet tiêu sắc, khử sắc sai dọc.'],
  ['opt_lens', 'Phân tích dung sai để làm gì?', 'Mô phỏng sai lệch chế tạo (bán kính, độ dày, lệch tâm, nghiêng, chiết suất) để xem MTF còn đạt yêu cầu với xác suất bao nhiêu → quyết định cấp chính xác chế tạo và lắp ráp.'],
  ['opt_isp', 'Kể các bước chính của ISP.', 'Trừ mức đen → sửa điểm hỏng → hiệu chỉnh tối góc → demosaic → cân bằng trắng → ma trận màu → giảm nhiễu → làm nét → gamma → nén JPEG.'],
  ['opt_isp', 'Vì sao quang trắc nên dùng RAW và tắt làm nét?', 'Làm nét, giảm nhiễu mạnh và nén làm dịch biên, tạo hoa văn giả → so khớp điểm và hiệu chuẩn kém chính xác. RAW giữ đúng tín hiệu và tuyến tính.'],
  ['opt_manuf', 'Căn chỉnh chủ động (active alignment) là gì?', 'Khi lắp mô-đun camera, ống kính được dịch và nghiêng theo nhiều trục trong lúc cảm biến chụp bảng thử; máy chọn vị trí MTF đều và cao nhất trên toàn trường rồi đóng rắn keo bằng UV để cố định.'],
  ['opt_manuf', 'Đo MTF trong nhà máy bằng cách nào?', 'Chụp bảng có cạnh nghiêng vài độ (ISO 12233), dựng hàm trải cạnh siêu mẫu, đạo hàm thành hàm trải đường, biến đổi Fourier ra MTF; thường kiểm tra MTF50 ở tâm và các góc.'],
  ['opt_calib', 'Công thức độ sâu và sai số độ sâu của camera lập thể?', 'Z = f·B/d (f tính bằng điểm ảnh, d là thị sai).\nσZ = Z²/(f·B)·σd → sai số tăng theo bình phương khoảng cách, giảm khi tăng đường đáy hoặc tiêu cự.'],
  ['opt_calib', 'Hiệu chuẩn lập thể cho ra những gì?', 'Tham số trong và méo của từng camera, phép quay R và vectơ tịnh tiến T giữa hai camera (|T| là đường đáy); từ đó tính ma trận nắn ảnh và ma trận Q để đổi thị sai ra toạ độ 3D.'],
  ['opt_aerial', 'Vì sao camera lập thể đường đáy 30 cm không hợp để bay 100 m?', 'B/H = 0,003 → thị sai rất nhỏ, sai số độ cao vài mét. Bay cao thì dùng lập thể theo hướng bay: đường đáy là quãng bay giữa hai ảnh (độ phủ 60–80%), B/H cỡ 0,3–0,6.'],
  ['opt_aerial', 'Tính nhoè chuyển động khi bay 5 m/s, phơi 1 ms, GSD 0,5 cm?', 'Nhoè = v·t/GSD = 5·0,001/0,005 = 1 điểm ảnh. Muốn dưới 0,5 px thì phơi ≤ 0,5 ms hoặc bay chậm hơn.'],
  ['opt_comp', 'Camera sự kiện hoạt động thế nào?', 'Mỗi điểm ảnh tự phát «sự kiện» khi logarit độ sáng thay đổi vượt ngưỡng, không chụp theo khung → độ trễ micro giây, dải động rất rộng, không nhoè chuyển động.']
];
K.forEach(function (k, i) { C.push({ id: 'opt' + (i + 1), t: 'opt', s: k[0], q: k[1], a: k[2] }); });

})(window.KTT_DATA, window.KTT_CARDS);
