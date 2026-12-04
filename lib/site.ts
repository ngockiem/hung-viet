export type NavItem = {
  id: 'home' | 'about' | 'capabilities' | 'products' | 'materials' | 'process';
  label: string;
  mobileLabel: string;
  href: string;
  icon: string;
};

export const siteConfig = {
  companyFull: 'Công ty Cổ phần Công nghiệp Hưng Việt',
  brandName: 'HƯNG VIỆT',
  tagline: 'ENGINEERING • MANUFACTURING • AUTOMATION',
  subTagline: ['ENGINEERING', 'MANUFACTURING', 'AUTOMATION'],
  hotline: '(+84) 24 3880 xxxx',
  email: 'lienhe@nklamweb.com',
  copyright: '© 2026 Công ty Cổ phần Công nghiệp Hưng Việt. All rights reserved.',
  slogan: 'Kiến tạo giá trị từ công nghệ chế tạo.',
  navigation: [
    { id: 'home', label: 'Trang chủ', mobileLabel: 'Trang chủ', href: '/', icon: 'home' },
    { id: 'about', label: 'Giới thiệu', mobileLabel: 'Giới thiệu', href: '/about', icon: 'domain' },
    { id: 'capabilities', label: 'Năng lực sản xuất', mobileLabel: 'Năng lực sản xuất', href: '/capabilities', icon: 'precision_manufacturing' },
    { id: 'products', label: 'Sản phẩm', mobileLabel: 'Sản phẩm & Cấu tạo', href: '/products', icon: 'settings' },
    { id: 'materials', label: 'Vật liệu', mobileLabel: 'Vật liệu chế tạo', href: '/materials', icon: 'layers' },
    { id: 'process', label: 'Quy trình', mobileLabel: 'Quy trình sản xuất', href: '/process', icon: 'account_tree' },
  ] as NavItem[],
  footerExtra: {
    id: 'contact' as const,
    label: 'Liên hệ',
    href: '/contact',
    icon: 'mail',
  },
  cta: {
    href: '/contact',
    label: 'Liên hệ tư vấn',
    bannerImage: '/assets/imgs/factory_exterior_hung_viet_campus.webp',
    bannerAlt: 'Toàn cảnh bên ngoài nhà máy Công ty Cổ phần Công nghiệp Hưng Việt',
    headline: "LET'S ENGINEER WHAT'S NEXT.",
    description:
      'Cùng Hưng Việt kiến tạo những giá trị bền vững từ công nghệ chế tạo. Hỗ trợ tại 4 chi nhánh: Hà Nội, Bắc Ninh, Đà Nẵng và TP. Hồ Chí Minh.',
  },
};

export type PageId = NavItem['id'] | 'contact';
