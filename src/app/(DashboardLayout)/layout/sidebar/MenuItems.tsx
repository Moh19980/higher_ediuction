import {
  
  IconCopy,
  IconLayoutDashboard,
  IconTypography,
  IconChalkboard,
  IconUserStar,
} from "@tabler/icons-react";


const Menuitems = [
  {
    navlabel: true,
    subheader: "HOME",
  },

  {
    id: "home",
    title: "الصفحة الرئيسية",
    icon: IconLayoutDashboard,
    href: "/",
  },
  {
    id: "students",
    title: "الطلاب",
    icon: IconUserStar,
    href: "/students",
  },
  {
    id: "teachers",
    title: "الاساتذة",
    icon: IconChalkboard,
    href: "/teachers",
  },
  {
    navlabel: true,
    subheader: "UTILITIES",
  },
  {
    id: "typography",
    title: "Typography",
    icon: IconTypography,
    href: "/utilities/typography",
  },
  {
    id: "shadow",
    title: "Shadow",
    icon: IconCopy,
    href: "/utilities/shadow",
  },
];

export default Menuitems;


