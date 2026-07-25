import React from "react";
import SectionHeading from "./SectionHeading";
import leetcodeLogo from "../assets/leetcode.png";
import codeforcesLogo from "../assets/codeforces.png";
import codechefLogo from "../assets/codechef.png";
import gfgLogo from "../assets/geeksforgeeks.png";
import githubLogo from "../assets/github.png";

export default function CodingProfiles() {
  const profiles = [
    { name: "LeetCode", handle: "Kanav_05", imgSrc: leetcodeLogo, link: "https://leetcode.com/u/Kanav_05/" },
    { name: "GitHub", handle: "Kanavpreet-Singh", imgSrc: githubLogo, link: "https://github.com/Kanavpreet-Singh" },
    { name: "GeeksforGeeks", handle: "kanavpreet5pe0", imgSrc: gfgLogo, link: "https://www.geeksforgeeks.org/user/kanavpreet5pe0/" },
    { name: "CodeChef", handle: "kanavpreet2005", imgSrc: codechefLogo, link: "https://www.codechef.com/users/kanavpreet2005" },
    { name: "Codeforces", handle: "KPsingh05", imgSrc: codeforcesLogo, link: "https://codeforces.com/profile/KPsingh05" },
  ];

  return (
    <section id="profiles" className="px-6 md:px-12 py-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading index="05" eyebrow="profiles" title="Where I code" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((profile, index) => (
            <a
              key={profile.name}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group flex items-center gap-4 rounded-2xl border border-accent/15 bg-bg-soft/60 backdrop-blur-sm p-5 shadow-[0_12px_35px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
              style={{ transitionDelay: `${(index % 3) * 70}ms` }}
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] p-2.5 transition-colors group-hover:border-accent/30">
                <img src={profile.imgSrc} alt="" className="h-full w-full object-contain" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-semibold text-text group-hover:text-accent transition-colors">
                  {profile.name}
                </p>
                <p className="font-mono text-xs text-muted truncate">@{profile.handle}</p>
              </div>
              <span className="ml-auto text-accent/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
