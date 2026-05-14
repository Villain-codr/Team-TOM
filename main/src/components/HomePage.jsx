import { useNavigate } from "react-router-dom";

export default function HomePage({ activities }) {
  const navigate = useNavigate();

  const teamMembers = [
    { name: "Tom Aniban", role: "Team Leader" },
    { name: "Bentalon Beracis", role: "Developer" },
    { name: "Earon Raz", role: "Designer" },
    { name: "Mary Rose Beltran", role: "Lead Designer" },
    { name: "Ralph Cupat", role: "Lead Developer" },
  ];

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Team Tom</h1>
        <p>Interactive Activity Compilation</p>
      </header>

      <section className="team-section">
        <div className="team-section-label">Our Team</div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-avatar">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div className="team-name">{member.name}</div>
              <div className="team-role">{member.role}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="section-title">Activities</div>
        <div className="activities-grid">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="activity-card"
              onClick={() => navigate(`/activity/${activity.id}`)}
            >
              <div
                className="card-icon"
                style={{ backgroundColor: activity.color }}
              >
                {activity.icon}
              </div>
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
              <button
                className="open-btn"
                style={{ backgroundColor: activity.color }}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/activity/${activity.id}`);
                }}
              >
                Launch
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
