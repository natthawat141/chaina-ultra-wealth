import { directors } from "../../data/content";

export default function Directors() {
  return (
    <section
      className="directors-section relative isolate overflow-hidden px-[7vw] pt-[90px] pb-[110px] bg-[#eeebe4] text-wine border-t border-[#4b18281a] max-[760px]:px-[25px] max-[760px]:pt-[65px] max-[760px]:pb-[80px]"
      id="team"
      aria-labelledby="directors-title"
    >
      <h2 id="directors-title">ผู้ดูแลและผู้อำนวยการหลักสูตร</h2>
      <p className="directors-intro">
        ผู้บริหารจากหลากหลายภาคธุรกิจ ร่วมถ่ายทอดประสบการณ์
        และสนับสนุนการสร้างเครือข่ายระหว่างผู้เข้าร่วมหลักสูตร
      </p>
      <div className="directors-grid grid grid-cols-3 gap-[35px] mt-[50px] max-[1100px]:gap-[25px] max-[760px]:grid-cols-1 max-[760px]:gap-[46px] max-[760px]:mt-[35px]">
        {directors.map((director) => (
          <article key={director.name}>
            <div className="director-portrait">
              <img
                src={director.portrait}
                alt={director.name}
                width="800"
                height="1000"
                loading="lazy"
              />
            </div>
            <h3>{director.name}</h3>
            <div className="director-appointment">
              <p className="director-role">{director.role}</p>
              <p className="director-organisation">{director.organisation}</p>
            </div>
            <p className="director-credentials">{director.credentials}</p>
            {director.alternateName && (
              <p className="director-alias">{director.alternateName}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
