import type {
  CircuitSkillItem,
  ContactChannelItem,
  EducationMilestone,
  GuestbookComment,
  Language,
  ProjectItem,
} from '../types/portfolio';

export const profileData = {
  brandFirst: 'Hải',
  brandSecond: 'Đăng',
  firstName: 'LÊ HẢI',
  lastName: 'ĐĂNG',
  fullName: 'Lê Hải Đăng',
  roleBadge: 'CREATIVE WEB DEVELOPER',
  avatarPath: '/avatar-lehaidang.jpg',
  cvPath: '/CV-Le-Hai-Dang.pdf',
  location: {
    vi: 'Việt Nam • Làm việc & Cộng tác Online',
    en: 'Vietnam • Remote Collaboration',
  },
  timezoneLabel: 'GMT+7',
  email: 'lehaidang16032006@gmail.com',
  zaloPhone: '0395 095 780',
  githubUrl: 'https://github.com/haidang1603',
  availability: {
    vi: 'Sẵn sàng cho các dự án & cơ hội mới',
    en: 'Open to new opportunities & builds',
  },
  heroTagline: {
    vi: 'Lập trình viên Web tập trung vào trải nghiệm người dùng hiện đại, giao diện tương tác 3D WebGL mượt mà chuẩn 60FPS và mã nguồn TypeScript sạch sẽ.',
    en: 'Web developer focused on modern user experiences, silky 60FPS interactive 3D WebGL interfaces, and clean TypeScript codebases.',
  },
  aboutSubtitle: {
    vi: 'Biến ý tưởng thành trải nghiệm Web sống động',
    en: 'Turning ideas into living Web experiences',
  },
  aboutParagraphs: {
    vi: [
      'Xin chào! Mình là Lê Hải Đăng — một lập trình viên Web đam mê xây dựng các sản phẩm số kết hợp giữa kỹ thuật Frontend vững chắc và tư duy thẩm mỹ tương tác.',
      'Mình làm việc chủ yếu với hệ sinh thái React, TypeScript, Tailwind CSS và Three.js / React Three Fiber để tạo ra những giao diện vừa nhanh, nhẹ, chuẩn Responsive trên mọi màn hình, vừa có chiều sâu thị giác nổi bật.',
      'Ngoài việc tối ưu tốc độ tải trang và hiệu năng chuyển động 60FPS, mình luôn chú trọng tổ chức code mạch lạc, dễ bảo trì và triển khai chỉn chu trên Vercel hoặc Cloudflare.',
    ],
    en: [
      'Hi! I am Le Hai Dang — a Web Developer passionate about building digital products that blend solid Frontend engineering with interactive visual craft.',
      'I work primarily with React, TypeScript, Tailwind CSS, and Three.js / React Three Fiber to create responsive interfaces that load fast and stand out visually across every screen.',
      'Beyond optimizing page speed and 60FPS motion, I focus on clean, maintainable architecture and smooth production deployments on Vercel and Cloudflare.',
    ],
  },
};

export const navItems: { id: string; label: Record<Language, string> }[] = [
  { id: 'home', label: { vi: 'Home', en: 'Home' } },
  { id: 'about', label: { vi: 'About', en: 'About' } },
  { id: 'skills', label: { vi: 'Skills', en: 'Skills' } },
  { id: 'projects', label: { vi: 'Projects', en: 'Projects' } },
  { id: 'contact', label: { vi: 'Contact', en: 'Contact' } },
];

export const preloaderBadges = [
  { label: 'React', color: '#38BDF8', rot: '-12deg', x: '-36%', y: '-28%' },
  { label: 'TS', color: '#60A5FA', rot: '10deg', x: '34%', y: '-24%' },
  { label: 'Three', color: '#38BDF8', rot: '-8deg', x: '-42%', y: '18%' },
  { label: 'Vite', color: '#818CF8', rot: '14deg', x: '40%', y: '16%' },
  { label: 'CSS', color: '#3B82F6', rot: '-6deg', x: '-16%', y: '36%' },
  { label: 'WebGL', color: '#38BDF8', rot: '8deg', x: '20%', y: '34%' },
];

export const educationMilestones: EducationMilestone[] = [
  {
    id: 'web-architecture',
    title: {
      vi: 'React, TypeScript & Hệ thống giao diện hiện đại',
      en: 'React, TypeScript & Modern UI Architecture',
    },
    institution: 'Frontend Engineering & UI Craft',
    period: { vi: 'Nền tảng cốt lõi', en: 'Core Foundation' },
    badge: { vi: 'Web Architecture', en: 'Web Architecture' },
    description: {
      vi: 'Xây dựng ứng dụng Web có cấu trúc component tách biệt, responsive mượt mà trên Mobile/Desktop, tối ưu SEO, OpenGraph và hiệu năng tải trang.',
      en: 'Building modular component architectures with seamless Mobile/Desktop responsiveness, SEO metadata, OpenGraph, and fast initial loads.',
    },
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    id: 'interactive-3d',
    title: {
      vi: 'Đồ họa WebGL 60FPS & Hiệu ứng tương tác vật lý',
      en: '60FPS WebGL Graphics & Interactive Physics',
    },
    institution: 'Creative WebGL & Motion',
    period: { vi: 'Chuyên sâu tương tác', en: 'Interactive Craft' },
    badge: { vi: '3D & Motion', en: '3D & Motion' },
    description: {
      vi: 'Ứng dụng Three.js, React Three Fiber, vật lý con lắc thời gian thực và Framer Motion để tạo trải nghiệm Web giàu tính tương tác mà vẫn nhẹ mượt.',
      en: 'Leveraging Three.js, React Three Fiber, real-time spring physics, and Framer Motion to craft engaging yet lightweight Web experiences.',
    },
    tags: ['Three.js', 'React Three Fiber', 'Framer Motion', 'Vercel Edge'],
  },
];

export const circuitSkills: CircuitSkillItem[] = [
  {
    id: 'react-next',
    name: 'React / Next.js',
    subtitle: { vi: 'Frontend Core', en: 'Frontend Core' },
    side: 'left',
    iconText: 'Re',
    accentColor: '#38BDF8',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    subtitle: { vi: 'Strict Type Safety', en: 'Strict Type Safety' },
    side: 'left',
    iconText: 'TS',
    accentColor: '#60A5FA',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    subtitle: { vi: 'Design System & UI', en: 'Design System & UI' },
    side: 'left',
    iconText: 'TW',
    accentColor: '#38BDF8',
  },
  {
    id: 'three-webgl',
    name: 'Three.js / WebGL',
    subtitle: { vi: 'Interactive 3D 60FPS', en: 'Interactive 3D 60FPS' },
    side: 'left',
    iconText: '3D',
    accentColor: '#818CF8',
  },
  {
    id: 'html-css-js',
    name: 'HTML5 / CSS3 / JS',
    subtitle: { vi: 'Web Fundamentals', en: 'Web Fundamentals' },
    side: 'right',
    iconText: 'JS',
    accentColor: '#38BDF8',
  },
  {
    id: 'framer-lenis',
    name: 'Framer Motion',
    subtitle: { vi: 'Animation & Scroll', en: 'Animation & Scroll' },
    side: 'right',
    iconText: 'FX',
    accentColor: '#60A5FA',
  },
  {
    id: 'vite-git',
    name: 'Vite & Git / GitHub',
    subtitle: { vi: 'Build & Version Control', en: 'Build & Version Control' },
    side: 'right',
    iconText: 'Git',
    accentColor: '#3B82F6',
  },
  {
    id: 'vercel-cf',
    name: 'Vercel / Cloudflare',
    subtitle: { vi: 'Deploy, SEO & HTTPS', en: 'Deploy, SEO & HTTPS' },
    side: 'right',
    iconText: 'Ops',
    accentColor: '#38BDF8',
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'hanzigo-pro',
    title: 'HanziGo PRO',
    year: '2026',
    role: { vi: 'Web Application', en: 'Web Application' },
    summary: {
      vi: 'Website học tiếng Trung tương tác với giao diện hiện đại, tối ưu trải nghiệm học từ vựng và ghi nhớ chữ Hán lâu hơn.',
      en: 'Interactive Chinese learning web application designed for faster vocabulary mastery and character retention.',
    },
    tags: ['React', 'TypeScript', 'Responsive UI', 'Vercel'],
    accentColor: '#38BDF8',
    secondaryColor: '#3B82F6',
    mockupVariant: 'spatial-analytics',
    previewImage: '/portfolio/web-hanzigo.png',
    liveUrl: 'https://hanzigo.io.vn',
    sourceUrl: 'https://github.com/haidang1603',
    highlightMetric: {
      value: 'LIVE WEB',
      label: { vi: 'hanzigo.io.vn', en: 'hanzigo.io.vn' },
    },
    caseStudy: {
      problem: {
        vi: 'Người học tiếng Trung cần một trang web trực quan, tải nhanh trên điện thoại và có cấu trúc luyện tập rõ ràng thay vì tài liệu rời rạc.',
        en: 'Chinese learners needed a fast, mobile-friendly web platform with structured interactive study flows instead of scattered notes.',
      },
      solution: {
        vi: 'Thiết kế và phát triển website HanziGo PRO chuẩn Responsive, bố cục trực quan tập trung vào trải nghiệm luyện nhớ chữ Hán hiệu quả.',
        en: 'Designed and built HanziGo PRO with a clean responsive layout centered around intuitive character retention.',
      },
      solutionPoints: {
        vi: [
          'Hiển thị mượt mà trên điện thoại, tablet và máy tính.',
          'Tối ưu tốc độ tải trang, cấu trúc SEO & OpenGraph đầy đủ.',
          'Triển khai trực tuyến ổn định với tên miền riêng HTTPS.',
        ],
        en: [
          'Smooth responsive layout across mobile, tablet, and desktop.',
          'Fast page speed with complete SEO & OpenGraph configuration.',
          'Deployed live on custom domain with HTTPS security.',
        ],
      },
      architecture: ['React', 'TypeScript', 'Responsive UI', 'SEO & HTTPS'],
      impact: [
        { value: 'Live', label: { vi: 'Đang chạy tại hanzigo.io.vn', en: 'Live at hanzigo.io.vn' } },
        { value: '<1.2s', label: { vi: 'Tốc độ tải trang nhanh', en: 'Fast initial load' } },
        { value: '100%', label: { vi: 'Tương thích Mobile/Desktop', en: 'Responsive across devices' } },
      ],
    },
  },
  {
    id: 'happy-birthday-lam',
    title: 'Happy Birthday Lâm',
    year: '2026',
    role: { vi: 'Interactive Web Experience', en: 'Interactive Web Experience' },
    summary: {
      vi: 'Trang web kỷ niệm tương tác mang thông điệp "Có một vì sao đặc biệt đang tỏa sáng hôm nay" với hiệu ứng ánh sáng và chuyển động mượt mà.',
      en: 'Interactive personalized celebration website featuring atmospheric starlight animations and smooth mobile transitions.',
    },
    tags: ['React', 'Motion FX', 'Mobile First', 'Vercel'],
    accentColor: '#60A5FA',
    secondaryColor: '#818CF8',
    mockupVariant: 'media-uploader',
    previewImage: '/portfolio/web-happybirthday-lam.png',
    liveUrl: 'https://happybithdaylam.vercel.app/',
    sourceUrl: 'https://github.com/haidang1603',
    highlightMetric: {
      value: '60FPS',
      label: { vi: 'happybithdaylam.vercel.app', en: 'happybithdaylam.vercel.app' },
    },
    caseStudy: {
      problem: {
        vi: 'Tạo một trải nghiệm web kỷ niệm độc đáo, giàu cảm xúc và mở được mượt mà ngay trên trình duyệt điện thoại bằng một đường link riêng.',
        en: 'Create a memorable, emotional interactive web experience accessible instantly on mobile browsers via a dedicated link.',
      },
      solution: {
        vi: 'Xây dựng microsite tương tác cá nhân hóa câu chuyện, hình ảnh và hiệu ứng chuyển động mượt mà chuẩn 60FPS.',
        en: 'Crafted an interactive microsite with bespoke visual storytelling and silky 60FPS animations.',
      },
      solutionPoints: {
        vi: [
          'Thiết kế giao diện riêng theo câu chuyện và không gian ánh sao.',
          'Tối ưu hiệu ứng mượt mà không giật lag trên trình duyệt di động.',
          'Xuất bản trực tuyến trên Vercel để chia sẻ nhanh qua đường dẫn.',
        ],
        en: [
          'Custom starlight visual direction tailored to the narrative.',
          'Smooth mobile-browser animations without frame drops.',
          'Instant Vercel deployment ready to share via link.',
        ],
      },
      architecture: ['React', 'Custom Motion FX', 'Mobile First', 'Vercel Edge'],
      impact: [
        { value: 'Live', label: { vi: 'happybithdaylam.vercel.app', en: 'happybithdaylam.vercel.app' } },
        { value: '60FPS', label: { vi: 'Hiệu ứng mượt mà', en: 'Silky 60FPS motion' } },
        { value: 'Mobile', label: { vi: 'Tối ưu trải nghiệm di động', en: 'Mobile-first experience' } },
      ],
    },
  },
];

export const contactChannels: ContactChannelItem[] = [
  {
    id: 'github',
    label: { vi: 'GitHub', en: 'GitHub' },
    value: 'github.com/haidang1603',
    subtitle: {
      vi: 'Mã nguồn các dự án Web & thử nghiệm 3D WebGL',
      en: 'Web project repositories & 3D WebGL experiments',
    },
    href: 'https://github.com/haidang1603',
  },
  {
    id: 'email',
    label: { vi: 'Email trực tiếp', en: 'Direct Email' },
    value: 'lehaidang16032006@gmail.com',
    subtitle: {
      vi: 'Nhấn để sao chép nhanh địa chỉ email liên hệ',
      en: 'Click to copy email address directly',
    },
    href: 'mailto:lehaidang16032006@gmail.com',
    copyable: true,
  },
  {
    id: 'facebook',
    label: { vi: 'Facebook', en: 'Facebook' },
    value: 'fb.com/hdang.1603',
    subtitle: {
      vi: 'Kết nối và trao đổi trực tiếp qua Facebook cá nhân',
      en: 'Connect and chat directly via Facebook',
    },
    href: 'https://www.facebook.com/hdang.1603',
  },
  {
    id: 'tiktok',
    label: { vi: 'TikTok', en: 'TikTok' },
    value: '@haidang.1603',
    subtitle: {
      vi: 'Chia sẻ các giao diện web và hiệu ứng tương tác',
      en: 'Sharing web builds and interactive UI clips',
    },
    href: 'https://www.tiktok.com/@haidang.1603',
  },
  {
    id: 'zalo',
    label: { vi: 'Zalo', en: 'Zalo' },
    value: '0395 095 780',
    subtitle: {
      vi: 'Liên hệ nhanh qua Zalo cá nhân',
      en: 'Quick direct chat on Zalo',
    },
    href: 'https://zalo.me/0395095780',
  },
];

export const initialGuestbookComments: GuestbookComment[] = [
  {
    id: 'cmt-1',
    name: 'Minh Khôi',
    message: 'Thẻ ID 3D kéo được khắp màn hình mượt thật sự, tông xanh dương nhìn rất hiện đại!',
    avatarType: 'initial',
    avatarValue: 'MK',
    createdAt: '11/12/2026',
    likes: 15,
  },
  {
    id: 'cmt-2',
    name: 'Tuấn Kiệt',
    message: 'Giao diện HanziGo PRO gọn đẹp mà chuyển sang portfolio 3D này nhìn xịn hẳn luôn.',
    avatarType: 'initial',
    avatarValue: 'TK',
    createdAt: '12/12/2026',
    likes: 11,
  },
  {
    id: 'cmt-3',
    name: 'Hoàng Long',
    message: 'Hiệu ứng sơ đồ mạch Tech Stack và thẻ 3D WebGL chạy 60FPS cực mượt trên máy mình.',
    avatarType: 'initial',
    avatarValue: 'HL',
    createdAt: '12/12/2026',
    likes: 9,
  },
];

export const uiCopy = {
  navbar: {
    liteOn: { vi: '3D Lite', en: '3D Lite' },
    liteOff: { vi: '3D Full', en: '3D Full' },
    liteTooltip: {
      vi: 'Bật/tắt chế độ 3D Lite tiết kiệm pin cho máy yếu',
      en: 'Toggle 3D Lite mode for low-power devices',
    },
    cmdHint: { vi: 'Tìm nhanh', en: 'Search' },
  },
  hero: {
    primaryCta: { vi: 'Xem Dự Án', en: 'View Projects' },
    secondaryCta: { vi: 'Liên Hệ', en: 'Contact Me' },
    downloadCv: { vi: 'Tải CV (PDF)', en: 'Download CV (PDF)' },
    dragHint: { vi: 'Kéo & thả thẻ ID 3D khắp màn hình', en: 'Drag & swing 3D ID card anywhere' },
    cursorDrag: { vi: 'Kéo thẻ ID', en: 'Drag ID Card' },
  },
  about: {
    eyebrow: { vi: '// 01 / ABOUT', en: '// 01 / ABOUT' },
    titleFirst: { vi: 'Về', en: 'About' },
    titleSecond: { vi: 'Hải Đăng', en: 'Hai Dang' },
    localTime: { vi: 'Giờ địa phương', en: 'Local Time' },
  },
  journey: {
    eyebrow: { vi: '// 02 / FOCUS', en: '// 02 / FOCUS' },
    titleFirst: { vi: 'Định Hướng', en: 'Engineering' },
    titleSecond: { vi: 'Phát Triển', en: 'Focus' },
  },
  skills: {
    eyebrow: { vi: '// MY SKILLS', en: '// MY SKILLS' },
    titleFirst: { vi: 'TECH', en: 'TECH' },
    titleSecond: { vi: 'STACK', en: 'STACK' },
  },
  projects: {
    eyebrow: { vi: '// 03 / WEB PROJECTS', en: '// 03 / WEB PROJECTS' },
    titleFirst: { vi: 'Dự Án', en: 'Web' },
    titleSecond: { vi: 'Nổi Bật', en: 'Projects' },
    subtitle: {
      vi: 'Hai sản phẩm Web tiêu biểu được thiết kế và hoàn thiện trực tiếp từ ý tưởng đến triển khai.',
      en: 'Two featured Web builds crafted and deployed from concept to production.',
    },
    liveDemo: { vi: 'Mở trang', en: 'Live Site' },
    sourceCode: { vi: 'GitHub', en: 'GitHub' },
    details: { vi: 'Chi tiết', en: 'Case Study' },
    cursorLabel: { vi: 'Xem chi tiết', en: 'View Details' },
    modal: {
      problem: { vi: '01. Bài toán đặt ra', en: '01. The Challenge' },
      solution: { vi: '02. Giải pháp & Kỹ thuật', en: '02. Technical Solution' },
      impact: { vi: '03. Kết quả đạt được', en: '03. Outcomes' },
      stack: { vi: 'Công nghệ sử dụng', en: 'Tech Stack' },
      prev: { vi: 'Dự án trước', en: 'Previous' },
      next: { vi: 'Dự án tiếp', en: 'Next' },
      close: { vi: 'Đóng', en: 'Close' },
    },
  },
  contact: {
    eyebrow: { vi: '// GET IN TOUCH', en: '// GET IN TOUCH' },
    titleFirst: { vi: 'Cùng', en: "Let's" },
    titleSecond: { vi: 'Kết Nối', en: 'Connect' },
    cardHeading: { vi: 'Kết nối với Lê Hải Đăng', en: 'Connect with Le Hai Dang' },
    copyAction: { vi: 'Sao chép', en: 'Copy' },
    copiedAction: { vi: 'Đã chép!', en: 'Copied!' },
    cursorCopy: { vi: 'Sao chép', en: 'Copy' },
  },
  guestbook: {
    titleFirst: { vi: 'Mở cuộc', en: 'Start a' },
    titleSecond: { vi: 'trò chuyện.', en: 'conversation.' },
    subtitle: {
      vi: 'Có điều gì muốn nhắn nhủ hoặc góp ý cho portfolio? Hãy để lại bình luận ngay bên dưới.',
      en: 'Have feedback or want to say hi? Drop a comment below.',
    },
    formHeader: { vi: 'VIẾT BÌNH LUẬN', en: 'WRITE A COMMENT' },
    listHeader: { vi: 'BÌNH LUẬN', en: 'COMMENTS' },
    nameLabel: { vi: 'Tên của bạn', en: 'Your Name' },
    namePlaceholder: { vi: 'Nhập tên của bạn...', en: 'Enter your name...' },
    commentLabel: { vi: 'Bình luận', en: 'Comment' },
    commentPlaceholder: {
      vi: 'Viết điều gì đó bạn muốn chia sẻ ở đây...',
      en: 'Write something you want to share here...',
    },
    avatarLabel: { vi: 'Ảnh đại diện', en: 'Profile Photo' },
    avatarOptional: { vi: '(tuỳ chọn)', en: '(optional)' },
    pickPhoto: { vi: 'Chọn ảnh', en: 'Choose photo' },
    removePhoto: { vi: 'Xoá ảnh', en: 'Clear' },
    submit: { vi: 'Gửi bình luận', en: 'Post comment' },
    errors: {
      name: { vi: 'Vui lòng nhập tên (tối thiểu 2 ký tự).', en: 'Please enter at least 2 characters.' },
      message: { vi: 'Nội dung cần tối thiểu 4 ký tự.', en: 'Please write at least 4 characters.' },
    },
    postedToast: { vi: 'Đã đăng bình luận!', en: 'Comment posted!' },
  },
  commandPalette: {
    placeholder: {
      vi: 'Tìm section, dự án web, copy email hoặc mở GitHub...',
      en: 'Search sections, web projects, copy email, or open GitHub...',
    },
    empty: { vi: 'Không tìm thấy kết quả phù hợp.', en: 'No matching commands found.' },
    groups: {
      navigation: { vi: 'Điều hướng nhanh', en: 'Navigation' },
      projects: { vi: 'Mở dự án', en: 'Open Project' },
      actions: { vi: 'Tác vụ nhanh', en: 'Quick Actions' },
    },
  },
  footer: {
    tagline: {
      vi: 'Creative Web Portfolio • React 19, TypeScript & Three.js WebGL',
      en: 'Creative Web Portfolio • React 19, TypeScript & Three.js WebGL',
    },
    backToTop: { vi: 'Lên đầu trang', en: 'Back to top' },
  },
};
