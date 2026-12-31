export type Lang = 'vi' | 'en'

export interface BlogPost {
  title: string
  excerpt: string
  image: string
  category: string
  date: string
  readTime: string
  tags: string[]
  slug: string
}

const shared = {
  name: { vi: 'Đỗ Văn Nam', en: 'Do Van Nam' },
  avatar: '/avatar.jpg',
  email: 'nam15sep2003@gmail.com',
  phone: '0961597093',
  birthday: '15/09/2003',
  social: {
    github: 'https://github.com/Do-Van-Nam',
    facebook: 'https://www.facebook.com/namdoo0/',
    portfolio: 'https://donam.vercel.app',
  },
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6386.969546024692!2d105.7895093765247!3d20.980907536273786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135accdd8a1ad71%3A0xa2f9b16036648187!2sPosts%20and%20Telecommunications%20Institute%20of%20Technology%20(PTIT)!5e0!3m2!1sen!2s!4v1773578920806!5m2!1sen!2s',
}

// Mức kỹ năng theo thang 5 chấm trong CV (x20 = %)
const skillLevels = [
  { name: 'Flutter', level: 80 },
  { name: 'State Management', level: 80 },
  { name: 'REST API Integration', level: 80 },
  { name: 'Firebase Services', level: 60 },
  { name: 'GIT', level: 60 },
  { name: 'Postman', level: 60 },
  { name: 'Figma', level: 40 },
  { name: 'HTML', level: 60 },
  { name: 'CSS', level: 40 },
  { name: 'Javascript', level: 60 },
  { name: 'NodeJS', level: 40 },
  { name: 'ExpressJS', level: 60 },
  { name: 'ReactJS', level: 60 },
  { name: 'MongoDB', level: 60 },
]

const skillTags = skillLevels.map((s) => s.name)

const links = {
  anhbeoPlay: 'https://play.google.com/store/apps/details?id=com.anhbeo.anhbeo_mobile',
  anhbeoIos: 'https://apps.apple.com/vn/app/anh-b%C3%A9o/id6748299976',
  operationsPlay: 'https://play.google.com/store/apps/details?id=com.anhbeo.merchant_app',
  operationsIos: 'https://apps.apple.com/us/app/anh-b%C3%A9o-operations/id6748648861',
  bitelPlay: 'https://play.google.com/store/apps/details?id=com.bitel.bss.viettelpos.v3',
  kakoakPlay: 'https://play.google.com/store/apps/details?id=com.telemor.superapp',
  kakoakIos: 'https://apps.apple.com/vn/app/kakoak-care-more/id1603869621',
}

const vi = {
  ui: {
    nav: { about: 'Giới thiệu', resume: 'Kinh nghiệm', portfolio: 'Dự án', contact: 'Liên hệ' },
    about: {
      heading: 'Giới thiệu',
      skills: 'Kỹ năng',
      softSkills: 'Kỹ năng mềm',
      services: 'Những gì tôi làm',
      hobbies: 'Sở thích',
    },
    resume: {
      heading: 'Kinh nghiệm',
      education: 'Học vấn',
      experience: 'Kinh nghiệm làm việc',
      activities: 'Hoạt động',
      certificates: 'Chứng chỉ',
      skills: 'Kỹ năng',
    },
    portfolio: {
      heading: 'Dự án',
      categories: { all: 'Tất cả', mobile: 'Mobile', web: 'Web' } as Record<string, string>,
      preview: 'Xem',
      source: 'Mã nguồn',
    },
    contact: {
      heading: 'Liên hệ',
      email: 'Email',
      phone: 'Điện thoại',
      location: 'Địa chỉ',
      fullName: 'Họ và tên',
      emailAddress: 'Địa chỉ email',
      message: 'Lời nhắn',
      messagePlaceholder: 'Nhập lời nhắn của bạn...',
      send: 'Gửi tin nhắn',
    },
    profile: { email: 'Email', phone: 'Điện thoại', birthday: 'Ngày sinh', location: 'Địa chỉ' },
    switchLanguage: 'Switch to English',
    toggleTheme: 'Đổi giao diện sáng/tối',
  },
  profile: {
    name: shared.name.vi,
    title: 'Flutter Developer',
    avatar: shared.avatar,
    email: shared.email,
    phone: shared.phone,
    birthday: shared.birthday,
    location: 'Hà Đông, Hà Nội',
    social: shared.social,
  },
  about: {
    description: [
      'Lập trình viên Flutter có kinh nghiệm thực tế trong phát triển và bảo trì ứng dụng di động đa nền tảng. Đam mê lập trình, giải quyết vấn đề và xây dựng sản phẩm chất lượng cao, dễ bảo trì bằng Flutter. Có kinh nghiệm phối hợp với designer, tester và các thành viên trong nhóm để bàn giao những ứng dụng ổn định, tối ưu.',
    ],
    skills: skillTags,
    softSkills: ['Giao tiếp', 'Làm việc nhóm'],
    hobbies: ['Đá bóng', 'Teambuilding', 'Lập trình'],
    services: [
      {
        icon: 'Smartphone',
        title: 'Mobile Development',
        description:
          'Phát triển ứng dụng di động đa nền tảng với Flutter, Bloc/Riverpod, tích hợp REST API, Firebase, bản đồ và realtime tracking.',
      },
      {
        icon: 'Code',
        title: 'Frontend Development',
        description: 'Xây dựng giao diện web hiện đại, responsive với ReactJS, HTML, CSS và Javascript.',
      },
      {
        icon: 'Zap',
        title: 'Backend Development',
        description: 'Phát triển API và server-side với NodeJS, ExpressJS và MongoDB.',
      },
      {
        icon: 'PenTool',
        title: 'UI/UX & Tools',
        description: 'Hiện thực hoá thiết kế từ Figma, kiểm thử API với Postman, quản lý mã nguồn với GIT.',
      },
    ],
  },
  resume: {
    education: [
      {
        title: 'Học viện Công nghệ Bưu chính Viễn thông (PTIT)',
        period: '09/2021 — 02/2026',
        description: 'Ngành Công nghệ thông tin. Tốt nghiệp loại Giỏi. GPA: 3.25',
      },
    ],
    experience: [
      {
        title: 'Anh Béo — Frontend Developer',
        period: '06/2026 — Hiện tại',
        description:
          'Tham gia trực tiếp vào các dự án thực tế của công ty, thực hành phân tích yêu cầu, phát triển tính năng.\n\n' +
          '• Anh Béo – Ứng dụng dành cho nhân viên lắp đặt thiết bị Internet tại Peru (5 thành viên): Bảo trì, sửa lỗi và tối ưu mã nguồn hiện có. Phát triển tính năng Sự kiện (Event): người dùng mua vé tham gia các sự kiện ẩm thực, sau đó đặt và nhận đồ ăn ngay trong sự kiện qua ứng dụng.\n' +
          '• Anh Béo Operations – Super App dành cho người dùng tại Timor-Leste (5 thành viên): Bảo trì và sửa lỗi các chức năng nhận đơn, xử lý đơn và theo dõi trạng thái đơn hàng. Phát triển các tính năng mới theo yêu cầu nghiệp vụ.\n' +
          '• Anh Béo Gate Boss – Ứng dụng nội bộ check-in khách tham dự sự kiện (5 thành viên): Khởi tạo dự án và thiết lập kiến trúc ứng dụng. Phát triển tính năng quét mã QR trên vé để check-in, xác thực vé và hiển thị kết quả ngay lập tức. Phát triển khoảng 60% giao diện ứng dụng.\n' +
          '• Anh Béo Driver – Ứng dụng nội bộ dành cho tài xế giao đồ ăn (5 thành viên): Khởi tạo dự án và thiết lập kiến trúc ứng dụng. Tích hợp bản đồ hiển thị vị trí nhà hàng, điểm giao hàng và chỉ đường cho tài xế. Phát triển tính năng theo dõi vị trí thời gian thực (realtime tracking). Phát triển khoảng 50% giao diện ứng dụng.',
        links: [
          { label: 'Anh Béo · Google Play', url: links.anhbeoPlay },
          { label: 'Anh Béo · App Store', url: links.anhbeoIos },
          { label: 'Operations · Google Play', url: links.operationsPlay },
          { label: 'Operations · App Store', url: links.operationsIos },
        ],
      },
      {
        title: 'NHMSoftware — Lập trình viên Flutter',
        period: '03/2026 — 05/2026',
        description:
          'Tham gia trực tiếp vào các dự án thực tế của công ty, thực hành phân tích yêu cầu, phát triển tính năng.\n\n' +
          '• Ứng dụng đặt xe đa dịch vụ – xe máy, ô tô, giao đồ ăn, giao hàng (4 thành viên): Chịu trách nhiệm phát triển toàn bộ giao diện người dùng (UI/UX). Phối hợp với backend developers và UI/UX designers. Phân tích yêu cầu nghiệp vụ và chuyển đổi thành các tính năng kỹ thuật cụ thể. Xây dựng giao diện cho 4 module chính: đặt xe máy, đặt xe ô tô, giao đồ ăn và giao hàng, đảm bảo nhất quán với thiết kế chuẩn.',
        links: [] as { label: string; url: string }[],
      },
      {
        title: 'RINGME — Thực tập sinh & Lập trình viên Flutter',
        period: '04/2025 — 02/2026',
        description:
          'Tham gia khóa đào tạo nội bộ về Flutter, nắm vững kiến thức nền tảng và quy trình phát triển ứng dụng. Tham gia trực tiếp vào các dự án thực tế của công ty, thực hành phân tích yêu cầu, phát triển tính năng.\n\n' +
          '• Bitel Ventas – Ứng dụng dành cho nhân viên lắp đặt thiết bị Internet tại Peru (5 thành viên): Tham gia bảo trì hệ thống hiện có, phát triển và triển khai các tính năng mới theo yêu cầu của khách hàng.\n' +
          '• Kakoak – Super App dành cho người dùng tại Timor-Leste (5 thành viên): Phát triển và tái cấu trúc (refactor) module Music bằng Swift với UIKit.\n' +
          '• CamID – Ứng dụng giải trí đa năng tích hợp dịch vụ Metfone, Campuchia (4 thành viên): Code lại (rebuild/refactor) toàn bộ ứng dụng bằng Flutter, đồng bộ codebase đa nền tảng (iOS & Android), cải thiện hiệu năng, độ ổn định và trải nghiệm người dùng.',
        links: [
          { label: 'Bitel Ventas · Google Play', url: links.bitelPlay },
          { label: 'Kakoak · Google Play', url: links.kakoakPlay },
          { label: 'Kakoak · App Store', url: links.kakoakIos },
        ],
      },
    ],
    activities: [
      {
        title: 'Câu lạc bộ IT PTIT - Học viện Công nghệ Bưu chính Viễn thông',
        period: '09/2021 — 10/2023',
        role: 'Thành viên',
        description: 'Tham gia tổ chức IT OPEN CLASS - 3/2023. Tham gia tổ chức Training 2023 ITPTIT - 9/2023.',
      },
    ],
    certificates: [{ title: 'TOEIC (740 điểm)', date: '29/06/2025' }],
    skills: skillLevels,
  },
  portfolio: {
    categories: ['all', 'mobile', 'web'],
    projects: [
      {
        title: 'Lovy - Ứng dụng lưu giữ kỷ niệm cho các cặp đôi',
        category: 'mobile',
        period: '08/2026',
        image: '',
        description:
          'Đếm ngày bên nhau và gom mọi khoảnh khắc vào một nơi. Camera khung vuông, ghi chú trên ảnh, xem kỷ niệm dạng lưới hoặc lịch, carousel coverflow 3D. Kiến trúc theo feature với Riverpod + GoRouter (ShellRoute), design system riêng bằng ThemeExtension, hỗ trợ sáng/tối và đa ngôn ngữ (Việt/Anh qua ARB).',
        tech: ['Flutter', 'Riverpod', 'SQLite'],
        liveUrl: 'https://play.google.com/store/apps/details?id=com.justcode.lovy',
        githubUrl: 'https://github.com/Do-Van-Nam/lovy',
      },
      {
        title: 'PetPal - Ứng dụng quản lý thú cưng',
        category: 'mobile',
        period: '05/2026',
        image: '',
        description:
          'Quản lý hồ sơ thú cưng (giống loài, giới tính, cân nặng, ngày sinh...), lập lịch ăn uống, đi dạo, tiêm phòng với nhắc nhở thông minh, lưu album ảnh cho từng thú cưng. Áp dụng Bloc pattern, UI/UX thân thiện, responsive.',
        tech: ['Flutter', 'Bloc', 'SQLite'],
        liveUrl: 'https://drive.google.com/drive/folders/15zA2_NW_wxVCi45fab_3y3yg_g-kD5Tq?usp=sharing',
        githubUrl: 'https://github.com/Do-Van-Nam/PetPal',
      },
      {
        title: 'UMusic - Ứng dụng nghe nhạc trực tuyến',
        category: 'mobile',
        period: '04/2025',
        image: '',
        description:
          'Ứng dụng nghe nhạc với các tính năng phát nhạc, tìm kiếm, playlist, yêu thích bài hát. Tích hợp audio player và quản lý trạng thái phát (play/pause, seek, queue). Áp dụng Bloc pattern, UI/UX thân thiện, responsive.',
        tech: ['Flutter', 'Bloc', 'REST API'],
        liveUrl: 'https://drive.google.com/drive/folders/1bgJsomPqAIUtf7-WPRDnfOxq5cxm9yfU?usp=sharing',
        githubUrl: 'https://github.com/Do-Van-Nam/Umusic',
      },
      {
        title: 'Wedding Planner Web',
        category: 'web',
        period: '',
        image: '',
        description: 'Website lên kế hoạch cho đám cưới, mua, đặt các dịch vụ, đồ cưới.',
        tech: ['NodeJS', 'ExpressJS', 'ReactJS', 'MongoDB'],
        liveUrl: 'https://wedding-planner-frontend-sigma.vercel.app/',
        githubUrl: 'https://github.com/Do-Van-Nam/wedding-planner',
      },
      {
        title: 'Arty Web - Website mua vé xem triển lãm nghệ thuật',
        category: 'web',
        period: '',
        image: '',
        description: 'Website mua vé xem triển lãm nghệ thuật và xem triển lãm trực tuyến.',
        tech: ['NodeJS', 'ExpressJS', 'ReactJS', 'MongoDB'],
        liveUrl: '',
        githubUrl: 'https://github.com/Do-Van-Nam/artyweb',
      },
    ],
  },
  contact: {
    email: shared.email,
    phone: shared.phone,
    location: 'Hà Đông, Hà Nội',
    mapEmbedUrl: shared.mapEmbedUrl,
  },
}

export type PortfolioContent = typeof vi

const en: PortfolioContent = {
  ui: {
    nav: { about: 'About', resume: 'Resume', portfolio: 'Projects', contact: 'Contact' },
    about: {
      heading: 'About Me',
      skills: 'Skills',
      softSkills: 'Soft Skills',
      services: "What I'm Doing",
      hobbies: 'Hobbies',
    },
    resume: {
      heading: 'Resume',
      education: 'Education',
      experience: 'Work Experience',
      activities: 'Activities',
      certificates: 'Certifications',
      skills: 'Skills',
    },
    portfolio: {
      heading: 'Projects',
      categories: { all: 'All', mobile: 'Mobile', web: 'Web' },
      preview: 'Preview',
      source: 'Source',
    },
    contact: {
      heading: 'Contact',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      fullName: 'Full Name',
      emailAddress: 'Email Address',
      message: 'Your Message',
      messagePlaceholder: 'Write your message here...',
      send: 'Send Message',
    },
    profile: { email: 'Email', phone: 'Phone', birthday: 'Birthday', location: 'Location' },
    switchLanguage: 'Chuyển sang Tiếng Việt',
    toggleTheme: 'Toggle light/dark theme',
  },
  profile: {
    name: shared.name.en,
    title: 'Fresher Flutter Developer',
    avatar: shared.avatar,
    email: shared.email,
    phone: shared.phone,
    birthday: shared.birthday,
    location: 'Ha Dong, Ha Noi',
    social: shared.social,
  },
  about: {
    description: [
      'Flutter Developer with hands-on experience in developing and maintaining cross-platform mobile applications. Passionate about coding, problem solving, and building high-quality, maintainable products using Flutter. Experienced in collaborating with designers, testers, and team members to deliver stable and optimized applications.',
    ],
    skills: skillTags,
    softSkills: ['Communication', 'Teamwork'],
    hobbies: ['Football', 'Teambuilding', 'Coding'],
    services: [
      {
        icon: 'Smartphone',
        title: 'Mobile Development',
        description:
          'Cross-platform mobile apps with Flutter, Bloc/Riverpod, REST API and Firebase integration, maps and real-time tracking.',
      },
      {
        icon: 'Code',
        title: 'Frontend Development',
        description: 'Modern, responsive web interfaces with ReactJS, HTML, CSS and Javascript.',
      },
      {
        icon: 'Zap',
        title: 'Backend Development',
        description: 'APIs and server-side development with NodeJS, ExpressJS and MongoDB.',
      },
      {
        icon: 'PenTool',
        title: 'UI/UX & Tools',
        description: 'Turning Figma designs into code, testing APIs with Postman, version control with GIT.',
      },
    ],
  },
  resume: {
    education: [
      {
        title: 'Posts and Telecommunications Institute of Technology (PTIT)',
        period: '09/2021 — 02/2026',
        description: 'Information Technology. Graduation Classification: Good. GPA: 3.25',
      },
    ],
    experience: [
      {
        title: 'Anh Béo — Frontend Developer',
        period: '06/2026 — Now',
        description:
          "Participated directly in the company's real-world projects, analyzing requirements and developing features.\n\n" +
          '• Anh Béo – App for Internet equipment installation staff in Peru (team of 5): Maintained, debugged, and optimized the existing codebase. Developed the Event feature, where users buy tickets to food events and then order and pick up food at the event through the app.\n' +
          '• Anh Béo Operations – Super App for users in Timor-Leste (team of 5): Maintained and fixed bugs in order receiving, order processing, and order status tracking. Developed new features based on business requirements.\n' +
          "• Anh Béo Gate Boss – Internal app for checking in event attendees (team of 5): Set up the project and designed the app architecture. Built QR ticket scanning that validates each ticket and shows the check-in result instantly. Built about 60% of the app's UI.\n" +
          "• Anh Béo Driver – Internal app for food delivery drivers (team of 5): Set up the project and designed the app architecture. Integrated maps showing restaurant locations and delivery points with turn-by-turn directions. Built real-time tracking that keeps the driver's location and order status up to date. Built about 50% of the app's UI.",
        links: vi.resume.experience[0].links,
      },
      {
        title: 'NHMSoftware — Flutter Developer',
        period: '03/2026 — 05/2026',
        description:
          'Actively contributed to real client projects, participating in requirement analysis and feature development.\n\n' +
          '• Ride-Hailing Multi-Service Application – motorcycle taxi, car taxi, food delivery, and parcel delivery (team of 4): Took full responsibility for the entire user interface (UI/UX). Collaborated closely with Backend Developers and UI/UX Designers. Analyzed business requirements and translated them into specific technical features. Built the UI for 4 main modules: Motorcycle Booking, Car Booking, Food Delivery, and Parcel Delivery, consistent with the provided design standards.',
        links: [],
      },
      {
        title: 'RINGME — Intern & Flutter Developer',
        period: '04/2025 — 02/2026',
        description:
          'Completed intensive internal training on the Flutter framework, mastering core concepts and the full mobile application development process. Contributed to real client projects as a Flutter developer: requirement analysis, feature development, code refactoring, and system maintenance.\n\n' +
          '• Bitel Ventas – Mobile app for internet equipment installation staff, Peru (team of 5): Maintained and stabilized the existing system. Developed and deployed new features based on client requirements.\n' +
          '• Kakoak – Super App for users in Timor-Leste (team of 5): Developed and refactored the Music module using Swift with UIKit.\n' +
          '• CamID – Multi-functional entertainment app integrated with Metfone services, Cambodia (team of 4): Rebuilt and refactored the entire application using Flutter, unifying the iOS and Android codebase and significantly improving performance, stability, and user experience.',
        links: vi.resume.experience[2].links,
      },
    ],
    activities: [
      {
        title: 'PTIT IT Club - Posts and Telecommunications Institute of Technology',
        period: '09/2021 — 10/2023',
        role: 'Member',
        description: 'Co-organized IT OPEN CLASS - 3/2023. Co-organized ITPTIT Training 2023 - 9/2023.',
      },
    ],
    certificates: [{ title: 'TOEIC (Score: 740)', date: '29/06/2025' }],
    skills: skillLevels,
  },
  portfolio: {
    categories: vi.portfolio.categories,
    projects: [
      {
        ...vi.portfolio.projects[0],
        title: 'Lovy - Memory-keeping app for couples',
        description:
          'Counts your days together and keeps all your moments in one place. Square-frame camera, notes on photos, grid or calendar memory views, 3D coverflow carousel. Feature-first architecture with Riverpod + GoRouter (ShellRoute), custom design system built with ThemeExtension, light/dark themes and Vietnamese/English localization via ARB files.',
      },
      {
        ...vi.portfolio.projects[1],
        title: 'PetPal - Pet Management Application',
        description:
          'Pet profiles (breed, gender, weight, birthday...), scheduling for feeding, walks, vaccinations and check-ups with smart reminders, and photo albums for each pet. Built with the Bloc pattern and a responsive, user-friendly UI.',
      },
      {
        ...vi.portfolio.projects[2],
        title: 'UMusic - Online Music Streaming App',
        description:
          'Music streaming app with playback, search, playlists, and favorite songs. Integrated audio player with full playback state management (play/pause, seek, queue). Built with the Bloc pattern and a modern, responsive UI.',
      },
      {
        ...vi.portfolio.projects[3],
        description: 'Wedding planning website for booking services and buying wedding items.',
      },
      {
        ...vi.portfolio.projects[4],
        title: 'Arty Web - Art Exhibition Ticketing Website',
        description: 'Website for buying art exhibition tickets and viewing exhibitions online.',
      },
    ],
  },
  contact: {
    ...vi.contact,
    location: 'Ha Dong, Ha Noi',
  },
}

export const portfolioContent: Record<Lang, PortfolioContent> = { vi, en }

// Export cũ (mặc định tiếng Việt) để các component vẫn có giá trị mặc định
export const profileData = vi.profile
export const aboutData = vi.about
export const resumeData = vi.resume
export const portfolioData = vi.portfolio
export const contactData = vi.contact
export const blogData: { posts: BlogPost[] } = { posts: [] }
