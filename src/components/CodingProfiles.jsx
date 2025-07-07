import React from "react";
import leetcodeLogo from '../assets/leetcode.png'
import codeforcesLogo from '../assets/codeforces.png'
import codechefLogo from '../assets/codechef.png'
import gfgLogo from '../assets/geeksforgeeks.png'
import githubLogo from '../assets/github.png'
export default function CodingProfiles() {
  const profiles = [
    {
      name: "LeetCode",
      imgSrc: leetcodeLogo,
      link: "https://leetcode.com/u/Kanav_05/",
    },
    {
      name: "GitHub",
      imgSrc: githubLogo,
      link: "https://github.com/Kanavpreet-Singh",
    },
    {
      name: "GeeksforGeeks",
      imgSrc: gfgLogo,
      link: "https://www.geeksforgeeks.org/user/kanavpreet5pe0/",
    },
    {
      name: "CodeChef",
      imgSrc:codechefLogo,
      link: "https://www.codechef.com/users/kanavpreet2005",
    },
    {
      name: "Codeforces",
      imgSrc: codeforcesLogo,
      link: "https://codeforces.com/profile/KPsingh05",
    },
    

  ];

  return (
    <section id="profiles" className="min-h-screen px-6 py-20 bg-bg text-text">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-accent mb-12 text-center">
          My Coding Profiles
        </h2>
        <div className="space-y-10">
          {profiles.map((profile, index) => (
            <div key={index} className="flex items-center justify-between bg-[#0F1E35] p-6 rounded-xl shadow-md flex-col sm:flex-row gap-6">
              <div className="flex items-center gap-4">
                <img src={profile.imgSrc} alt={profile.name} className="w-12 h-12 object-contain" />
                <span className="text-xl font-semibold">{profile.name}</span>
              </div>
              <a
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded border border-accent text-accent hover:bg-accent hover:text-bg transition"
              >
                Visit Profile
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
