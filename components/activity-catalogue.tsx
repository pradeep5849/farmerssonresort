import { includedActivities, arrangedActivities } from "@/lib/activities";
export function ActivityCatalogue() {
  return (
    <>
      <section id="included-activities" className="activity-catalogue">
        <span className="eyebrow">PUBLISHED AS INCLUDED IN PACKAGES</span>
        <h3>More ways to play.</h3>
        <p>
          The resort lists these games and activities as included in its
          published packages. Confirm the inclusions for your chosen stay or day
          outing, available equipment and supervised activity times.
        </p>
        <div className="catalogue-grid">
          {includedActivities.map((g) => (
            <article key={g.title}>
              <h4>{g.title}</h4>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="activity-catalogue" id="arranged-experiences">
        <span className="eyebrow">SCHEDULE & CHARGES ON ENQUIRY</span>
        <h3>Stay for the experience.</h3>
        <div className="catalogue-grid">
          {arrangedActivities.map((g) => (
            <article key={g.title}>
              <h4>{g.title}</h4>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <p>{g.condition}</p>
            </article>
          ))}
        </div>
        <p className="fine-print">
          Published paid extras are listed separately below. Age, height, health
          and supervision restrictions are not consistently published; ask the
          team before choosing an activity. Do not assume an activity is
          operating on your date.
        </p>
      </section>
    </>
  );
}
