export const profileData = {
  name: 'Đỗ Văn Nam',
  title: 'Flutter Developer',
  avatar: '/avatar.jpg',
  email: 'nam15sep2003@gmail.com',
  phone: '0961597093',
  birthday: '15/09/2003',
  location: 'Hà Đông, Hà Nội',
  social: {
    github: 'https://github.com/Do-Van-Nam',
    facebook: 'https://www.facebook.com/profile.php?id=100033635897130',
    portfolio: 'https://do-van-nam.github.io/portfolio/',
  },
}

export const aboutData = {
  description: [
    'Lập trình viên Flutter với nền tảng kỹ thuật vững chắc và kinh nghiệm thực chiến trong phát triển ứng dụng di động đa nền tảng. Chuyên sâu vào tối ưu hóa hiệu năng, đảm bảo trải nghiệm người dùng xuất sắc thông qua mã nguồn sạch và kiến trúc phần mềm bền vững.',
  ],
  skills: [
    'Flutter',
    'HTML',
    'CSS',
    'Javascript',
    'NodeJS',
    'ExpressJS',
    'ReactJS',
    'MongoDB',
    'GIT',
  ],
  softSkills: ['Giao tiếp', 'Làm việc nhóm'],
  hobbies: ['Đá bóng', 'Teambuilding', 'Lập trình'],
  services: [
    {
      icon: 'Smartphone',
      title: 'Mobile Development',
      description: 'Phát triển ứng dụng di động đa nền tảng với Flutter, Bloc pattern và UI/UX thân thiện.',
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
      title: 'Version Control',
      description: 'Quản lý mã nguồn và làm việc nhóm hiệu quả với GIT.',
    },
  ],
  testimonials: [],
  clients: [],
}

export const resumeData = {
  education: [
    {
      title: 'Học Viện Công nghệ Bưu chính Viễn thông',
      period: '09/2021 — 02/2026',
      description:
        'Ngành Công nghệ thông tin. Tốt nghiệp loại Giỏi. GPA: 3.25',
    },
  ],
  experience: [
    {
      title: 'RINGME — Thực tập sinh Flutter',
      period: '04/2025 — 01/2026',
      description:
        'Tham gia khóa đào tạo nội bộ về công nghệ Flutter, nắm vững kiến thức nền tảng và quy trình phát triển ứng dụng. Tham gia trực tiếp vào các dự án thực tế của công ty, thực hành phân tích yêu cầu, phát triển tính năng.\n\n' +
        '• Bitel Ventas – Ứng dụng dành cho nhân viên lắp đặt thiết bị Internet tại Peru (5 thành viên): Tham gia bảo trì hệ thống hiện có, phát triển và triển khai các tính năng mới theo yêu cầu của khách hàng.\n' +
        '• Kakoak – Super App dành cho người dùng tại Timor-Leste (5 thành viên): Phát triển và tái cấu trúc (refactor) module Music bằng Swift với UIKit.\n' +
        '• CamID – Ứng dụng giải trí đa năng tích hợp dịch vụ Metfone, Campuchia (4 thành viên): Thực hiện rebuild/refactor toàn bộ ứng dụng bằng Flutter, giúp đồng bộ codebase đa nền tảng (iOS & Android), cải thiện hiệu năng, độ ổn định và trải nghiệm người dùng.',
    },
    {
      title: 'Hivetech — Thực tập sinh ReactJS',
      period: '12/2024 — 01/2025',
      description:
        'Tham gia khóa đào tạo về văn hóa doanh nghiệp và công nghệ ReactJS.',
    },
  ],
  activities: [
    {
      title: 'Câu lạc bộ IT PTIT - Học viện Công nghệ Bưu chính Viễn thông',
      period: '09/2021 — 10/2023',
      role: 'Thành viên',
      description:
        'Tham gia tổ chức IT OPEN CLASS - 3/2023. Tham gia tổ chức Training 2023 ITPTIT - 9/2023.',
    },
  ],
  certificates: [
    {
      title: 'TOEIC (740 điểm)',
      date: '29/06/2025',
    },
  ],
  skills: [
    { name: 'Flutter', level: 85 },
    { name: 'ReactJS', level: 75 },
    { name: 'NodeJS / ExpressJS', level: 70 },
    { name: 'HTML / CSS / Javascript', level: 80 },
    { name: 'MongoDB', level: 65 },
    { name: 'GIT', level: 80 },
  ],
}

export const portfolioData = {
  categories: ['all', 'mobile', 'web development'],
  projects: [
    {
      title: 'UMusic - Ứng dụng nghe nhạc trực tuyến',
      category: 'mobile',
      image: '/placeholder.svg',
      description:
        'Xây dựng ứng dụng nghe nhạc với các tính năng: phát nhạc, tìm kiếm, playlist, yêu thích bài hát. Tích hợp audio player và quản lý trạng thái phát nhạc (play/pause, seek, queue). Áp dụng Bloc pattern để quản lý state và tối ưu hiệu năng. Thiết kế UI/UX thân thiện, responsive trên nhiều kích thước màn hình.',
      tech: ['Flutter', 'Bloc', 'RestAPI'],
      liveUrl: 'https://drive.google.com/drive/folders/1bgJsomPqAIUtf7-WPRDnfOxq5cxm9yfU?usp=sharing',
      githubUrl: 'https://github.com/Do-Van-Nam/Umusic',
    },
    {
      title: 'WEDDING PLANNER WEB',
      category: 'web development',
      image: '/placeholder.svg',
      description:
        'Website lên kế hoạch cho đám cưới, mua, đặt các dịch vụ, đồ cưới.',
      tech: ['NodeJS', 'ExpressJS', 'ReactJS', 'MongoDB'],
      liveUrl: 'https://wedding-planner-frontend-sigma.vercel.app/',
      githubUrl: 'https://github.com/Do-Van-Nam/wedding-planner',
    },
    {
      title: 'ARTY WEB - Website mua vé xem triển lãm nghệ thuật',
      category: 'web development',
      image: '/placeholder.svg',
      description:
        'Website mua vé xem triển lãm nghệ thuật và xem triển lãm trực tuyến.',
      tech: ['NodeJS', 'ExpressJS', 'ReactJS', 'MongoDB'],
      liveUrl: '',
      githubUrl: 'https://github.com/Do-Van-Nam/artyweb',
    },
  ],
}

export const blogData = {
  posts: [],
}

export const contactData = {
  email: 'nam15sep2003@gmail.com',
  phone: '0961597093',
  location: 'Hà Đông, Hà Nội',
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6386.969546024692!2d105.7895093765247!3d20.980907536273786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135accdd8a1ad71%3A0xa2f9b16036648187!2sPosts%20and%20Telecommunications%20Institute%20of%20Technology%20(PTIT)!5e0!3m2!1sen!2s!4v1773578920806!5m2!1sen!2s",
}
