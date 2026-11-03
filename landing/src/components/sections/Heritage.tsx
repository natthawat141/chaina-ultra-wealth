import { Link } from "react-router";
import { selectedArchivePhotos } from "../../data/content";
import ScrollEmphasis from "../common/ScrollEmphasis";

export default function Heritage() {
  return (
    <section
      className="heritage-section px-[7vw] pt-[110px] pb-[100px] bg-porcelain text-wine max-[760px]:px-[25px] max-[760px]:pt-[75px] max-[760px]:pb-[80px]"
      id="heritage"
      aria-labelledby="heritage-title"
    >
      <div className="heritage-heading grid grid-cols-2 gap-[8vw] items-start max-[1100px]:grid-cols-1 max-[1100px]:gap-[25px] max-[760px]:gap-[24px]">
        <h2 id="heritage-title">ประสบการณ์ของทีมผู้จัด</h2>
        <ScrollEmphasis
          phrases={[
            "จาก 2morrow Scaler และ BullMoon Exclusive ",
            "สู่การเชื่อมผู้บริหารและเจ้าของธุรกิจจีน–ไทย ",
            "ให้ได้เรียนรู้ แลกเปลี่ยน และรู้จักกันมากขึ้น",
          ]}
        />
      </div>
      <div className="heritage-stats">
        <div>
          <strong>8+</strong>
          <span>ปีของประสบการณ์จัดหลักสูตร</span>
        </div>
        <div>
          <strong>500+</strong>
          <span>ผู้เข้าร่วมสะสมจากหลักสูตรที่ผ่านมา</span>
        </div>
        <p>
          ประสบการณ์ในการจัดหลักสูตรและเชื่อมโยงผู้บริหาร
          เป็นรากฐานสำคัญที่ทีมผู้จัดนำมาต่อยอดในหลักสูตรนี้
        </p>
      </div>
      <div className="heritage-photos grid grid-cols-2 gap-[30px] mb-[32px] max-[760px]:grid-cols-1 max-[760px]:gap-[28px] max-[760px]:mb-[30px]">
        {selectedArchivePhotos.map((photo, index) => (
          <figure key={photo.src}>
            <Link
              className="archive-photo-button"
              to="/gallery"
              aria-label={`เปิดคลังภาพ: ${photo.caption}`}
            >
              <div
                className="heritage-image-drift"
                data-scroll-image={index === 0 ? true : undefined}
                data-parallax-limit="16"
                data-parallax-speed="0.08"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                />
              </div>
            </Link>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <Link
        className="editorial-link text-button heritage-gallery-link"
        to="/gallery"
      >
        ชมภาพจากหลักสูตรที่ผ่านมา
      </Link>
    </section>
  );
}
