import package1Img from '@/assets/package-1.jpeg';
import package2Img from '@/assets/package-2.jpeg';
import package3Img from '@/assets/package-3.jpeg';
import package4Img from '@/assets/package-4.jpeg';
import package5Img from '@/assets/package-5.jpeg';
import package6Img from '@/assets/package-6.jpeg';
import package7Img from '@/assets/package-7.jpeg';
import package8Img from '@/assets/package-8.jpeg';
import package9Img from '@/assets/package-9.jpeg';
import packageDinnerMenuImg from '@/assets/package-dinner-menu.jpeg';
import package11Img from '@/assets/package-11.jpeg';
import package12Img from '@/assets/package-12.jpeg';
import package13Img from '@/assets/package-13.jpeg';
import package14Img from '@/assets/package-14.jpeg';
import package15Img from '@/assets/package-15.jpeg';
import package17Img from '@/assets/package-17.jpeg';
import package18Img from '@/assets/package-18.jpeg';
import package19Img from '@/assets/package-19.jpeg';
import package20Img from '@/assets/package-20.jpeg';
import package21Img from '@/assets/package-21.jpeg';
import package22Img from '@/assets/package-22.jpeg';
import package23Img from '@/assets/package-23.jpeg';
import package24Img from '@/assets/package-24.jpeg';
import package25Img from '@/assets/package-25.jpeg';
import package26Img from '@/assets/package-26.jpeg';
import package27Img from '@/assets/package-27.jpeg';
import package28Img from '@/assets/package-28.jpeg';
import package30Img from '@/assets/package-30.jpeg';

export interface CateringPackage {
  id: string;
  name: string;
  number: number;
  image: string;
  type: 'non-veg' | 'veg' | 'mixed' | 'breakfast' | 'dinner' | 'breads';
  highlight: string;
  items: string[];
  extras: string[];
}

export const cateringPackages: CateringPackage[] = [
  {
    id: 'pkg-1',
    name: 'Mutton Briyani Special',
    number: 1,
    image: package1Img,
    type: 'non-veg',
    highlight: 'Mutton Briyani',
    items: ['Sweet', 'Mutton Briyani', 'Chicken 65', 'Kuli Omelet', 'Curd Rice', 'Payasam', 'Onion Raitha', 'Pickle', 'Brinjal Thokku', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-2',
    name: 'Chicken Briyani Combo',
    number: 2,
    image: package2Img,
    type: 'non-veg',
    highlight: 'Chicken Briyani',
    items: ['Sweet', 'Chicken Briyani', 'Chicken 65', 'Kuli Omelet', 'Curd Rice', 'Payasam', 'Onion Raitha', 'Pickle', 'Brinjal Thokku', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-3',
    name: 'Mutton & Chicken Varuval',
    number: 3,
    image: package3Img,
    type: 'non-veg',
    highlight: 'Mutton Briyani + Chicken Varuval',
    items: ['Sweet', 'Mutton Briyani', 'Chicken 65', 'Chicken Varuval', 'Kuli Omelet', 'Curd Rice', 'Payasam', 'Onion Raitha', 'Pickle', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-4',
    name: 'Premium Leg Piece',
    number: 4,
    image: package4Img,
    type: 'non-veg',
    highlight: 'Chicken Leg Piece Fry',
    items: ['Sweet', 'Mutton Briyani', 'Chicken Leg Piece Fry', 'Chicken Varuval', 'Kuli Omelet', 'Curd Rice', 'Payasam', 'Onion Raitha', 'Pickle', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-5',
    name: 'Prawn Masala Special',
    number: 5,
    image: package5Img,
    type: 'non-veg',
    highlight: 'Mutton Briyani + Prawn Masala',
    items: ['Sweet', 'Mutton Briyani', 'Mutton Chukka', 'Chicken Boneless Fry', 'Prawn Masala', 'Kuli Omelet', 'Curd Rice', 'Payasam', 'Onion Raitha', 'Pickle', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-6',
    name: 'Mutton Briyani Basic',
    number: 6,
    image: package6Img,
    type: 'non-veg',
    highlight: 'Mutton Briyani',
    items: ['Sweet', 'Mutton Briyani', 'Onion Raitha', 'Brinjal Thokku', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-7',
    name: 'Chicken Briyani Basic',
    number: 7,
    image: package7Img,
    type: 'non-veg',
    highlight: 'Chicken Briyani',
    items: ['Sweet', 'Chicken Briyani', 'Onion Raitha', 'Brinjal Thokku', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-9',
    name: 'Grand Meals Package',
    number: 9,
    image: package9Img,
    type: 'mixed',
    highlight: 'Full Meals with Mutton Kulambu',
    items: ['Sweet', 'Aviyal', 'Potato Kara Poriyal', 'Chicken 65', 'Egg', 'White Rice', 'Mutton Kulambu', 'Sambar', 'Rasam', 'Butter Milk', 'Payasam', 'Appalam & Pickle', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-11',
    name: 'Veg Meals Special',
    number: 11,
    image: package11Img,
    type: 'veg',
    highlight: 'Full Veg Meals',
    items: ['Mithuku Vathal', 'Aviyal', 'Kadhamba Poriyal', 'Pachadee', 'Gobi 65', 'White Rice', 'Sambar', 'Vathakulambu', 'Rasam', 'Butter Milk', 'Payasam', 'Appalam & Pickle', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-12',
    name: 'Breakfast Basic',
    number: 12,
    image: package12Img,
    type: 'breakfast',
    highlight: 'Idly & Ghee Pongal',
    items: ['Kesari', 'Idly', 'Ghee Pongal', 'Vadai', 'Sambar', 'Coconut Chutney', 'Kara Chutney', 'Coffee', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-13',
    name: 'Poori Breakfast',
    number: 13,
    image: package13Img,
    type: 'breakfast',
    highlight: 'Poori with Masala',
    items: ['Kesari', 'Idly', 'Ghee Pongal', 'Poori with Masala', 'Vadai', 'Sambar', 'Coconut Chutney', 'Kara Chutney', 'Coffee', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-14',
    name: 'Dosai Breakfast',
    number: 14,
    image: package14Img,
    type: 'breakfast',
    highlight: 'Dosai & Poori with Masala',
    items: ['Kesari', 'Idly', 'Ghee Pongal', 'Dosai', 'Poori with Masala', 'Vadai', 'Sambar', 'Coconut Chutney', 'Kara Chutney', 'Coffee', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-15',
    name: 'Idly Vadai Combo',
    number: 15,
    image: package15Img,
    type: 'breakfast',
    highlight: 'Idly & Vadai',
    items: ['Kesari', 'Idly', 'Vadai', 'Sambar', 'Coconut Chutney', 'Kara Chutney', 'Coffee', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-17',
    name: 'Dinner Combo Basic',
    number: 17,
    image: package17Img,
    type: 'dinner',
    highlight: 'Idiyappam & Kethal Chicken',
    items: ['Ghee Sweet', 'Idiyappam', 'Dosai (Variety)', 'Parotta', 'Kethal Chicken', 'Chettinadu Chicken Masala', 'Sambar', 'Chutney', 'Badam Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-18',
    name: 'Dinner Combo Standard',
    number: 18,
    image: package18Img,
    type: 'dinner',
    highlight: 'Idiyappam & Chicken 65',
    items: ['Ghee Sweet', 'Idiyappam', 'Dosai (Variety)', 'Parotta', 'Chicken 65', 'Chettinadu Chicken Masala', 'Sambar', 'Chutney', 'Badam Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-19',
    name: 'Dinner Combo Premium',
    number: 19,
    image: package19Img,
    type: 'dinner',
    highlight: 'Parotta & Chappathi',
    items: ['Ghee Sweet', 'Idiyappam', 'Dosai (Variety)', 'Parotta / Chappathi', 'Cholabhatura with Chenna Masala', 'Chicken 65', 'Chettinadu Chicken Masala', 'Sambar', 'Chutney', 'Badam Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-20',
    name: 'Grand Dinner Package',
    number: 20,
    image: package20Img,
    type: 'dinner',
    highlight: 'Appam & Kethal Chicken',
    items: ['Ghee Sweet', 'Appam', 'Dosai (Egg & Onion)', 'Romali Rotti', 'Cholabhatura with Chenna Masala', 'Kethal Chicken', 'Chettinadu Chicken Masala', 'Sambar', 'Chutney', 'Coconut Milk', 'Badam Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-21',
    name: 'Kethal Chicken Dinner',
    number: 21,
    image: package21Img,
    type: 'dinner',
    highlight: 'Appam & Kethal Chicken',
    items: ['Ghee Sweet', 'Appam', 'Dosai (Egg & Onion)', 'Romali Rotti', 'Cholabhatura with Chenna Masala', 'Kethal Chicken', 'Mutton Kulambu', 'Sambar', 'Chutney', 'Coconut Milk', 'Badam Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-22',
    name: 'Barbeque Chicken Dinner',
    number: 22,
    image: package22Img,
    type: 'dinner',
    highlight: 'Appam & Barbeque Chicken',
    items: ['Ghee Sweet', 'Appam', 'Dosai (Egg & Onion)', 'Romali Rotti', 'Cholabhatura with Chenna Masala', 'Barbeque Chicken', 'Mutton Kulambu', 'Sambar', 'Chutney', 'Coconut Milk', 'Badam Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-23',
    name: 'Alfahagam Chicken Dinner',
    number: 23,
    image: package23Img,
    type: 'dinner',
    highlight: 'Appam & Alfahagam Chicken',
    items: ['Ghee Sweet', 'Appam', 'Dosai (Egg & Onion)', 'Romali Rotti', 'Cholabhatura with Chenna Masala', 'Alfahagam Chicken', 'Mutton Kulambu', 'Sambar', 'Chutney', 'Coconut Milk', 'Badam Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-24',
    name: 'Egg Fried Rice Dinner',
    number: 24,
    image: package24Img,
    type: 'dinner',
    highlight: 'Idiyappam & Egg Fried Rice',
    items: ['Ghee Sweet', 'Idiyappam', 'Dosai (Egg & Onion)', 'Phulka', 'Egg Fried Rice', 'Chicken 65', 'Mutton Kulambu', 'Sambar', 'Chutney', 'Badam Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-25',
    name: 'Butter Chicken Dinner',
    number: 25,
    image: package25Img,
    type: 'dinner',
    highlight: 'Idiyappam & Butter Chicken',
    items: ['Ghee Sweet', 'Idiyappam', 'Dosai (Egg & Onion)', 'Phulka', 'Egg Fried Rice', 'Chicken 65', 'Butter Chicken', 'Sambar', 'Chutney', 'Badam Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-26',
    name: 'Veg Pulav Dinner',
    number: 26,
    image: package26Img,
    type: 'dinner',
    highlight: 'Idiyappam & Veg Pulav',
    items: ['Ghee Sweet', 'Idiyappam', 'Dosai (Variety)', 'Veg Pulav', 'Chicken Masala', 'Sambar', 'Chutney', 'Badam Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-27',
    name: 'Grand Dinner Premium',
    number: 27,
    image: package27Img,
    type: 'dinner',
    highlight: 'Soup & Butter Chicken',
    items: ['Ghee Sweet', 'Soup', 'Chicken Leg Piece Fry', 'Gobi Manchurian', 'Appam', 'Romali Rotti', 'Phulka', 'Egg Fried Rice', 'Dosai (Variety)', 'Butter Chicken', 'Mutton Kulambu / Navaratna Masala', 'Sambar', 'Chutney', 'Coconut Milk', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-28',
    name: 'Full Chicken Feast',
    number: 28,
    image: package28Img,
    type: 'mixed',
    highlight: 'Mutton Briyani & Full Chicken',
    items: ['Sweet', 'Romali Rotti / Phulka', 'Mutton Briyani / Ghee Rice', 'Chicken Varuval / Mushroom Varuval', 'Chicken 65 / Gobi Manchurian', 'Onion Raitha', 'Curd Rice', 'Pickle', 'Ilanneer Payasam', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-30',
    name: 'Bread Varieties',
    number: 30,
    image: package30Img,
    type: 'breads',
    highlight: 'All Bread Varieties',
    items: ['Chappathi', 'Parrotta', 'Phulka', 'Romali Rotti', 'Tandoori Rotti', 'Plain Nann', 'Butter Nann', 'Kulcha', 'Wheat Parrota', 'Kothu Parrota', 'Coin Parrota', 'Bun Parrota', 'Chilli Parrota'],
    extras: [],
  },
  {
    id: 'pkg-8',
    name: 'Mutton Briyani Premium',
    number: 8,
    image: package8Img,
    type: 'non-veg',
    highlight: 'Mutton Briyani & Chicken 65',
    items: ['Sweet', 'Mutton Briyani', 'Chicken 65', 'Kuli Omelet', 'Curd Rice', 'Payasam', 'Onion Raitha', 'Pickle', 'Brinja Thokku', 'Water Bottle'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
  {
    id: 'pkg-dinner-menu',
    name: 'Premium Dinner Menu',
    number: 29,
    image: packageDinnerMenuImg,
    type: 'dinner',
    highlight: 'Multi-Course Dinner Experience',
    items: ['Welcome Drink: French Fries with Chicken Nuggets / Vanilla Milk Shake', 'Soup: Creamy Chicken Soup', 'Sweet: Bengal Jum Jum Sweet & Kunafa with Nuts', 'Starters: Barbecue Chicken & Chicken Sheekh Kebab', 'Main Course: Appam, Romali Roti, Mutton Kari Dosai, Creamy Cheese Pasta, Waldrof Salad', 'Side Dishes: Malai Chicken Masala, Mutton Masala, Sambar, Coconut Chutney', 'Dessert: Brownie, Fruit Salad with Icecream, Variety Tea'],
    extras: ['Banana Leaf', 'Tissue Paper', 'Paper Roll', 'Service Gloves'],
  },
];
