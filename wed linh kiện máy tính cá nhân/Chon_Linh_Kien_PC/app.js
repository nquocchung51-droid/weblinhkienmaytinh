(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const money = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' ₫';
  const tr = n => { const v = n / 1e6; return (Number.isInteger(v) ? String(v) : v.toFixed(1).replace('.', ',')) + ' triệu'; };
  const capLab = c => c >= 1000 ? (c / 1000) + ' TB' : c + ' GB';

  /* ================= DỮ LIỆU MẪU ================= */
  const cpu = (id,brand,name,price,socket,cores,threads,base,boost,l3,tdp,ram,igpu,perf,gaming) => ({id,cat:'cpu',brand,name,price,socket,cores,threads,base,boost,l3,tdp,ram,igpu,perf,gaming});
  const gpu = (id,brand,name,price,vram,vtype,tdp,psu,perf,creative) => ({id,cat:'gpu',brand,name,price,vram,vtype,tdp,psu,perf,creative});
  const ram = (id,brand,name,price,type,gb,kit,speed,cl) => ({id,cat:'ram',brand,name,price,type,gb,kit,speed,cl,lat:Math.round(cl*2000/speed*10)/10});
  const mb  = (id,brand,name,price,socket,chipset,ramType,form,slots,m2,wifi,tier) => ({id,cat:'mb',brand,name,price,socket,chipset,ramType,form,slots,m2,wifi,tier});
  const ssd = (id,brand,name,price,cap,iface,read,write) => ({id,cat:'ssd',brand,name,price,cap,iface,read,write});
  const hdd = (id,brand,name,price,cap,rpm,cache,speed) => ({id,cat:'hdd',brand,name,price,cap,rpm,cache,speed});
  const psu = (id,brand,name,price,watt,eff,modular,q) => ({id,cat:'psu',brand,name,price,watt,eff,modular,q});
  const pcase = (id,brand,name,price,form,panel,fans,gpuMax,tier) => ({id,cat:'case',brand,name,price,form,panel,fans,gpuMax,tier});

  const P = {
    cpu: [
      cpu('cpu-i3-12100','Intel','Intel Core i3-12100',2300000,'LGA1700',4,8,3.3,4.3,12,60,['DDR4','DDR5'],true,36,40),
      cpu('cpu-i5-12400f','Intel','Intel Core i5-12400F',3100000,'LGA1700',6,12,2.5,4.4,18,65,['DDR4','DDR5'],false,50,58),
      cpu('cpu-i5-14400f','Intel','Intel Core i5-14400F',4600000,'LGA1700',10,16,2.5,4.7,20,65,['DDR4','DDR5'],false,62,66),
      cpu('cpu-i7-14700k','Intel','Intel Core i7-14700K',11500000,'LGA1700',20,28,3.4,5.6,33,125,['DDR4','DDR5'],true,88,90),
      cpu('cpu-r5-5600','AMD','AMD Ryzen 5 5600',2400000,'AM4',6,12,3.5,4.4,32,65,['DDR4'],false,48,56),
      cpu('cpu-r7-5700x3d','AMD','AMD Ryzen 7 5700X3D',5200000,'AM4',8,16,3.0,4.1,96,105,['DDR4'],false,62,80),
      cpu('cpu-r5-7600','AMD','AMD Ryzen 5 7600',4900000,'AM5',6,12,3.8,5.1,32,65,['DDR5'],true,64,72),
      cpu('cpu-r5-8600g','AMD','AMD Ryzen 5 8600G',5600000,'AM5',6,12,4.3,5.0,16,65,['DDR5'],true,62,68),
      cpu('cpu-r7-7700','AMD','AMD Ryzen 7 7700',7200000,'AM5',8,16,3.8,5.3,32,65,['DDR5'],true,76,78),
      cpu('cpu-r7-7800x3d','AMD','AMD Ryzen 7 7800X3D',11500000,'AM5',8,16,4.2,5.0,96,120,['DDR5'],true,78,98),
      cpu('cpu-r9-7950x','AMD','AMD Ryzen 9 7950X',13500000,'AM5',16,32,4.5,5.7,64,170,['DDR5'],true,98,90)
    ],
    gpu: [
      gpu('gpu-rtx3050','NVIDIA','NVIDIA GeForce RTX 3050 6GB',3900000,6,'GDDR6',70,300,24,26),
      gpu('gpu-rx7600','AMD','AMD Radeon RX 7600 8GB',6800000,8,'GDDR6',165,550,38,34),
      gpu('gpu-rtx4060','NVIDIA','NVIDIA GeForce RTX 4060 8GB',8200000,8,'GDDR6',115,550,42,46),
      gpu('gpu-rtx5060','NVIDIA','NVIDIA GeForce RTX 5060 8GB',9500000,8,'GDDR7',145,550,48,52),
      gpu('gpu-rx9060xt','AMD','AMD Radeon RX 9060 XT 16GB',11500000,16,'GDDR6',160,600,52,46),
      gpu('gpu-rtx5060ti','NVIDIA','NVIDIA GeForce RTX 5060 Ti 16GB',13500000,16,'GDDR7',180,600,58,62),
      gpu('gpu-rtx5070','NVIDIA','NVIDIA GeForce RTX 5070 12GB',15500000,12,'GDDR7',250,650,70,74),
      gpu('gpu-rx9070xt','AMD','AMD Radeon RX 9070 XT 16GB',18500000,16,'GDDR6',304,750,78,68),
      gpu('gpu-rtx5070ti','NVIDIA','NVIDIA GeForce RTX 5070 Ti 16GB',22500000,16,'GDDR7',300,750,85,88),
      gpu('gpu-rtx5080','NVIDIA','NVIDIA GeForce RTX 5080 16GB',33000000,16,'GDDR7',360,850,93,95),
      gpu('gpu-rtx5090','NVIDIA','NVIDIA GeForce RTX 5090 32GB',75000000,32,'GDDR7',575,1000,100,100)
    ],
    ram: [
      ram('ram-kf-d4-16','Kingston','Kingston Fury Beast 16GB (2x8GB) DDR4-3200',1000000,'DDR4',16,'2x8GB',3200,16),
      ram('ram-cv-d4-32','Corsair','Corsair Vengeance LPX 32GB (2x16GB) DDR4-3200',1900000,'DDR4',32,'2x16GB',3200,16),
      ram('ram-gs-d4-32','G.Skill','G.Skill Ripjaws V 32GB (2x16GB) DDR4-3600',2200000,'DDR4',32,'2x16GB',3600,18),
      ram('ram-kf-d5-16','Kingston','Kingston Fury Beast 16GB (2x8GB) DDR5-5600',1700000,'DDR5',16,'2x8GB',5600,40),
      ram('ram-kf-d5-32','Kingston','Kingston Fury Beast 32GB (2x16GB) DDR5-6000',3000000,'DDR5',32,'2x16GB',6000,36),
      ram('ram-gs-d5-32','G.Skill','G.Skill Trident Z5 Neo RGB 32GB (2x16GB) DDR5-6000',3600000,'DDR5',32,'2x16GB',6000,30),
      ram('ram-cv-d5-64','Corsair','Corsair Vengeance 64GB (2x32GB) DDR5-6000',6800000,'DDR5',64,'2x32GB',6000,30)
    ],
    mb: [
      mb('mb-h610m-k','ASUS','ASUS PRIME H610M-K D4',1700000,'LGA1700','H610','DDR4','mATX',2,1,false,.1),
      mb('mb-b760m-e','MSI','MSI PRO B760M-E DDR4',2400000,'LGA1700','B760','DDR4','mATX',2,2,false,.3),
      mb('mb-b760m-mortar','MSI','MSI MAG B760M MORTAR WIFI',5000000,'LGA1700','B760','DDR5','mATX',4,2,true,.6),
      mb('mb-z790-tuf','ASUS','ASUS TUF GAMING Z790-PLUS WIFI',6900000,'LGA1700','Z790','DDR5','ATX',4,4,true,.8),
      mb('mb-b450m-hdv','ASRock','ASRock B450M-HDV R4.0',1500000,'AM4','B450','DDR4','mATX',2,1,false,.1),
      mb('mb-b550m-vdh','MSI','MSI B550M PRO-VDH WIFI',2600000,'AM4','B550','DDR4','mATX',4,1,true,.35),
      mb('mb-b550-aorus','Gigabyte','Gigabyte B550 AORUS ELITE V2',3400000,'AM4','B550','DDR4','ATX',4,2,false,.6),
      mb('mb-a620m','ASRock','ASRock A620M-HDV/M.2',2300000,'AM5','A620','DDR5','mATX',2,1,false,.15),
      mb('mb-b650m-a','MSI','MSI PRO B650M-A WIFI',3800000,'AM5','B650','DDR5','mATX',4,2,true,.4),
      mb('mb-b650-aorus','Gigabyte','Gigabyte B650 AORUS ELITE AX',5400000,'AM5','B650','DDR5','ATX',4,3,true,.65),
      mb('mb-x870e-strix','ASUS','ASUS ROG STRIX X870E-E GAMING WIFI',13500000,'AM5','X870E','DDR5','ATX',4,4,true,1)
    ],
    ssd: [
      ssd('ssd-nv2-500','Kingston','Kingston NV2 500GB',950000,500,'PCIe 4.0 x4',3500,2100),
      ssd('ssd-nv2-1t','Kingston','Kingston NV2 1TB',1600000,1000,'PCIe 4.0 x4',3500,2100),
      ssd('ssd-sn580-1t','Western Digital','WD Blue SN580 1TB',1900000,1000,'PCIe 4.0 x4',4150,4150),
      ssd('ssd-990pro-1t','Samsung','Samsung 990 Pro 1TB',2900000,1000,'PCIe 4.0 x4',7450,6900),
      ssd('ssd-990pro-2t','Samsung','Samsung 990 Pro 2TB',5000000,2000,'PCIe 4.0 x4',7450,6900),
      ssd('ssd-t500-2t','Crucial','Crucial T500 2TB',4800000,2000,'PCIe 4.0 x4',7400,7000),
      ssd('ssd-t705-2t','Crucial','Crucial T705 2TB',8500000,2000,'PCIe 5.0 x4',14500,12700)
    ],
    hdd: [
      hdd('hdd-wd-1t','Western Digital','WD Blue 1TB',1350000,1000,7200,64,150),
      hdd('hdd-p300-2t','Toshiba','Toshiba P300 2TB',1850000,2000,7200,64,190),
      hdd('hdd-bc-2t','Seagate','Seagate BarraCuda 2TB',1900000,2000,7200,256,220),
      hdd('hdd-wd-4t','Western Digital','WD Blue 4TB',2900000,4000,5400,256,180),
      hdd('hdd-iw-8t','Seagate','Seagate IronWolf 8TB',6200000,8000,7200,256,210)
    ],
    psu: [
      psu('psu-mwe550','Cooler Master','Cooler Master MWE 550 Bronze V2',1100000,550,'80+ Bronze','Không',.2),
      psu('psu-cv650','Corsair','Corsair CV650',1350000,650,'80+ Bronze','Không',.25),
      psu('psu-rm650e','Corsair','Corsair RM650e',2300000,650,'80+ Gold','Full modular',.6),
      psu('psu-rm750e','Corsair','Corsair RM750e',2800000,750,'80+ Gold','Full modular',.65),
      psu('psu-a850gl','MSI','MSI MAG A850GL PCIE5',3300000,850,'80+ Gold','Full modular',.75),
      psu('psu-rm1000x','Corsair','Corsair RM1000x',4900000,1000,'80+ Gold','Full modular',.9),
      psu('psu-hx1200','Corsair','Corsair HX1200',6500000,1200,'80+ Platinum','Full modular',1)
    ],
    case: [
      pcase('case-q300l','Cooler Master','Cooler Master MasterBox Q300L V2',1100000,'mATX','Mica trong suốt',1,360,.15),
      pcase('case-h5flow','NZXT','NZXT H5 Flow',2300000,'ATX','Kính cường lực',2,365,.55),
      pcase('case-4000d','Corsair','Corsair 4000D Airflow',2500000,'ATX','Kính cường lực',2,360,.6),
      pcase('case-lancool216','Lian Li','Lian Li Lancool 216',3200000,'ATX','Kính cường lực',3,392,.8),
      pcase('case-north','Fractal Design','Fractal Design North',4200000,'ATX','Kính cường lực',2,355,1)
    ]
  };
  const IGPU = {id:'igpu',cat:'gpu',brand:'Tích hợp',name:'Đồ họa tích hợp trong CPU',price:0,vram:0,vtype:'',tdp:0,psu:0,perf:8,creative:8};
  const BY = {igpu: IGPU};
  Object.keys(P).forEach(k => P[k].forEach(p => { BY[p.id] = p; }));

  const ORDER = ['cpu','gpu','ram','mb','ssd','hdd','psu','case'];
  const CATS = {cpu:'CPU',gpu:'GPU',ram:'RAM',mb:'Mainboard',ssd:'SSD',hdd:'HDD',psu:'PSU',case:'Case'};
  const HELP = {
    all:['Tất cả linh kiện','Xem mọi nhóm cùng lúc. Chọn một nhóm ở trên để lọc theo thông số riêng của nhóm đó.'],
    cpu:['CPU (bộ xử lý)','Là bộ não của máy, quyết định tốc độ xử lý chung. Hãy chú ý socket, vì CPU chỉ gắn được vào mainboard cùng socket.'],
    gpu:['GPU (card đồ họa)','Quyết định độ mượt khi chơi game, dựng phim và làm đồ họa. Xem dung lượng VRAM và công suất nguồn khuyến nghị.'],
    ram:['RAM (bộ nhớ trong)','Giúp máy mở nhiều ứng dụng cùng lúc. DDR4 và DDR5 không dùng lẫn được, nên phải khớp với mainboard.'],
    mb:['Mainboard (bo mạch chủ)','Nối mọi linh kiện với nhau. Socket và loại RAM trên mainboard quyết định bạn dùng được CPU và RAM nào.'],
    ssd:['SSD (ổ cứng thể rắn)','Là ổ lưu trữ chính, giúp mở máy và ứng dụng nhanh. Nên cài hệ điều hành và phần mềm lên SSD.'],
    hdd:['HDD (ổ cứng cơ)','Dung lượng lớn, giá rẻ trên mỗi GB, hợp để lưu ảnh, phim và dữ liệu ít dùng. Không nên cài hệ điều hành lên HDD.'],
    psu:['PSU (nguồn máy tính)','Cấp điện cho toàn bộ máy. Chọn công suất dư khoảng 20% so với nhu cầu và nên ưu tiên chuẩn 80+ Gold trở lên.'],
    case:['Case (vỏ máy)','Chứa và làm mát linh kiện. Kiểm tra case có hỗ trợ kích thước mainboard và chiều dài card đồ họa bạn chọn.']
  };

  /* ===== Quy đổi hiển thị ===== */
  const CHIPS = {
    cpu: p => [p.socket, p.cores+' nhân / '+p.threads+' luồng', 'đến '+p.boost.toFixed(1)+' GHz', p.tdp+' W'],
    gpu: p => p.id==='igpu' ? ['Dùng chung RAM hệ thống'] : [p.vram+' GB '+p.vtype, p.tdp+' W', 'Nguồn từ '+p.psu+' W'],
    ram: p => [p.type, p.gb+' GB', p.speed+' MT/s', 'CL'+p.cl],
    mb:  p => [p.socket, p.chipset, p.ramType, p.form],
    ssd: p => [capLab(p.cap), p.iface, 'Đọc '+p.read+' MB/s'],
    hdd: p => [capLab(p.cap), p.rpm+' vòng/phút', 'Bộ nhớ đệm '+p.cache+' MB'],
    psu: p => [p.watt+' W', p.eff, p.modular==='Không' ? 'Dây liền' : p.modular],
    case: p => [p.form==='ATX' ? 'ATX, mATX' : 'mATX', p.panel, p.fans+' quạt kèm']
  };
  const POWER = {
    cpu: p => (p.perf+p.gaming)/2,
    gpu: p => (p.perf+p.creative)/2,
    ram: p => Math.min(100, p.gb/64*100),
    mb:  p => p.tier*100,
    ssd: p => Math.min(100, p.read/14500*100),
    hdd: p => Math.min(100, p.speed/250*100),
    psu: p => Math.min(100, p.watt/1200*100),
    case: p => p.tier*100
  };
  const POWERLAB = {cpu:'Điểm hiệu năng',gpu:'Điểm hiệu năng',ram:'Dung lượng',mb:'Mức trang bị',ssd:'Tốc độ đọc',hdd:'Tốc độ đọc',psu:'Công suất',case:'Mức trang bị'};
  const VALUE = {
    cpu: {l:'Điểm trên mỗi triệu đồng', f:p => POWER.cpu(p)/(p.price/1e6)},
    gpu: {l:'Điểm trên mỗi triệu đồng', f:p => POWER.gpu(p)/(p.price/1e6)},
    ram: {l:'GB trên mỗi triệu đồng', f:p => p.gb/(p.price/1e6)},
    ssd: {l:'GB trên mỗi triệu đồng', f:p => p.cap/(p.price/1e6)},
    hdd: {l:'GB trên mỗi triệu đồng', f:p => p.cap/(p.price/1e6)},
    psu: {l:'W trên mỗi triệu đồng', f:p => p.watt/(p.price/1e6)}
  };
  const ROWS = {
    cpu: [
      {l:'Socket', g:p => p.socket},
      {l:'Nhân / luồng', g:p => p.cores+' / '+p.threads, n:p => p.threads, b:'hi'},
      {l:'Xung cơ bản', g:p => p.base.toFixed(1)+' GHz', n:p => p.base, b:'hi'},
      {l:'Xung tối đa', g:p => p.boost.toFixed(1)+' GHz', n:p => p.boost, b:'hi'},
      {l:'Bộ nhớ đệm L3', g:p => p.l3+' MB', n:p => p.l3, b:'hi'},
      {l:'TDP', g:p => p.tdp+' W', n:p => p.tdp, b:'lo'},
      {l:'RAM hỗ trợ', g:p => p.ram.join(' / ')},
      {l:'Đồ họa tích hợp', g:p => p.igpu ? 'Có' : 'Không'},
      {l:'Điểm đa nhiệm', g:p => p.perf, n:p => p.perf, b:'hi'},
      {l:'Điểm chơi game', g:p => p.gaming, n:p => p.gaming, b:'hi'}
    ],
    gpu: [
      {l:'Bộ nhớ', g:p => p.vram+' GB '+p.vtype, n:p => p.vram, b:'hi'},
      {l:'Điện năng tiêu thụ', g:p => p.tdp+' W', n:p => p.tdp, b:'lo'},
      {l:'Nguồn khuyến nghị', g:p => p.psu+' W', n:p => p.psu, b:'lo'},
      {l:'Điểm chơi game', g:p => p.perf, n:p => p.perf, b:'hi'},
      {l:'Điểm đồ họa, dựng phim', g:p => p.creative, n:p => p.creative, b:'hi'}
    ],
    ram: [
      {l:'Loại RAM', g:p => p.type},
      {l:'Dung lượng', g:p => p.gb+' GB', n:p => p.gb, b:'hi'},
      {l:'Bộ kit', g:p => p.kit},
      {l:'Tốc độ', g:p => p.speed+' MT/s', n:p => p.speed, b:'hi'},
      {l:'Độ trễ CAS', g:p => 'CL'+p.cl},
      {l:'Độ trễ thực', g:p => p.lat+' ns', n:p => p.lat, b:'lo'}
    ],
    mb: [
      {l:'Socket', g:p => p.socket},
      {l:'Chipset', g:p => p.chipset},
      {l:'Loại RAM', g:p => p.ramType},
      {l:'Kích thước', g:p => p.form},
      {l:'Khe RAM', g:p => p.slots, n:p => p.slots, b:'hi'},
      {l:'Khe M.2', g:p => p.m2, n:p => p.m2, b:'hi'},
      {l:'Wi-Fi tích hợp', g:p => p.wifi ? 'Có' : 'Không'}
    ],
    ssd: [
      {l:'Dung lượng', g:p => capLab(p.cap), n:p => p.cap, b:'hi'},
      {l:'Chuẩn kết nối', g:p => p.iface},
      {l:'Tốc độ đọc', g:p => p.read+' MB/s', n:p => p.read, b:'hi'},
      {l:'Tốc độ ghi', g:p => p.write+' MB/s', n:p => p.write, b:'hi'}
    ],
    hdd: [
      {l:'Dung lượng', g:p => capLab(p.cap), n:p => p.cap, b:'hi'},
      {l:'Tốc độ quay', g:p => p.rpm+' vòng/phút', n:p => p.rpm, b:'hi'},
      {l:'Bộ nhớ đệm', g:p => p.cache+' MB', n:p => p.cache, b:'hi'},
      {l:'Tốc độ đọc tối đa', g:p => p.speed+' MB/s', n:p => p.speed, b:'hi'}
    ],
    psu: [
      {l:'Công suất', g:p => p.watt+' W', n:p => p.watt, b:'hi'},
      {l:'Chuẩn hiệu suất', g:p => p.eff},
      {l:'Dây cáp', g:p => p.modular}
    ],
    case: [
      {l:'Mainboard hỗ trợ', g:p => p.form==='ATX' ? 'ATX, mATX' : 'mATX'},
      {l:'Mặt hông', g:p => p.panel},
      {l:'Quạt kèm theo', g:p => p.fans+' quạt', n:p => p.fans, b:'hi'},
      {l:'Chiều dài GPU tối đa', g:p => p.gpuMax+' mm', n:p => p.gpuMax, b:'hi'}
    ]
  };

  /* ================= TIỆN ÍCH GIAO DIỆN ================= */
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const goTo = id => {
    if (id === 'top') { window.scrollTo({top:0, behavior: reduce ? 'auto' : 'smooth'}); return; }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'start'});
  };
  let toastTimer = null;
  const toast = msg => {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2600);
  };

  /* ================= TRA CỨU ================= */
  const S = {cat:'cpu', q:'', brand:'', max:0, sort:'price-asc', limit:24};
  const allItems = () => ORDER.reduce((a, k) => a.concat(P[k]), []);
  const poolOf = cat => cat === 'all' ? allItems() : P[cat];

  function renderTabs() {
    const tabs = [['all','Tất cả',allItems().length]].concat(ORDER.map(k => [k, CATS[k], P[k].length]));
    $('#tabs').innerHTML = tabs.map(t => `<button type="button" class="tab" data-tab="${t[0]}" aria-pressed="${S.cat===t[0]}">${t[1]} <span class="n">${t[2]}</span></button>`).join('');
    const h = HELP[S.cat];
    $('#help').innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5CA8FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><p><b>${h[0]}.</b> ${h[1]}</p>`;
  }
  function renderBrandOptions() {
    const brands = [];
    poolOf(S.cat).forEach(p => { if (brands.indexOf(p.brand) < 0) brands.push(p.brand); });
    $('#fBrand').innerHTML = '<option value="">Tất cả hãng</option>' + brands.map(b => `<option value="${b}">${b}</option>`).join('');
    $('#fBrand').value = S.brand;
  }
  const PRODUCT_IMAGES = {
    cpuIntel: 'https://bizweb.dktcdn.net/100/446/400/products/cpu-intel-core-i5-12400f-1.jpg?v=1651905702190',
    cpuAMD: 'https://cdn11.bigcommerce.com/s-ms4wz8cgi2/images/stencil/1280x1280/products/33445/18265/CPUAMDR57600__72008.1680052871.jpg?c=1',
    gpu: 'https://www.incehesap.com/resim/urun/202509/68b942fbb13324.10402952_kmfiphjqoenlg.webp',
    ram: 'https://phucanhcdn.com/media/product/57333_ram_desktop_kingston_fury_beast_black_expo_64gb.jpg',
    mb: 'https://uniqservice.jo/storage/media/eWmV1xXhnwdqIim1pXkpZj7UgfPmAqWwSWNGmev8.png',
    ssd: 'https://images.samsung.com/kdp/goods/2022/09/21/287ad1ec-ecef-40e3-be01-51051ff65ccb.png',
    hdd: 'https://phucanhcdn.com/media/product/33744______c____ng_seagate_barracuda_2tb_7200rpm_sata3_256mb_5.jpg',
    psu: 'https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MMS_158309881/fee_786_587_png',
    case: 'https://cdn.dooca.store/34971/products/gallery-1-min-image_620x620%2Bfill_ffffff.png?v=1715617083&webp=0'
  };
  const IMAGE_LABELS = {cpu:'Ảnh tham khảo CPU',gpu:'Ảnh tham khảo card đồ họa',ram:'Ảnh tham khảo RAM',mb:'Ảnh tham khảo mainboard',ssd:'Ảnh tham khảo SSD',hdd:'Ảnh tham khảo HDD',psu:'Ảnh tham khảo bộ nguồn',case:'Ảnh tham khảo case'};
  function imageFor(p) {
    if (p.cat === 'cpu') return p.brand === 'Intel' ? PRODUCT_IMAGES.cpuIntel : PRODUCT_IMAGES.cpuAMD;
    return PRODUCT_IMAGES[p.cat];
  }
  function cardHtml(p) {
    const chips = CHIPS[p.cat](p).map(t => `<span class="chip">${t}</span>`).join('');
    const rows = ROWS[p.cat].map(r => `<div><dt>${r.l}</dt><dd>${r.g(p)}</dd></div>`).join('');
    const imageAlt = `${IMAGE_LABELS[p.cat]} — ${p.name}`;
    return `<article class="card glass lift">
      <div class="product-visual"><img src="${imageFor(p)}" alt="${imageAlt}" loading="lazy" decoding="async" onerror="this.closest('.product-visual').classList.add('image-failed');this.remove()"><span>ẢNH SẢN PHẨM THAM KHẢO</span></div>
      <div><div class="bt"><span>${p.brand}</span><em>${CATS[p.cat]}</em></div><h3>${p.name}</h3></div>
      <div class="chips">${chips}</div>
      <div class="pw"><span>${POWERLAB[p.cat]}</span><div class="bar"><i style="width:${Math.round(POWER[p.cat](p))}%"></i></div></div>
      <details><summary>Thông số chi tiết</summary><dl class="specs">${rows}</dl></details>
      <div class="cf"><span class="price">${money(p.price)}</span><button type="button" class="btn sm glassy" data-cmp="${p.id}" aria-pressed="false">+ So sánh</button></div>
    </article>`;
  }
  const valOf = p => VALUE[p.cat] ? VALUE[p.cat].f(p) : POWER[p.cat](p)/(p.price/1e6);
  function renderGrid() {
    const q = S.q.trim().toLowerCase();
    const list = poolOf(S.cat).filter(p => {
      if (S.brand && p.brand !== S.brand) return false;
      if (S.max && p.price > S.max) return false;
      if (q && p.name.toLowerCase().indexOf(q) < 0 && p.brand.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    list.sort((a, b) => {
      if (S.sort === 'price-asc') return a.price - b.price;
      if (S.sort === 'price-desc') return b.price - a.price;
      if (S.sort === 'power-desc') return POWER[b.cat](b) - POWER[a.cat](a);
      return valOf(b) - valOf(a);
    });
    const shown = list.slice(0, S.limit);
    $('#count').textContent = `Hiển thị ${shown.length} / ${list.length} linh kiện` + (S.cat === 'all' ? '' : ' nhóm ' + CATS[S.cat]);
    $('#grid').innerHTML = shown.length ? shown.map(cardHtml).join('') : '<div class="empty" style="grid-column:1/-1">Không có linh kiện nào khớp bộ lọc. Hãy bỏ bớt điều kiện hoặc nới mức giá.</div>';
    $('#more').hidden = list.length <= S.limit;
    syncCmpButtons();
  }
  function setSearch(q, cat) {
    S.q = q; S.cat = cat || 'all'; S.brand = ''; S.limit = 24;
    $('#q').value = q;
    renderTabs(); renderBrandOptions(); renderGrid();
  }

  /* ================= SO SÁNH ================= */
  let tray = ['gpu-rtx4060', 'gpu-rx7600', 'gpu-rtx5060'];
  let touched = false;
  function syncCmpButtons() {
    $$('[data-cmp]').forEach(b => {
      const on = tray.indexOf(b.getAttribute('data-cmp')) >= 0;
      b.setAttribute('aria-pressed', String(on));
      b.textContent = on ? '✓ Đã thêm' : '+ So sánh';
    });
    const nc = $('#navCount'); nc.textContent = tray.length; nc.hidden = tray.length === 0;
    const bar = $('#cbar');
    $('#cbarText').textContent = `Đang so sánh ${tray.length}/3 linh kiện`;
    bar.classList.toggle('on', touched && tray.length > 0);
  }
  function addToTray(id) {
    const p = BY[id]; if (!p) return;
    touched = true;
    const i = tray.indexOf(id);
    if (i >= 0) { tray.splice(i, 1); renderCompare(); return; }
    if (tray.length && BY[tray[0]].cat !== p.cat) {
      tray = [id]; toast('Đã chuyển sang so sánh nhóm ' + CATS[p.cat]);
    } else if (tray.length >= 3) {
      toast('Chỉ so sánh tối đa 3 linh kiện. Hãy bỏ bớt một món.'); return;
    } else tray.push(id);
    renderCompare();
  }
  const compatKey = p => (p.cat === 'cpu' || p.cat === 'mb') ? p.socket : p.cat === 'ram' ? p.type : null;
  function compareAround(id) {
    const p = BY[id]; if (!p || p.id === 'igpu') return;
    touched = true;
    const key = compatKey(p);
    const pool = P[p.cat].filter(x => x.id !== id);
    let same = key ? pool.filter(x => compatKey(x) === key) : pool;
    if (same.length < 2) same = pool;
    same = same.slice().sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price));
    tray = [id].concat(same.slice(0, 2).map(x => x.id));
    $('#cmpCat').value = p.cat; renderCmpSelects();
    renderCompare(); goTo('so-sanh');
  }
  function renderCmpSelects() {
    const cc = $('#cmpCat');
    if (!cc.options.length) cc.innerHTML = ORDER.map(k => `<option value="${k}">${CATS[k]}</option>`).join('');
    const cat = cc.value || 'gpu'; cc.value = cat;
    $('#cmpProd').innerHTML = P[cat].map(p => `<option value="${p.id}">${p.name} — ${money(p.price)}</option>`).join('');
  }
  const STRONG = {cpu:'Mạnh nhất',gpu:'Mạnh nhất',ram:'Dung lượng lớn nhất',mb:'Trang bị đầy đủ nhất',ssd:'Nhanh nhất',hdd:'Nhanh nhất',psu:'Công suất lớn nhất',case:'Trang bị đầy đủ nhất'};
  function renderCompare() {
    syncCmpButtons();
    $('#tray').innerHTML = tray.map(id => `<span class="tchip">${BY[id].name}<button type="button" data-rm="${id}" aria-label="Bỏ ${BY[id].name}">×</button></span>`).join('') || '<span class="legend">Chưa có linh kiện nào trong bảng so sánh.</span>';
    const out = $('#cmpOut');
    const items = tray.map(id => BY[id]);
    if (items.length < 2) {
      out.innerHTML = '<div class="empty glass" style="margin-top:16px">Chọn từ 2 đến 3 linh kiện cùng nhóm để xem bảng so sánh. Bạn có thể thêm ở khung phía trên hoặc bấm “+ So sánh” ở phần Tra cứu.</div>';
      return;
    }
    const cat = items[0].cat;
    const rows = ROWS[cat].slice();
    rows.push({l:'Giá tham khảo', g:p => money(p.price), n:p => p.price, b:'lo'});
    if (VALUE[cat]) rows.push({l:VALUE[cat].l, g:p => VALUE[cat].f(p).toFixed(1).replace('.', ','), n:p => VALUE[cat].f(p), b:'hi'});
    const head = '<tr><th scope="col"><span class="legend" style="margin:0">Thông số</span></th>' + items.map(p => `<th scope="col"><span class="bt">${p.brand}</span><span class="nm">${p.name}</span></th>`).join('') + '</tr>';
    const body = rows.map(r => {
      let best = [];
      if (r.n) {
        const vals = items.map(p => r.n(p));
        const tgt = r.b === 'lo' ? Math.min(...vals) : Math.max(...vals);
        if (!vals.every(v => v === vals[0])) vals.forEach((v, i) => { if (Math.abs(v - tgt) < 1e-9) best.push(i); });
      }
      return `<tr><th scope="row">${r.l}</th>` + items.map((p, i) => `<td${best.indexOf(i) >= 0 ? ' class="best"' : ''}>${r.g(p)}</td>`).join('') + '</tr>';
    }).join('');
    const strongest = items.slice().sort((a, b) => POWER[cat](b) - POWER[cat](a))[0];
    const cheapest = items.slice().sort((a, b) => a.price - b.price)[0];
    let verdict = `<ul class="verdict"><li class="glass"><span class="k">${STRONG[cat]}</span><span class="v">${strongest.name}</span></li><li class="glass"><span class="k">Rẻ nhất</span><span class="v">${cheapest.name}</span></li>`;
    if (VALUE[cat]) {
      const bv = items.slice().sort((a, b) => VALUE[cat].f(b) - VALUE[cat].f(a))[0];
      verdict += `<li class="glass"><span class="k">Đáng tiền nhất</span><span class="v">${bv.name}</span></li>`;
    }
    verdict += '</ul>';
    let warn = '';
    const keys = items.map(compatKey).filter(k => k);
    if (keys.length && !keys.every(k => k === keys[0])) {
      warn = `<p class="note">Các linh kiện này khác ${cat === 'ram' ? 'loại RAM' : 'socket'}, nên cần bo mạch chủ ${cat === 'ram' ? 'hỗ trợ đúng loại RAM' : 'tương ứng'}. Chúng không thay thế trực tiếp cho nhau.</p>`;
    }
    out.innerHTML = `<div class="tw glass"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>
      <p class="legend">Ô có dấu ✓ là giá trị tốt nhất ở dòng đó. Điểm hiệu năng là điểm tham khảo, chưa phải kết quả đo thực tế.</p>${verdict}${warn}`;
  }

  /* ================= TƯ VẤN ================= */
  const USES = {
    game: {label:'Chơi game', desc:'Từ game eSports đến game AAA', wc:.35, wg:.65, ck:'gaming', gk:'perf', minRam:16, minSsd:1000, igpu:false, thrift:0,
      why:'Chơi game phụ thuộc nhiều nhất vào card đồ họa, nên GPU được ưu tiên phần ngân sách lớn nhất.'},
    office: {label:'Văn phòng, học tập', desc:'Word, Excel, duyệt web, họp trực tuyến', wc:.75, wg:.1, ck:'perf', gk:'perf', minRam:16, minSsd:500, igpu:true, thrift:3.5,
      why:'Văn phòng cần CPU ổn định, RAM đủ rộng và SSD nhanh. Card rời thường không cần thiết nên ngân sách dồn vào phần còn lại.'},
    creative: {label:'Đồ họa, dựng phim', desc:'Photoshop, Premiere, Blender', wc:.5, wg:.5, ck:'perf', gk:'creative', minRam:32, minSsd:1000, igpu:false, thrift:0,
      why:'Dựng phim và đồ họa cần cả CPU nhiều nhân lẫn GPU mạnh, cùng tối thiểu 32 GB RAM để làm việc với tệp lớn.'},
    dev: {label:'Lập trình, học AI', desc:'IDE, máy ảo, Docker, mô hình nhỏ', wc:.65, wg:.35, ck:'perf', gk:'creative', minRam:32, minSsd:1000, igpu:true, thrift:1.5,
      why:'Biên dịch, máy ảo và container cần CPU nhiều luồng và nhiều RAM. GPU chỉ cần khi chạy mô hình học máy.'}
  };
  const needW = (c, g) => Math.max(450, g.psu, Math.ceil((c.tdp + g.tdp + 150) / 50) * 50);
  const minCaseFor = m => Math.min(...P.case.filter(c => m.form !== 'ATX' || c.form === 'ATX').map(c => c.price));
  const pickCase = (m, left) => {
    const ok = P.case.filter(c => m.form !== 'ATX' || c.form === 'ATX');
    const aff = ok.filter(c => c.price <= left).sort((a, b) => b.tier - a.tier);
    return aff[0] || ok.slice().sort((a, b) => a.price - b.price)[0];
  };
  function advise(useId, budget, brand, needHdd) {
    const u = USES[useId];
    const reserve = Math.max(800000, Math.round(budget * .04 / 100000) * 100000);
    const hd = needHdd ? BY[budget < 30e6 ? 'hdd-bc-2t' : 'hdd-wd-4t'] : null;
    const hddCost = hd ? hd.price : 0;
    let best = null, bestScore = -Infinity, cheap = null, cheapTotal = Infinity;
    P.cpu.forEach(c => {
      if (brand !== 'auto' && c.brand !== brand) return;
      const gpus = P.gpu.slice(); if (u.igpu && c.igpu) gpus.push(IGPU);
      P.mb.forEach(m => {
        if (m.socket !== c.socket || c.ram.indexOf(m.ramType) < 0) return;
        if (c.tdp >= 150 && m.tier < .6) return;
        if (c.tdp >= 105 && m.tier < .3) return;
        const mc = minCaseFor(m);
        const limit = budget - reserve - hddCost - mc;
        P.ram.forEach(r => {
          if (r.type !== m.ramType || r.gb < u.minRam) return;
          P.ssd.forEach(s => {
            if (s.cap < u.minSsd) return;
            const base = c.price + m.price + r.price + s.price;
            gpus.forEach(g => {
              const need = needW(c, g);
              P.psu.forEach(p => {
                if (p.watt < need) return;
                const total = base + g.price + p.price;
                if (total + mc < cheapTotal) { cheapTotal = total + mc; cheap = {c, m, r, s, g, p, need, core: total}; }
                if (total > limit) return;
                const score = u.wc * c[u.ck] + u.wg * g[u.gk] + 4 * m.tier + 3 * p.q
                  + 5 * Math.min(r.gb / (u.minRam * 2), 1) + 2 * Math.min(r.speed / 6000, 1)
                  + 4 * Math.min(s.cap / (u.minSsd * 2), 1) + 2 * Math.min(s.read / 7500, 1) - u.thrift * (total / 1e6);
                if (score > bestScore) { bestScore = score; best = {c, m, r, s, g, p, need, core: total}; }
              });
            });
          });
        });
      });
    });
    const finish = (x, ok) => {
      if (!x) return {ok:false, cfg:null, reserve};
      const left = budget - reserve - hddCost - x.core;
      const cs = ok ? pickCase(x.m, left) : pickCase(x.m, 0);
      return {ok, reserve, cfg: Object.assign({}, x, {cs, hdd: hd, total: x.core + cs.price + hddCost})};
    };
    return best ? finish(best, true) : finish(cheap, false);
  }
  const capOK = c => c >= 1000 ? (c / 1000) + ' TB' : c + ' GB';
  function configHtml(res, u, budget) {
    const cfg = res.cfg, reserve = res.reserve;
    if (!cfg) return '<div class="wb">Không tìm được cấu hình phù hợp với lựa chọn này. Hãy thử đổi hãng CPU sang “Tự động”.</div>';
    const parts = [['cpu', cfg.c], ['mb', cfg.m], ['ram', cfg.r], ['gpu', cfg.g], ['ssd', cfg.s]];
    if (cfg.hdd) parts.push(['hdd', cfg.hdd]);
    parts.push(['psu', cfg.p], ['case', cfg.cs]);
    const total = cfg.total;
    const rows = parts.map((x, i) => {
      const cat = x[0], p = x[1];
      const share = total ? Math.round(p.price / total * 100) : 0;
      return `<li class="part" style="animation-delay:${i * 0.05}s"><div><span class="pc">${CATS[cat]}</span><strong>${p.name}</strong><span class="ps">${CHIPS[cat](p).slice(0, 3).join(' · ')}</span></div>
        <div class="pp">${p.price ? money(p.price) : 'Đã gồm trong CPU'}</div>
        <div class="psh"><div class="bar"><i style="width:${share}%"></i></div><span class="mono">${share}%</span></div>
        ${p.id === 'igpu' ? '<span></span>' : `<button type="button" class="btn sm glassy" data-around="${p.id}">So sánh</button>`}</li>`;
    }).join('');
    const head = `<div class="ah"><div><p class="kick">${res.ok ? 'Cấu hình gợi ý' : 'Cấu hình rẻ nhất phù hợp'}</p><h3>${u.label} · ${tr(budget)}</h3></div>
      <div class="total"><span class="mono">${money(total)}</span><small>tổng linh kiện</small></div></div>`;
    const warn = res.ok ? '' : `<div class="wb">Ngân sách ${tr(budget)} chưa đủ cho nhu cầu này. Cấu hình rẻ nhất tương thích có giá khoảng ${tr(total + reserve)} (gồm khoản dự phòng cho tản nhiệt và phụ kiện). Hãy kéo ngân sách lên hoặc đổi nhu cầu.</div>`;
    const left = budget - total - reserve;
    const pm = Math.min(100, total / budget * 100), pr = Math.min(100 - pm, reserve / budget * 100), pl = Math.max(0, 100 - pm - pr);
    const split = res.ok ? `<div><div class="split" aria-hidden="true"><i class="s1" style="width:${pm}%"></i><i class="s2" style="width:${pr}%"></i><i class="s3" style="width:${pl}%"></i></div>
      <div class="sl"><span>Linh kiện <b>${money(total)}</b></span><span>Dự phòng tản nhiệt, phụ kiện <b>${money(reserve)}</b></span><span>Còn dư <b>${money(Math.max(0, left))}</b></span></div></div>` : '';
    const cs = Math.round(cfg.c.price / total * 100), gs = Math.round(cfg.g.price / total * 100);
    const checks = [
      `Socket ${cfg.c.socket}: CPU và mainboard khớp nhau`,
      `${cfg.m.ramType}: RAM, mainboard và CPU cùng hỗ trợ`,
      `Nguồn ${cfg.p.watt} W đáp ứng mức tối thiểu ${cfg.need} W`,
      `Case ${cfg.cs.name} hỗ trợ mainboard ${cfg.m.form}`,
      `RAM ${cfg.r.gb} GB đạt mức tối thiểu ${u.minRam} GB cho nhu cầu này`,
      `SSD ${capOK(cfg.s.cap)} đạt mức tối thiểu ${capOK(u.minSsd)}`
    ];
    if (cfg.g.id === 'igpu') checks.push('CPU có đồ họa tích hợp nên không cần card rời');
    const tips = [`${u.why} Trong cấu hình này CPU chiếm ${cs}% và card đồ họa chiếm ${gs}% chi phí linh kiện.`];
    if (cfg.c.tdp >= 120) tips.push(`CPU ${cfg.c.tdp} W tỏa nhiều nhiệt và không kèm tản. Hãy chọn tản tháp lớn hoặc tản nước 240 mm trở lên trong khoản dự phòng.`);
    if (cfg.g.id === 'igpu') tips.push('Khi cần chơi game hoặc dựng phim nặng, bạn có thể thêm card rời sau mà không phải đổi các linh kiện khác, nếu nguồn đủ công suất.');
    if (cfg.m.m2 < 2) tips.push(`Mainboard chỉ có ${cfg.m.m2} khe M.2, sẽ khó mở rộng thêm SSD sau này.`);
    if (res.ok && left > budget * .3) tips.push('Nhu cầu này không cần cấu hình mạnh hơn nữa. Phần ngân sách còn dư nên dành cho màn hình tốt, ghế, bàn phím hoặc bộ lưu điện.');
    tips.push('Giá chưa gồm tản nhiệt, màn hình và phụ kiện. Khoản dự phòng ở trên chỉ là ước tính.');
    return head + warn + `<ul class="parts">${rows}</ul>` + split
      + `<div><h4>Kiểm tra tương thích</h4><ul class="checks">${checks.map(c => `<li>${c}</li>`).join('')}</ul></div>`
      + `<div><h4>Vì sao chọn như vậy</h4><ul class="tips">${tips.map(t => `<li>${t}</li>`).join('')}</ul></div>`;
  }
  function renderAdvice() {
    const use = $('input[name=use]:checked').value;
    const budget = Number($('#budget').value) * 1e6;
    const brand = $('input[name=brand]:checked').value;
    $('#budgetOut').textContent = tr(budget);
    const res = advise(use, budget, brand, $('#needHdd').checked);
    $('#advOut').innerHTML = configHtml(res, USES[use], budget);
  }
  const PERSONAS = {
    student: {use:'office', budget:12, msg:'Gợi ý cho học sinh, sinh viên'},
    office:  {use:'office', budget:18, msg:'Gợi ý cho nhân viên văn phòng'},
    gamer:   {use:'game', budget:30, msg:'Gợi ý cho game thủ'},
    creator: {use:'creative', budget:45, msg:'Gợi ý cho người làm sáng tạo nội dung'}
  };
  function applyPersona(key) {
    if (key === 'upgrade') {
      setSearch('', 'ssd'); goTo('tra-cuu');
      toast('Nâng cấp SSD và RAM thường mang lại hiệu quả rõ nhất cho máy cũ');
      return;
    }
    const p = PERSONAS[key];
    const r = $(`input[name=use][value=${p.use}]`); if (r) r.checked = true;
    $('#budget').value = p.budget;
    renderAdvice(); goTo('tu-van'); toast(p.msg);
  }

  /* ================= FAQ ================= */
  const FAQ = [
    ['Nên chọn CPU Intel hay AMD?', 'Cả hai đều có sản phẩm tốt ở mọi tầm giá. Hãy so sánh theo điểm hiệu năng và giá trên từng nhu cầu cụ thể thay vì theo hãng. Lưu ý CPU chỉ chạy trên mainboard đúng socket: Intel đời 12 đến 14 dùng LGA1700, AMD Ryzen 7000 dùng AM5.'],
    ['RAM DDR4 và DDR5 khác nhau thế nào?', 'DDR5 có tốc độ cao hơn nhưng thường đắt hơn. Hai loại có khe cắm khác nhau nên không dùng lẫn được. Mainboard hỗ trợ loại nào thì bạn phải mua RAM loại đó.'],
    ['Máy của tôi cần bao nhiêu RAM?', 'Văn phòng và học tập thường đủ với 16 GB. Chơi game hiện nay nên có 16 đến 32 GB. Dựng phim, đồ họa, máy ảo và lập trình nên có từ 32 GB trở lên.'],
    ['Có cần mua card đồ họa rời không?', 'Nếu chỉ làm văn phòng, xem phim, học trực tuyến thì CPU có đồ họa tích hợp là đủ. Chơi game, dựng phim và làm đồ họa 3D cần card rời để máy chạy mượt.'],
    ['SSD và HDD khác nhau ra sao?', 'SSD nhanh hơn nhiều, giúp mở máy và ứng dụng gần như tức thì. HDD chậm hơn nhưng rẻ trên mỗi GB. Cách phổ biến là dùng SSD cho hệ điều hành, phần mềm và game, dùng HDD để lưu ảnh, phim và dữ liệu ít dùng.'],
    ['Nguồn bao nhiêu W là đủ?', 'Hãy lấy mức khuyến nghị của card đồ họa và cộng thêm công suất CPU cùng khoảng 150 W cho các linh kiện còn lại, rồi chọn nguồn dư khoảng 20%. Ưu tiên nguồn từ chuẩn 80+ Gold để chạy ổn định và tiết kiệm điện.'],
    ['Làm sao biết linh kiện có lắp vừa với nhau?', 'Có bốn điều cần khớp: socket giữa CPU và mainboard, loại RAM với mainboard, công suất nguồn với tổng điện năng, và kích thước mainboard với case. Phần Tư vấn của trang kiểm tra giúp bạn cả bốn điều này.'],
    ['Giá trên trang có chính xác không?', 'Thông số, điểm hiệu năng và giá trong trang này là dữ liệu mẫu để minh họa chức năng. Giá thực tế thay đổi theo cửa hàng và thời điểm, nên hãy kiểm tra lại trước khi mua.']
  ];
  function renderFaq() {
    $('#faqList').innerHTML = FAQ.map((f, i) => `<details class="glass rv" style="--d:${i * 0.04}s"${i === 0 ? ' open' : ''}><summary>${f[0]}<i aria-hidden="true"></i></summary><div class="ans">${f[1]}</div></details>`).join('');
  }

  /* ================= HERO ================= */
  function renderHero() {
    const res = advise('game', 25e6, 'auto', false);
    const c = res.cfg;
    const short = n => n.replace('NVIDIA GeForce ', '').replace('AMD Radeon ', '').replace('Intel Core ', '').replace('AMD Ryzen', 'Ryzen');
    $('#heroBuild').innerHTML = [['CPU', c.c], ['GPU', c.g], ['RAM', c.r], ['SSD', c.s]].map(x =>
      `<li><span class="k">${x[0]}</span><span class="n">${short(x[1].name)}</span><span class="p">${tr(x[1].price)}</span></li>`).join('');
    $('#heroTotal').textContent = tr(c.core);
    $('#heroCmp').innerHTML = ['gpu-rtx3050', 'gpu-rx7600', 'gpu-rtx4060', 'gpu-rtx5060'].map(id => {
      const p = BY[id];
      return `<div class="mrow"><div class="t"><span>${short(p.name)}</span><span>${tr(p.price)}</span></div><div class="bar"><i style="width:${Math.round(POWER.gpu(p))}%"></i></div></div>`;
    }).join('');
  }

  /* ================= KHỞI TẠO ================= */
  function init() {
    $('#useGrid').innerHTML = Object.keys(USES).map((k, i) =>
      `<label class="choice"><input type="radio" name="use" value="${k}"${i === 0 ? ' checked' : ''}><span class="box"><b>${USES[k].label}</b><small>${USES[k].desc}</small></span></label>`).join('');
    renderHero(); renderTabs(); renderBrandOptions(); renderGrid();
    renderCmpSelects(); renderCompare(); renderAdvice(); renderFaq();

    document.addEventListener('click', e => {
      const t = e.target.closest('[data-go],[data-tab],[data-cmp],[data-rm],[data-around],[data-q],[data-persona]');
      if (!t) return;
      if (t.hasAttribute('data-go')) {
        e.preventDefault(); goTo(t.getAttribute('data-go'));
        $('#nav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false');
      } else if (t.hasAttribute('data-tab')) {
        S.cat = t.getAttribute('data-tab'); S.brand = ''; S.limit = 24;
        renderTabs(); renderBrandOptions(); renderGrid();
      } else if (t.hasAttribute('data-cmp')) addToTray(t.getAttribute('data-cmp'));
      else if (t.hasAttribute('data-rm')) { const i = tray.indexOf(t.getAttribute('data-rm')); if (i >= 0) tray.splice(i, 1); touched = true; renderCompare(); }
      else if (t.hasAttribute('data-around')) compareAround(t.getAttribute('data-around'));
      else if (t.hasAttribute('data-q')) { setSearch(t.getAttribute('data-q'), 'all'); goTo('tra-cuu'); }
      else if (t.hasAttribute('data-persona')) applyPersona(t.getAttribute('data-persona'));
    });

    $('#heroSearch').addEventListener('submit', e => {
      e.preventDefault(); setSearch($('#heroQ').value, 'all'); goTo('tra-cuu');
    });
    $('#q').addEventListener('input', e => { S.q = e.target.value; S.limit = 24; renderGrid(); });
    $('#fBrand').addEventListener('change', e => { S.brand = e.target.value; S.limit = 24; renderGrid(); });
    $('#fMax').addEventListener('change', e => { S.max = Number(e.target.value); S.limit = 24; renderGrid(); });
    $('#fSort').addEventListener('change', e => { S.sort = e.target.value; renderGrid(); });
    $('#more').addEventListener('click', () => { S.limit += 24; renderGrid(); });
    $('#cmpCat').addEventListener('change', renderCmpSelects);
    $('#cmpAdd').addEventListener('click', () => {
      const id = $('#cmpProd').value;
      if (tray.indexOf(id) >= 0) { toast('Linh kiện này đã có trong bảng so sánh'); return; }
      addToTray(id);
    });
    $('#cmpClear').addEventListener('click', () => { tray = []; touched = true; renderCompare(); });
    $('#cbarGo').addEventListener('click', () => goTo('so-sanh'));
    $('#advForm').addEventListener('input', renderAdvice);
    $('#advForm').addEventListener('change', renderAdvice);

    /* Menu di động */
    $('#menuBtn').addEventListener('click', () => {
      const open = $('#nav').classList.toggle('open');
      $('#menuBtn').setAttribute('aria-expanded', String(open));
    });

    /* Thanh điều hướng đổi nền khi cuộn */
    const nav = $('#nav');
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
    onScroll(); window.addEventListener('scroll', onScroll, {passive: true});

    /* Đốm sáng kính theo con trỏ */
    document.addEventListener('pointermove', e => {
      const g = e.target.closest && e.target.closest('.glass');
      if (!g) return;
      const r = g.getBoundingClientRect();
      g.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      g.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, {passive: true});

    /* Hiện dần khi cuộn tới và tô sáng mục menu đang xem */
    const rv = $$('.rv');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }), {threshold: .08, rootMargin: '0px 0px -40px 0px'});
      rv.forEach(el => io.observe(el));
      const links = $$('.links a[data-go]');
      const so = new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('data-go') === en.target.id));
      }), {rootMargin: '-45% 0px -50% 0px'});
      ['tra-cuu', 'so-sanh', 'tu-van', 'loi-ich', 'faq'].forEach(id => { const s = document.getElementById(id); if (s) so.observe(s); });
      setTimeout(() => rv.forEach(el => el.classList.add('in')), 4000);
    } else rv.forEach(el => el.classList.add('in'));
  }
  init();
})();
