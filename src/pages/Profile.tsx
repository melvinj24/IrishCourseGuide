import { useState } from "react";
import Layout from "../components/Layout";
import { loadProfile, saveProfile, StudentProfile } from "../data/profile";
import "./Profile.css";

export default function ProfilePage() {
  const [profile, setProfile] = useState<StudentProfile>(loadProfile());

  function update<K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) {
    setProfile({ ...profile, [key]: value });
  }

  function handleSave() {
    saveProfile(profile);
    alert("Your profile has been saved.");
  }

  return (
    <Layout>
      <div className="profile-container">
        <h1 className="profile-title">Your Student Profile</h1>
        <p className="profile-subtitle">
          This profile helps RateMyCourse ND personalize difficulty warnings, workload expectations,
          and recommendations — tailored to YOU.
        </p>

        <div className="profile-card">
          {/* Major */}
          <label className="label">Major</label>
          <select
            className="input"
            value={profile.major}
            onChange={(e) => update("major", e.target.value)}
          >
            <option>Finance</option>
            <option>Economics</option>
            <option>Marketing</option>
            <option>Accountancy</option>
            <option>Computer Science</option>
            <option>Theology</option>
            <option>Engineering</option>
            <option>Undeclared</option>
          </select>

          {/* Year */}
          <label className="label">Year</label>
          <select
            className="input"
            value={profile.year}
            onChange={(e) => update("year", e.target.value)}
          >
            <option>Freshman</option>
            <option>Sophomore</option>
            <option>Junior</option>
            <option>Senior</option>
          </select>

          {/* Difficulty */}
          <label className="label">Difficulty preference (1 = easy, 5 = love hard classes)</label>
          <input
            className="slider"
            type="range"
            min={1}
            max={5}
            step={1}
            value={profile.difficultyPreference}
            onChange={(e) => update("difficultyPreference", parseInt(e.target.value))}
          />

          {/* Workload */}
          <label className="label">Workload tolerance (1 = light weeks, 5 = heavy OK)</label>
          <input
            className="slider"
            type="range"
            min={1}
            max={5}
            step={1}
            value={profile.workloadTolerance}
            onChange={(e) => update("workloadTolerance", parseInt(e.target.value))}
          />

          {/* Interests */}
          <label className="label">Interests (comma separated)</label>
          <input
            className="input"
            value={profile.interests.join(", ")}
            onChange={(e) =>
              update(
                "interests",
                e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
              )
            }
            placeholder="e.g., IB recruiting, research, marketing, coding"
          />

          <button className="save-btn" onClick={handleSave}>
            Save profile
          </button>
        </div>
      </div>
    </Layout>
  );
}
