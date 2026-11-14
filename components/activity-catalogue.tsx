import { includedActivities, arrangedActivities } from "@/lib/activities";
export function ActivityCatalogue() {
  return (
    <>
      <section id="included-activities" className="activity-catalogue">
        <span className="eyebrow">GAMES & ACTIVITIES</span>
        <h3>More ways to play.</h3>
        <p>
          Explore our games and activities. Contact us to confirm what is
          included in your chosen stay or day outing, available equipment and
          supervised activity times.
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
          Optional paid activities are listed below. Contact us for activity
          availability, age, height and health requirements, and supervised
          timings.
        </p>
      </section>
    </>
  );
}
