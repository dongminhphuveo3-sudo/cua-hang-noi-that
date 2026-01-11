
import { Product, TeamMember, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sofa Tối Giản Nordic',
    category: 'Ghế ngồi',
    price: 60000000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9VqUufCcn5TfBVAQjEkGbB5RIfDUJcBJk7Ae_2BTQ8cp3R1D2Q00jTbY_sM5a7ZHgqjFE7DyXZPsC3ApUKscqQ7z0ewOz-QtBh4yT0seT8YFjHstrioPg0MtZVP0sSxBX-gexOhokXzGLsqSMjA5OevntuyDACGduqeN78SujsnYBXaOT58VxbtfM9csCly1KSjP7YLPUcyDL774iIWpxAKo3ffozATKiZ9w2baTA5JvF9ZyCAv4TaCu8gx4cbCIjRcePef0zVJZQ',
    description: 'Chất liệu vải cao cấp, khung gỗ sồi bền bỉ.',
    tag: 'Bán chạy',
    material: 'Vải & Gỗ',
    color: 'Cream',
    rating: 4.8,
    reviewsCount: 45
  },
  {
    id: '2',
    name: 'Bàn Cà Phê Cẩm Thạch',
    category: 'Bàn',
    price: 30000000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZYDTz1oaW55WzB7SvyTOfTT891jx9nXywTMvKXdE4bezwU3aXGGBFhqmRheffYtAtshwaFm7oe4T-UfoDzdN7So2vneSS9UBWKAps2k74T_edQhjbVEV14d89sukD4ZF6ceLWAY0HWZi-TlY2W8T3JMjQoDdMgmKtHBfRIdHPFg0JIKV_JHEYCxfEdlNoRAjzb_6vgDbmgMPkobD9xxfdzHo3Whpby0AdA4OIWXS6PzQsScex7o0RB75xJ9r3MWQhkrmbW0Gmb46y',
    description: 'Mặt đá tự nhiên, vân mây tinh tế.',
    material: 'Đá Cẩm Thạch',
    color: 'White',
    rating: 4.9,
    reviewsCount: 12
  },
  {
    id: '3',
    name: 'Ghế Bành Nhung Aurelia',
    category: 'Ghế ngồi',
    price: 32990000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGcmeAHVbW8iCOJFhlB-OwaU1hYqVjyFLS4qZnMu4V7capqmTP3rkPiSGlLZmznuPy1I_slNfZThAjw8szBFoYZxRed5S_9pU51P2QDqXoNac-JtMPF9UtN6z2VMMOmgm650LcnWBVMjrlR7wBF6vsZDAmDvXk_sZMMiP_KIUQmo0ygLczSjHwfUTdYBPuTEuq7m6rOvN0cV6No0EcO9ev0BzNG3HXSFMgIBmatnfndnsBS_FQUSAlJSqJqkuWOdI4uIKIkpV9wXVX',
    description: 'Nhung Ý thượng hạng, phong cách tân cổ điển.',
    tag: 'Mới',
    material: 'Nhung Ý',
    color: 'Emerald',
    rating: 4.9,
    reviewsCount: 128
  },
  {
    id: '4',
    name: 'Ghế Heritage Cognac',
    category: 'Ghế ngồi',
    price: 75000000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX4NhLIyE6N_cMKJw9A8_dyXnVYDtt2uvEjkVSj-0R2VOjMIjbx38NPTswxyHML_GRLLqNu8OegHaIlU3kOikyc3chr41RX2qA-xCueR5d7ek0ZayI6WDb7hh4n8BLlk8IQdBn_aSlphfiFIt08MqqUgGffOsJEZMespvkkli3UOVxYZzZDISSrbBR6Ny3MzFJeQrqB1T26b-JnBGvLHb6iNJjwdluWOG6unpB7YVP6kNLxkRhqUARGbSyQpCFO5fm6jul0_cD-Zm8',
    description: 'Da thuộc Ý nguyên tấm, tay nghề thủ công bậc thầy.',
    tag: 'Giới hạn',
    material: 'Da thật',
    color: 'Cognac',
    rating: 5.0,
    reviewsCount: 8
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 't1', name: 'Nguyễn Thùy Linh', role: 'Giám đốc Sáng tạo', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQiJtOnkJVinXIc_zH2tUkyLfQGHSISOn5HpU-unSCSZGJMVwQMiWkKHzb71eNuve9usjHAwZwRhR_soO5fSzw9nS5xebUJ6H42bnpC4OwPY_GQ7kdgXVdJSHPavrbrQHLfjPVEqfBuRcwP2sH1NXz1SYwUGst8Gmr9yhVk3HKKv2qCNAKnqO39-4Rs6-areWsOfpBWvIIQvulkA1snBeRQwOntY9fwyfGIV6mz04wW12mquP7NwdCRhIINm27U1K6apN5xbK8AjRW' },
  { id: 't2', name: 'Trần Minh Quân', role: 'Kiến trúc sư Trưởng', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAIefs668Q8jJKxz02Z2cfmB5cvcwHH2jGfoUhe5eaw-fbkcfb6q28INOLSRmBz2JDMwuLSBQ0E9RdPK_fSMtOjWOIjIiye8blRT02dG0cUsYuOqZdzlSTh6i68BDUT_Q54zzf5LewYxvT4NKxAmlEesg9DXy9MA-wNoqqi9_hgHKxK6HxJT__NgXmoVH906wes19EmwJRETEqtxBp9cBJtUyB4YE3HnDiXPA8LGTtSpK0EPRJxakHajJ9HFdB01Y9a65RPVNmWTVY' },
  { id: 't3', name: 'Lê Văn Hùng', role: 'Nghệ nhân Gỗ Bậc thầy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMMaIh0ZQeavzzs-EDVNOoHkM4_PHNc_n6OnfjzWVKjxZKzl2rP_Zds22DktdAFZQyIeIB89IcZRSkzA2qnu_UqxobmH7QfHeu8qRUVWmQQprUkQAMlkd1KH7X95zXOa1-4wsfbgWMo1dTCxbrSaIrAOoD0SrKY_M6SthFe-2g-5ax4NJEEi-AV17QC7hcMSud_Y400ybaTTIYJYLj9YOCHRR3wDl3uz3o4vQFjM8PUXgFBVirAXaUBtC_K4rislu33GW54tctq8S6' },
  { id: 't4', name: 'Phạm Hà Phương', role: 'Chuyên gia Trang trí', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5rf6dizM8AV7XHk66cEgxOO_ANP02TiX02acbbVdR3OBV4TXcTaNopEZDepmfFZ-XtIvOo2ak6760A5pYbJ4cNG_iTiKdLJADqWwMDRLPhxC2XqZXFvK-ql7GqKkEWfol0ZuwTiWmfCxb8TaNLc-qL763nKzZQOqn8j_9MGXDoj_vytn4DsPy0BLu2JeOSRctDIwvwcHxUUJ0KNDVLnMZJNKDwree4HFTDbwzj3FWhUy9isxWmV-ahiPIeCjQNPkoQ8vG17A4k2Tl' }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'Hoàng Anh Tuấn',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBvFZNo-RxomYGn2yKkFjEHbxE8BO5AxUms-ojUcQWfBNSNNm9MUHykTjaMcI_ZPz06J7Vv989nCcZS-WPMMgFjr6ZBN8YeB4Mm4fy6ac8IbYmq0CAMVC34PL1NM0oRhNwTufiwtom57A2xTAqOplonwAWmaNwBelPHJBTUTEfa6wwKB_qS1PL-TyH1AIeqIJLrAgqNmQkCW767eCuygkhMpvHNYkh3R-VCM-S91mKF6jkeUq9E_FXwk-YvYcRT-3-8RlrwsA00nte',
    date: '2 ngày trước',
    rating: 5,
    title: 'Chất lượng hoàn thiện tuyệt hảo',
    content: 'Chất liệu nhung cực kỳ mềm mại nhưng vẫn giữ được độ bền bỉ. Màu xanh lục bảo thực tế còn đẹp và sang trọng hơn trong ảnh.',
    verified: true
  },
  {
    id: 'r2',
    user: 'Minh Thư',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBsR0Tj_GBDJx1pXXLireMWNhybEpN36wHBSgronJewQLTHbR9kDxyA0N6atrEn5l1Eso8dn9LnEB3oGVbkSa1UwFyMXWiczbH7tp1tyHqqxuNb7JDylPMYmxnKv0ajhvEsszCrtbhTx7KbH9q14eNY8__CRQ_dQkwc4kn-aBTnaM-tPzU7TjH-ZlbLl3gH_uyQ1kCFPNh5lsj1OQ53vj9RFEegFtBOHSJ_d4scxrZ-H9hg-x5rR00Mjx1lGzvvkl-qL-n_3z8v4HJ',
    date: '1 tuần trước',
    rating: 5,
    title: 'Điểm nhấn hoàn hảo cho căn phòng',
    content: 'Sản phẩm vượt xa mong đợi của tôi. Khung ghế rất nặng và chắc chắn đúng chất liệu gỗ sồi.',
    verified: true
  }
];
