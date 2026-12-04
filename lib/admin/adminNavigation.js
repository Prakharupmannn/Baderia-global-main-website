export const adminNavigationGroups = [
  {
    group: "OVERVIEW",
    items: [
      {
        title: "Dashboard",
        href: "/admin",
        aliases: ["/admin/dashboard"],
        icon: "LayoutDashboard",
        description: "Institutional overview, live metrics & activity",
        status: "active",
      },
    ],
  },
  {
    group: "COLLEGE MANAGEMENT",
    items: [
      {
        title: "Departments",
        href: "/admin/departments",
        icon: "Building2",
        description: "Academic departments, HODs & laboratories",
        status: "active",
      },
      {
        title: "Courses & Programs",
        href: "/admin/courses",
        icon: "BookOpen",
        description: "B.Tech, M.Tech, MBA & Polytechnic intake",
        status: "active",
      },
      {
        title: "Faculty",
        href: "/admin/faculty",
        icon: "Users",
        description: "Departmental faculty & placement mentors",
        status: "active",
      },
      {
        title: "Admissions",
        href: "/admin/admissions",
        icon: "GraduationCap",
        description: "Seat intake & admission applications",
        status: "active",
      },
      {
        title: "Admission Enquiries",
        href: "/admin/enquiries",
        icon: "MessageSquarePlus",
        description: "Prospective student & contact enquiries",
        status: "active",
      },
      {
        title: "Students",
        href: "/admin/students",
        icon: "UserCheck",
        description: "Student records (requires SIS integration)",
        status: "unconfigured",
      },
    ],
  },
  {
    group: "FINANCIAL MANAGEMENT",
    items: [
      {
        title: "Fee Structure & Scholarships",
        href: "/admin/fees",
        icon: "IndianRupee",
        description: "AFRC norms, scholarships & payment status",
        status: "active",
      },
    ],
  },
  {
    group: "CAMPUS MANAGEMENT",
    items: [
      {
        title: "Campus, Hostel & Transport",
        href: "/admin/campus",
        icon: "Landmark",
        description: "Library, labs, hostel, bus fleet & NCC",
        status: "active",
      },
    ],
  },
  {
    group: "PLACEMENT MANAGEMENT",
    items: [
      {
        title: "Placements & Recruiters",
        href: "/admin/placements",
        icon: "Briefcase",
        description: "Recruiters, package bands & CRT training",
        status: "active",
      },
    ],
  },
  {
    group: "EVENT MANAGEMENT",
    items: [
      {
        title: "Events & Activities",
        href: "/admin/events",
        icon: "CalendarDays",
        description: "Cultural, technical, sports & workshops",
        status: "active",
      },
    ],
  },
  {
    group: "MEDIA MANAGEMENT",
    items: [
      {
        title: "Photo Gallery & Media",
        href: "/admin/gallery",
        icon: "Images",
        description: "Campus photo archives & media assets",
        status: "active",
      },
    ],
  },
  {
    group: "COMMUNICATION",
    items: [
      {
        title: "Notices & News",
        href: "/admin/notices",
        icon: "BellRing",
        description: "Circulars, bulletins & announcements",
        status: "active",
      },
    ],
  },
  {
    group: "WEBSITE MANAGEMENT",
    items: [
      {
        title: "Website & Leadership",
        href: "/admin/website",
        icon: "Globe",
        description: "College info, leadership, approvals & SEO",
        status: "active",
      },
    ],
  },
  {
    group: "SYSTEM",
    items: [
      {
        title: "Admin Users",
        href: "/admin/users",
        icon: "ShieldCheck",
        description: "Administrator accounts & access roles",
        status: "active",
        requiresSuperAdmin: true,
      },
      {
        title: "Settings",
        href: "/admin/settings",
        icon: "Settings",
        description: "Appearance, security & audit trail",
        status: "active",
      },
      {
        title: "Profile",
        href: "/admin/profile",
        icon: "UserCog",
        description: "Account details & password management",
        status: "active",
      },
    ],
  },
];

export const flatAdminNavItems = adminNavigationGroups.flatMap((g) =>
  g.items.map((item) => ({ ...item, group: g.group }))
);

export function findNavMeta(pathname) {
  if (!pathname) return flatAdminNavItems[0];
  return (
    flatAdminNavItems.find(
      (item) =>
        item.href === pathname ||
        (item.aliases && item.aliases.includes(pathname))
    ) ||
    flatAdminNavItems.find(
      (item) => item.href !== "/admin" && pathname.startsWith(item.href)
    ) ||
    flatAdminNavItems[0]
  );
}

