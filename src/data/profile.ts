// src/data/profile.ts

export type StudentProfile = {
  major: string;
  year: string;
  interests: string[];         // tags like "IB recruiting", "research"
  difficultyPreference: number; // 1–5
  workloadTolerance: number;    // 1–5
};

const DEFAULT_PROFILE: StudentProfile = {
  major: "Undeclared",
  year: "Freshman",
  interests: [],
  difficultyPreference: 3,
  workloadTolerance: 3,
};

export function loadProfile(): StudentProfile {
  try {
    const raw = localStorage.getItem("student_profile");
    if (!raw) return DEFAULT_PROFILE;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: StudentProfile) {
  localStorage.setItem("student_profile", JSON.stringify(profile));
}
