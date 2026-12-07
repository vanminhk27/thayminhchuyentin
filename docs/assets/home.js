const normalize=text=>text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const searchItems=[
  {title:"Album ảnh học sinh",note:"Lớp học · Tin học trẻ · KHKT · Dự án AI",keywords:"album anh hoc sinh hinh anh lop hoc ky niem hoat dong cuoc thi",target:"album-hoc-sinh.html"},
  {title:"Lập trình Scratch Tiểu học",note:"9 Level · Tin học trẻ Bảng A, D1",keywords:"scratch tieu hoc tin hoc tre sang tao bang a d1",target:"hoc-scratch-cho-hoc-sinh-tieu-hoc.html"},
  {title:"Dạy lập trình tại Vũng Tàu",note:"Học tại Rạch Dừa",keywords:"lop hoc gia su tin hoc lap trinh vung tau rach dua binh gia",target:"day-lap-trinh-vung-tau.html"},
  {title:"Học lập trình online",note:"Dạy trực tuyến toàn quốc",keywords:"hoc lap trinh online truc tuyen cho hoc sinh c++ python",target:"hoc-lap-trinh-online-cho-hoc-sinh.html"},
  {title:"Lập trình Python cho học sinh",note:"Cơ bản · Thuật toán · Ứng dụng",keywords:"python thuat toan ung dung hsg tin hoc tre pygame tkinter",target:"hoc-python-cho-hoc-sinh.html"},
  {title:"Lập trình AI cho học sinh",note:"Teachable Machine · OpenCV · MediaPipe",keywords:"lap trinh ai tri tue nhan tao opencv mediapipe tensorflow colab sang tao ai",target:"hoc-lap-trinh-ai-cho-hoc-sinh.html"},
  {title:"Python AI & Hệ thống nhúng D2, D3",note:"Raspberry Pi · Arduino · ESP32",keywords:"python ung dung ai xu ly anh thi giac may tinh raspberry pi arduino esp32 he thong nhung iot san pham tin hoc tre d2 d3",target:"python-ai-he-thong-nhung-tin-hoc-tre-d2-d3.html"},
  {title:"Luyện thi Khoa học kỹ thuật (KHKT)",note:"Nghiên cứu KHKT · Sáng tạo AI · STEM",keywords:"luyen thi khoa hoc ky thuat khkt nghien cuu khoa hoc sang tao thanh thieu nien stem",target:"luyen-thi-khoa-hoc-ky-thuat.html"},
  {title:"Lập trình Website & Bảo mật Web",note:"8 Level · HTML/CSS/JS · Django",keywords:"lap trinh web website wordpress html css javascript bootstrap django bao mat web",target:"hoc-lap-trinh-web-cho-hoc-sinh.html"},
  {title:"HSG & Chuyên Tin",note:"Luyện thi C/C++ & thuật toán",keywords:"hsg hoc sinh gioi chuyen tin lop 10 c c++",target:"luyen-thi-hoc-sinh-gioi-tin-hoc.html"},
  {title:"Luyện thi Tin học trẻ",note:"Bảng A, B, C & D1, D2, D3",keywords:"luyen thi tin hoc tre bang a b c d1 d2 d3 lap trinh san pham sang tao",target:"luyen-thi-tin-hoc-tre.html"},
  {title:"Olympic Tin học & HKICO",note:"Tư duy tính toán & thi đấu",keywords:"olympic hkico quoc te",target:"luyen-thi-olympic-tin-hoc.html"},
  {title:"Lập trình C/C++ & Thuật toán",note:"34 chuyên đề · Luyện Code",keywords:"hoc c c++ cpp thuat toan cho hoc sinh",target:"hoc-cpp-thuat-toan-cho-hoc-sinh.html"},
  {title:"AI Gợi Ý Giải Code",note:"Trợ giảng AI Python & C++",keywords:"ai goi y giai code tro giang tim loi code python c++",target:"ai-goi-y-code.html"},
  {title:"Thành tích học sinh",note:"Tuyển sinh chuyên, Tin học trẻ & Sáng tạo AI 2026",keywords:"thanh tich hoc sinh giai thuong chuyen tin chuyen toan sang tao ai tran kien van pham nhat minh khoi nguyen tat danh mai ba phuc ngo dinh hoang nhat",target:"#achievements"},
  {title:"Kho bài tập",note:"Luyện Code TMCT",keywords:"bai tap luyen code c++ python",target:"https://luyencode.net/organization/tmct"},
  {title:"Lộ trình luyện thi chuyên Tin",note:"Bài viết",keywords:"luyen thi chuyen tin c++ thuat toan lop 10",target:"luyen-thi-chuyen-tin.html"},
  {title:"Luyện thi Tin học trẻ",note:"Bài viết",keywords:"tin hoc tre lap trinh thuat toan",target:"luyen-thi-tin-hoc-tre.html"},
  {title:"Học C++ và thuật toán",note:"Bài viết",keywords:"hoc c++ thuat toan cho hoc sinh",target:"hoc-cpp-thuat-toan-cho-hoc-sinh.html"},
  {title:"Tư vấn qua Zalo",note:"Liên hệ",keywords:"tu van lien he zalo so dien thoai",target:"#contact"}
];
const searchForm=document.getElementById("siteSearch"),searchInput=document.getElementById("searchInput"),searchResults=document.getElementById("searchResults");
function getMatches(value){const query=normalize(value);return query?searchItems.filter(item=>normalize(item.title+" "+item.keywords).includes(query)).slice(0,6):[]}
function renderSearch(){const matches=getMatches(searchInput.value);searchResults.textContent="";if(!searchInput.value.trim()){searchResults.classList.remove("open");return}if(!matches.length){const empty=document.createElement("div");empty.className="searchEmpty";empty.textContent="Chưa tìm thấy. Thử: C++, Tin học trẻ, thành tích...";searchResults.appendChild(empty)}else matches.forEach(item=>{const link=document.createElement("a");link.className="searchResult";link.href=item.target;if(item.target.startsWith("http")){link.target="_blank";link.rel="noopener noreferrer"}const title=document.createElement("span");title.textContent=item.title;const note=document.createElement("small");note.textContent=item.note;link.append(title,note);searchResults.appendChild(link)});searchResults.classList.add("open")}
searchInput.addEventListener("input",renderSearch);searchInput.addEventListener("focus",renderSearch);searchForm.addEventListener("submit",event=>{event.preventDefault();const first=getMatches(searchInput.value)[0];if(first){if(first.target.startsWith("http"))window.open(first.target,"_blank","noopener,noreferrer");else window.location.href=first.target}});document.addEventListener("click",event=>{if(!event.target.closest(".searchWrap"))searchResults.classList.remove("open")});
const menuToggle=document.getElementById("menuToggle"),mainNav=document.getElementById("mainNav");function closeMenu(){mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";document.body.classList.remove("menu-open")}menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"✕":"☰";document.body.classList.toggle("menu-open",open)});mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));window.addEventListener("resize",()=>{if(innerWidth>920)closeMenu()});
const sections=[...document.querySelectorAll("main section[id]")],navLinks=[...mainNav.querySelectorAll("a[href^='#']")];const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id))}),{rootMargin:"-25% 0px -65% 0px"});sections.forEach(section=>observer.observe(section));


/* Student achievement carousel: progressive enhancement with optional autoplay. */
(() => {
  const track = document.getElementById("awardTrack");
  const controls = document.querySelector(".awardControls");
  const prev = document.getElementById("awardPrev");
  const next = document.getElementById("awardNext");
  const pause = document.getElementById("awardPause");
  if (!track || !controls || !prev || !next || !pause || track.children.length < 2) return;

  const region = track.closest("section") || track;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let stopped = reduced.matches;
  let hovered = false;
  let focused = false;
  let visible = false;
  let lastInteraction = 0;

  track.classList.add("is-carousel");
  track.setAttribute("aria-keyshortcuts", "ArrowLeft ArrowRight Home End");
  controls.hidden = false;
  [prev, next, pause].forEach(button => button.setAttribute("aria-controls", track.id));

  const sync = () => {
    pause.textContent = stopped ? "Tiếp tục" : "Tạm dừng";
    pause.setAttribute("aria-pressed", String(stopped));
    pause.setAttribute("aria-label", stopped ? "Tiếp tục trình chiếu thành tích" : "Tạm dừng trình chiếu thành tích");
  };
  const interacted = () => { lastInteraction = Date.now(); };
  const scrollTo = (left, wrap = false) => track.scrollTo({
    left,
    behavior: reduced.matches || wrap ? "auto" : "smooth"
  });
  const move = direction => {
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const stride = track.children[1].offsetLeft - track.children[0].offsetLeft;
    if (max < 2 || stride <= 0) return;
    const wrap = direction > 0 ? track.scrollLeft >= max - 3 : track.scrollLeft <= 3;
    const target = wrap ? (direction > 0 ? 0 : max) : track.scrollLeft + direction * stride;
    scrollTo(Math.max(0, Math.min(max, target)), wrap);
  };

  prev.addEventListener("click", () => { interacted(); move(-1); });
  next.addEventListener("click", () => { interacted(); move(1); });
  pause.addEventListener("click", () => { stopped = !stopped; interacted(); sync(); });
  track.addEventListener("keydown", event => {
    if (event.target !== track || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    interacted();
    if (event.key === "Home") scrollTo(0);
    else if (event.key === "End") scrollTo(track.scrollWidth - track.clientWidth);
    else move(event.key === "ArrowLeft" ? -1 : 1);
  });
  // Touch pointers do not have a persistent hover state after a swipe.
  region.addEventListener("pointerenter", event => { if (event.pointerType !== "touch") hovered = true; });
  region.addEventListener("pointerleave", () => { hovered = false; });
  track.addEventListener("pointerdown", interacted, { passive: true });
  track.addEventListener("touchend", interacted, { passive: true });
  track.addEventListener("wheel", interacted, { passive: true });
  region.addEventListener("focusin", () => { focused = true; });
  region.addEventListener("focusout", event => {
    focused = region.contains(event.relatedTarget);
    interacted();
  });
  document.addEventListener("visibilitychange", interacted);
  if (reduced.addEventListener) reduced.addEventListener("change", () => {
    if (reduced.matches) { stopped = true; sync(); }
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
    }, { threshold: 0.15 }).observe(track);
  } else visible = true;

  sync();
  setInterval(() => {
    if (!stopped && !hovered && !focused && visible && !document.hidden && Date.now() - lastInteraction > 6000) move(1);
  }, 4500);
})();

/* One-shot entry motion. Content stays visible until its optional animation starts. */
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches || !("IntersectionObserver" in window)) return;
  const targets = [...document.querySelectorAll(
    ".focusCard, .benefit, .aboutVisual, .aboutText, .sectionTitle, .programCard, " +
    ".embeddedCopy, .embeddedFlow, .pathstep, .featuredAwardWrap, .practiceIntro, .curriculumGroup, " +
    ".knowledgeCard, .contactInfo, .hotbox, #footerLocation"
  )];
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
  targets.forEach((target, index) => {
    target.classList.add("reveal-ready");
    target.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
    reveal.observe(target);
  });
  if (reduced.addEventListener) reduced.addEventListener("change", () => {
    if (!reduced.matches) return;
    reveal.disconnect();
    targets.forEach(target => target.classList.remove("reveal-ready", "is-revealed"));
  });
})();
