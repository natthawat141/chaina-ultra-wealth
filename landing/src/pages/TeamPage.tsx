import { useLayoutEffect } from "react";
import monogram from "../../assets/monogram.svg";
import firstPortrait from "../../assets/team/portrait-01.webp";
import secondPortrait from "../../assets/team/portrait-02.webp";
import CourseName, { COURSE_NAME } from "../components/common/CourseName";

export default function TeamPage() {
  useLayoutEffect(() => {
    document.title = `ทีมงาน — ${COURSE_NAME}`;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="team-page" lang="th" aria-labelledby="team-title">
      <div className="team-content">
        <header className="team-heading">
          <h1 id="team-title">ทีมงาน</h1>
          <div className="team-brand" lang="en">
            <img src={monogram} width="34" height="36" alt="" />
            <span>
              <CourseName />
            </span>
          </div>
        </header>
        <ul className="team-portraits" role="list" aria-label="ภาพทีมงาน">
          <li className="team-portrait">
            <img
              src={firstPortrait}
              alt="ภาพครึ่งตัวของสมาชิกทีมในเสื้อสูทสีดำและเสื้อสีขาว"
            />
          </li>
          <li className="team-portrait">
            <img
              src={secondPortrait}
              alt="ภาพครึ่งตัวของสมาชิกทีมในเสื้อสูทสีดำ เสื้อเชิ้ตสีฟ้า และแว่นตา"
            />
          </li>
        </ul>
      </div>
    </main>
  );
}
