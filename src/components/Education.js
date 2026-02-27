
function Education() {
  return (
    <div className="edu-grid">
      <article className="info-card">
        <p className="eyebrow">Education</p>
        <h2 className="section-title">Chiang Mai University</h2>
        <p>
          Bachelor of Science in Software Engineering (2023 - Present)<br />
          GPA: 4.0<br />
          Expected Graduation: March 2027
        </p>
      </article>

      <article className="info-card">
        <p className="eyebrow">Certificates</p>
        <h2 className="section-title">AI & Data Learning</h2>
        <ul className="plain-list">
          <li>Machine Learning Specialization - Coursera (2022)</li>
          <li>Deep Learning Specialization - Coursera (2022)</li>
          <li>ASEAN Data Science Explorers 2024 Enablement Session</li>
          <li>Digital Creative Hackathon 2024 Participant</li>
        </ul>
      </article>
    </div>
  );
}

export default Education;
