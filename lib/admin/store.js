import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { collegeData } from "@/lib/data/collegeData";
import { departmentsData } from "@/lib/data/departmentsData";
import { programsData } from "@/lib/data/programsData";
import { eventsData } from "@/lib/data/eventsData";
import { facilitiesData } from "@/lib/data/facilitiesData";
import { galleryData, galleryCategories } from "@/lib/data/galleryData";
import { newsData, noticesData } from "@/lib/data/newsData";
import { placementsData } from "@/lib/data/placementsData";
import { teamMembers } from "@/lib/data/placementTeamData";
import { mandatoryData } from "@/lib/data/mandatoryData";
import { nccData } from "@/lib/data/nccData";

const LOCAL_DATA_DIR = path.join(process.cwd(), ".bgiem-data");
const TMP_DATA_DIR = path.join(os.tmpdir(), ".bgiem-data");

let resolvedDataDir = null;
let memoryStore = null;
let memoryAdmins = null;

function isDirWritable(dir) {
  try {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.accessSync(dir, fs.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

export function getWritableDataDir() {
  if (resolvedDataDir) return resolvedDataDir;

  const envDir = process.env.BGIEM_DATA_DIR?.trim();
  if (envDir && isDirWritable(envDir)) {
    resolvedDataDir = envDir;
    return resolvedDataDir;
  }

  if (!process.env.VERCEL && isDirWritable(LOCAL_DATA_DIR)) {
    resolvedDataDir = LOCAL_DATA_DIR;
    return resolvedDataDir;
  }

  if (isDirWritable(TMP_DATA_DIR)) {
    resolvedDataDir = TMP_DATA_DIR;
    return resolvedDataDir;
  }

  return null;
}

function getStoreFile() {
  const dir = getWritableDataDir();
  return dir ? path.join(dir, "store.json") : null;
}

function getAdminsFile() {
  const dir = getWritableDataDir();
  return dir ? path.join(dir, "admins.json") : null;
}

function buildInitialStore() {
  const facultyRecords = [];
  departmentsData.forEach((dept) => {
    (dept.faculty || []).forEach((f, idx) => {
      facultyRecords.push({
        id: `${dept.id}-fac-${idx + 1}`,
        name: f.name,
        role: f.role,
        specialization: f.spec,
        experience: f.exp,
        departmentId: dept.id,
        departmentName: dept.shortName || dept.name,
        email: f.name === dept.hod?.name ? dept.hod.email : "",
        type: "Academic Faculty",
      });
    });
  });

  teamMembers.forEach((m, idx) => {
    facultyRecords.push({
      id: `tpo-team-${idx + 1}`,
      name: m.name,
      role: m.role,
      specialization: m.dept || m.qualification,
      experience: m.experience,
      departmentId: "placement-cell",
      departmentName: "Training & Placement Cell",
      email: m.email || "",
      phone: m.contact || "",
      photo: m.photo || "",
      type: "Placement & Training Team",
    });
  });

  const feeSchedule = programsData.map((prog) => ({
    id: `fee-${prog.id}`,
    course: prog.name,
    shortName: prog.shortName,
    level: prog.level,
    duration: prog.duration,
    intake: prog.intake,
    tuitionNorm: "As per AFRC MP norms",
    scholarshipEligible: "Yes (MP Post-Matric / MPTAAS / AICTE)",
  }));

  const scholarships = [
    {
      id: "sch-mptaas",
      name: "MP Post-Matric Scholarship (SC / ST / OBC)",
      authority: "Tribal & Backward Classes Welfare Dept., Govt. of MP",
      benefit: "Up to 100% Tuition Fee Reimbursement (DBT via MPTAAS)",
      portal: "MPTAAS Portal",
      status: "Active",
    },
    {
      id: "sch-pragati",
      name: "AICTE Pragati Scholarship for Girl Students",
      authority: "AICTE, New Delhi",
      benefit: "Merit-based technical education financial assistance",
      portal: "National Scholarship Portal (NSP)",
      status: "Active",
    },
    {
      id: "sch-saksham",
      name: "AICTE Saksham Scholarship Scheme",
      authority: "AICTE, New Delhi",
      benefit: "Financial support for differently-abled technical scholars",
      portal: "National Scholarship Portal (NSP)",
      status: "Active",
    },
  ];

  return {
    version: 1,
    seededAt: new Date().toISOString(),
    departments: departmentsData.map((d) => ({
      id: d.id,
      name: d.name,
      shortName: d.shortName,
      tagline: d.tagline,
      iconName: d.iconName,
      hodName: d.hod?.name || "",
      hodDesignation: d.hod?.designation || "",
      hodEmail: d.hod?.email || "",
      hodExperience: d.hod?.experience || "",
      vision: d.vision,
      mission: d.mission || [],
      facultyCount: (d.faculty || []).length,
      labsCount: (d.laboratories || []).length,
      laboratories: d.laboratories || [],
      programsOffered: d.programsOffered || [],
      keyStats: d.keyStats || [],
    })),
    courses: programsData.map((p) => ({ ...p })),
    faculty: facultyRecords,
    events: eventsData.map((e) => ({ ...e })),
    facilities: facilitiesData.map((f) => ({ ...f })),
    gallery: galleryData.map((g) => ({ ...g })),
    galleryCategories: [...galleryCategories],
    news: newsData.map((n) => ({ ...n })),
    notices: noticesData.map((n) => ({ ...n })),
    recruiters: (placementsData.topRecruiters || []).map((r, idx) => ({
      id: `rec-${idx + 1}`,
      ...r,
    })),
    placementHighlights: (placementsData.highlights || []).map((h, idx) => ({
      id: `ph-${idx + 1}`,
      ...h,
    })),
    packageBands: (placementsData.packageBands || []).map((b, idx) => ({
      id: `pb-${idx + 1}`,
      ...b,
    })),
    crtModules: (placementsData.crtModules || []).map((m, idx) => ({
      id: `crt-${idx + 1}`,
      ...m,
    })),
    feeSchedule,
    scholarships,
    websiteContent: {
      name: collegeData.name,
      shortName: collegeData.shortName,
      abbreviation: collegeData.abbreviation,
      trust: collegeData.trust,
      group: collegeData.group,
      tagline: collegeData.tagline,
      established: collegeData.established,
      campusSize: collegeData.campusSize,
      vision: collegeData.vision,
      leadership: collegeData.leadership,
      contact: collegeData.contact,
      approvals: collegeData.approvals,
      institutionDetails: mandatoryData.institutionDetails,
      downloadsList: mandatoryData.downloadsList,
      nccUnit: nccData.overview,
    },
    admissions: [],
    admissionEnquiries: [],
    contactMessages: [],
    activityLogs: [],
  };
}

export function readStore() {
  const storeFile = getStoreFile();
  if (!storeFile) {
    if (!memoryStore) memoryStore = buildInitialStore();
    return memoryStore;
  }
  if (!fs.existsSync(storeFile)) {
    // Also check if a bundled read-only store exists locally
    const bundledStore = path.join(LOCAL_DATA_DIR, "store.json");
    if (storeFile !== bundledStore && fs.existsSync(bundledStore)) {
      try {
        return JSON.parse(fs.readFileSync(bundledStore, "utf8"));
      } catch {
        // Fall through to initial store
      }
    }
    const initial = buildInitialStore();
    try {
      fs.writeFileSync(storeFile, JSON.stringify(initial, null, 2), "utf8");
    } catch {
      memoryStore = initial;
    }
    return initial;
  }
  try {
    const raw = fs.readFileSync(storeFile, "utf8");
    return JSON.parse(raw);
  } catch {
    const initial = buildInitialStore();
    try {
      fs.writeFileSync(storeFile, JSON.stringify(initial, null, 2), "utf8");
    } catch {
      memoryStore = initial;
    }
    return initial;
  }
}

export function writeStore(store) {
  memoryStore = store;
  const storeFile = getStoreFile();
  if (!storeFile) return store;
  try {
    const tmpFile = `${storeFile}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), "utf8");
    fs.renameSync(tmpFile, storeFile);
  } catch {
    // Ignore write failure on restricted environments; memoryStore retains updates
  }
  return store;
}

export function appendActivityLog(store, { action, module, summary, actor }) {
  if (!Array.isArray(store.activityLogs)) {
    store.activityLogs = [];
  }
  store.activityLogs.unshift({
    id: `act-${crypto.randomBytes(6).toString("hex")}`,
    action,
    module,
    summary,
    actor: actor || "Administrator",
    createdAt: new Date().toISOString(),
  });
  if (store.activityLogs.length > 100) {
    store.activityLogs = store.activityLogs.slice(0, 100);
  }
}

export function readAdmins() {
  const adminsFile = getAdminsFile();
  const candidates = [adminsFile, path.join(LOCAL_DATA_DIR, "admins.json")].filter(Boolean);
  for (const filePath of candidates) {
    if (!fs.existsSync(filePath)) continue;
    try {
      const raw = fs.readFileSync(filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      // Try next source
    }
  }
  return Array.isArray(memoryAdmins) ? memoryAdmins : [];
}

export function writeAdmins(admins) {
  memoryAdmins = admins;
  const adminsFile = getAdminsFile();
  if (!adminsFile) return admins;
  try {
    const tmpFile = `${adminsFile}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(admins, null, 2), "utf8");
    fs.renameSync(tmpFile, adminsFile);
  } catch {
    // Ignore write failure on restricted environments; memoryAdmins retains updates
  }
  return admins;
}

export function parseSeatCount(intakeStr) {
  if (!intakeStr) return 0;
  const match = String(intakeStr).match(/\d+/);
  return match ? Number(match[0]) : 0;
}

export function getDashboardSnapshot() {
  const store = readStore();

  const totalDepartments = store.departments?.length || 0;
  const totalCourses = store.courses?.length || 0;
  const totalFaculty = store.faculty?.length || 0;
  const totalLabs = (store.departments || []).reduce(
    (sum, d) => sum + (d.laboratories?.length || d.labsCount || 0),
    0
  );
  const totalEvents = store.events?.length || 0;
  const totalGallery = store.gallery?.length || 0;
  const totalNotices = (store.notices?.length || 0) + (store.news?.length || 0);
  const totalRecruiters = store.recruiters?.length || 0;
  const totalFacilities = store.facilities?.length || 0;
  const totalIntakeSeats = (store.courses || []).reduce(
    (sum, c) => sum + parseSeatCount(c.intake),
    0
  );

  // Compute real intake by level for charts
  const levelMap = new Map();
  (store.courses || []).forEach((c) => {
    const key = c.level || "Other";
    const prev = levelMap.get(key) || { label: key, courses: 0, seats: 0 };
    prev.courses += 1;
    prev.seats += parseSeatCount(c.intake);
    levelMap.set(key, prev);
  });

  // Compute real department resources (faculty + labs + programs)
  const departmentMetrics = (store.departments || []).map((d) => ({
    name: d.shortName || d.name,
    fullName: d.name,
    faculty: (store.faculty || []).filter((f) => f.departmentId === d.id).length || d.facultyCount || 0,
    labs: (d.laboratories || []).length || d.labsCount || 0,
    programs: (d.programsOffered || []).length,
  }));

  // Compute real gallery distribution by category
  const galleryMap = new Map();
  (store.gallery || []).forEach((g) => {
    const cat = g.category || "General";
    galleryMap.set(cat, (galleryMap.get(cat) || 0) + 1);
  });
  const galleryBreakdown = Array.from(galleryMap.entries()).map(([category, count]) => ({
    category,
    count,
  }));

  return {
    stats: {
      totalDepartments,
      totalCourses,
      totalFaculty,
      totalLabs,
      totalEvents,
      totalGallery,
      totalNotices,
      totalRecruiters,
      totalFacilities,
      totalIntakeSeats,
      totalAdmissions: store.admissions?.length || 0,
      totalEnquiries:
        (store.admissionEnquiries?.length || 0) +
        (store.contactMessages?.length || 0),
    },
    placementHighlights: store.placementHighlights || [],
    packageBands: store.packageBands || [],
    intakeByLevel: Array.from(levelMap.values()),
    departmentMetrics,
    galleryBreakdown,
    recentEvents: (store.events || []).slice(0, 5),
    recentNotices: (store.notices || []).slice(0, 5),
    recentEnquiries: [
      ...(store.admissionEnquiries || []).map((e) => ({ ...e, kind: "Admission Enquiry" })),
      ...(store.contactMessages || []).map((m) => ({ ...m, kind: "Contact Message" })),
    ].slice(0, 5),
    recentActivity: (store.activityLogs || []).slice(0, 8),
  };
}

