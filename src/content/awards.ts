import mercaviaCert from "@/assets/award_mercavia_top7.jpg";
import nttCert from "@/assets/award_ntt_first_prize.jpg";
import startupArenaCert from "@/assets/award_startup_arena_top7.jpg";
import vnuCert from "@/assets/award_vnu_promising_idea.jpg";

type Award = {
  result: string;
  competition: string;
  detail: string;
  cert: string;
  tape: "butter" | "blush" | "powder" | "sage";
  tilt: number;
};

export const AWARDS: Award[] = [
  {
    result: "First Prize",
    competition: "Students with Startup Ideas",
    detail: "Nguyen Tat Thanh School · Nov 2026",
    cert: nttCert,
    tape: "butter",
    tilt: -1.2,
  },
  {
    result: "Promising Idea Award",
    competition: "VNU Innovation & Startup Competition",
    detail: "Vietnam National University, Hanoi · with ApplySpark · Dec 2026",
    cert: vnuCert,
    tape: "powder",
    tilt: 1,
  },
  {
    result: "Top 7 Finalist",
    competition: "Startup Arena (Đấu Trường Khởi Nghiệp)",
    detail: "Hanoi · Nov 2026",
    cert: startupArenaCert,
    tape: "blush",
    tilt: 1.2,
  },
  {
    result: "Top 7",
    competition: "Mercavia: The Hidden Variable Challenges",
    detail: "The Econobuzz",
    cert: mercaviaCert,
    tape: "sage",
    tilt: -1,
  },
];
