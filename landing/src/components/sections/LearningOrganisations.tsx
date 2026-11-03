import { learningOrganisations } from "../../data/content";

export default function LearningOrganisations() {
  return (
    <div className="organisation-learning" aria-label="องค์กรในแผนหลักสูตร">
      <div className="organisation-gallery grid grid-cols-3 gap-6 max-[760px]:grid-cols-1 max-[760px]:gap-9">
        {learningOrganisations.map((item) => (
          <figure key={item.name}>
            <div className="organisation-photo overflow-hidden">
              <div
                className="organisation-image-drift"
                data-scroll-image
                data-parallax-limit="14"
                data-parallax-speed="0.08"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.position }}
                />
              </div>
            </div>
            <figcaption>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="programme-note">
        ภาพประกอบแนวคิด ปรับแต่งด้วย AI · กิจกรรมตามแผนหลักสูตรรอการยืนยัน
      </p>
    </div>
  );
}
