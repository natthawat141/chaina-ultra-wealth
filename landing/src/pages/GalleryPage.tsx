import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import Brand from "../components/common/Brand";
import GalleryImage from "../features/gallery/GalleryImage";
import GalleryViewer from "../features/gallery/GalleryViewer";
import { archivePhotos } from "../data/content";
import ScrollEmphasis from "../components/common/ScrollEmphasis";
import usePageMotion from "../hooks/usePageMotion";

export default function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  usePageMotion({
    pageRef,
    heroRef,
    paused: reducedMotion || selectedIndex !== null,
  });

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const [
    group,
    talk,
    discussion,
    participation,
    cohort,
    speaker,
    bullmoon3,
    bullmoon,
  ] = archivePhotos;

  useLayoutEffect(() => {
    document.title = "บันทึกจากหลักสูตรที่ผ่านมา — ChinThai Exclusive";
    const id = window.location.hash.slice(1);
    let active = true;
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!id) titleRef.current?.focus({ preventScroll: true });
    if (id) {
      Promise.allSettled([
        document.fonts.ready,
        document.fonts.load("500 44px Privé"),
        document.fonts.load("400 30px ThaiEditorial"),
      ]).then(() => {
        const target = document.getElementById(id);
        if (active && target)
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - 30,
            behavior: "instant",
          });
      });
    }
    return () => {
      active = false;
    };
  }, []);

  function openPhoto(id: string) {
    const index = archivePhotos.findIndex((photo) => photo.id === id);
    if (index >= 0) setSelectedIndex(index);
  }

  return (
    <div
      ref={pageRef}
      className="gallery-page bg-porcelain text-wine"
      lang="th"
    >
      <header className="gallery-header application-header relative flex items-center justify-center bg-wine text-porcelain px-6 py-6 max-[600px]:py-5">
        <Link
          to="/"
          className="application-back inline-flex items-center no-underline"
        >
          กลับหน้าหลัก
        </Link>
        <Brand className="application-brand" href="/" />
        <Link to="/apply" className="gallery-header-apply">
          สมัครเข้าร่วม
        </Link>
      </header>
      <main>
        <div ref={heroRef} className="gallery-opening">
          <GalleryImage
            photo={talk}
            eager
            motion="panorama"
            onOpen={openPhoto}
            className="gallery-hero"
          >
            <div className="gallery-hero-copy">
              <h1 ref={titleRef} tabIndex={-1}>
                บันทึกจากหลักสูตรที่ผ่านมา
              </h1>
              <p>
                ภาพการเรียนรู้ บทสนทนา และความสัมพันธ์
                <br />
                จาก 2morrow Scaler และ BullMoon Exclusive
              </p>
            </div>
          </GalleryImage>
        </div>
        <nav className="gallery-collections" aria-label="เลือกชมภาพตามหลักสูตร">
          <a href="#scaler-collection">2morrow Scaler</a>
          <a href="#bullmoon-collection">BullMoon Exclusive</a>
        </nav>
        <div className="gallery-story">
          <ScrollEmphasis
            phrases={[
              "เบื้องหลังทุกหลักสูตร ",
              "คือผู้คนที่ได้เรียนรู้ ",
              "แลกเปลี่ยนมุมมอง ",
              "และมีประสบการณ์ร่วมกัน",
            ]}
          />
        </div>
        <section
          className="gallery-collection"
          id="scaler-collection"
          aria-labelledby="scaler-gallery-title"
        >
          <div className="gallery-collection-heading">
            <h2 id="scaler-gallery-title" lang="en">
              2morrow Scaler
            </h2>
            <p>
              พื้นที่แลกเปลี่ยนมุมมองของผู้บริหารและเจ้าของธุรกิจ
              ผ่านการเรียนรู้และประสบการณ์ร่วมกัน
            </p>
          </div>
          <div className="gallery-editorial-grid">
            <GalleryImage
              photo={discussion}
              onOpen={openPhoto}
              className="gallery-wide"
            />
            <GalleryImage
              photo={participation}
              onOpen={openPhoto}
              className="gallery-offset"
              motion="still"
            />
            <GalleryImage
              photo={cohort}
              onOpen={openPhoto}
              className="gallery-panorama"
              motion="panorama"
            />
            <GalleryImage photo={group} onOpen={openPhoto} motion="still" />
            <GalleryImage
              photo={speaker}
              motion="counter"
              onOpen={openPhoto}
              className="gallery-offset"
            />
          </div>
        </section>
        <section
          className="gallery-collection gallery-bullmoon"
          id="bullmoon-collection"
          aria-labelledby="bullmoon-gallery-title"
        >
          <div className="gallery-collection-heading">
            <h2 id="bullmoon-gallery-title" lang="en">
              BullMoon Exclusive
            </h2>
            <p>สื่อจากหลักสูตรที่ผ่านมา อีกส่วนหนึ่งของประสบการณ์ทีมผู้จัด</p>
          </div>
          <div className="gallery-posters grid grid-cols-2 gap-8 max-[760px]:grid-cols-1">
            <GalleryImage photo={bullmoon3} onOpen={openPhoto} motion="still" />
            <GalleryImage photo={bullmoon} onOpen={openPhoto} motion="still" />
          </div>
        </section>
        <section className="gallery-invitation text-center px-6 py-20">
          <h2>รู้จัก ChinThai Exclusive</h2>
          <p>หลักสูตรเชื่อมผู้บริหารและเจ้าของธุรกิจจีน–ไทย</p>
          <div className="flex flex-wrap justify-center gap-7 mt-7">
            <Link to="/" className="application-secondary">
              กลับไปดูหลักสูตร
            </Link>
            <Link to="/apply" className="application-primary">
              สมัครเข้าร่วม
            </Link>
          </div>
        </section>
      </main>
      <footer className="gallery-footer">
        ChinThai Exclusive · ภาพและสื่อจากหลักสูตรที่ผ่านมาของทีมผู้จัด
      </footer>
      <GalleryViewer
        index={selectedIndex}
        onChange={setSelectedIndex}
        onClose={() => setSelectedIndex(null)}
      />
    </div>
  );
}
