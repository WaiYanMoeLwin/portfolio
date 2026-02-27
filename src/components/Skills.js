import React from 'react';

const skillGroups = [
  {
    title: 'Programming Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript']
  },
  {
    title: 'Frameworks & Libraries',
    items: ['Vue.js', 'Spring Boot', 'Pandas', 'NumPy', 'Scikit-learn', 'spaCy', 'PyTorch', 'TensorFlow', 'Tailwind CSS']
  },
  {
    title: 'Tools & Platforms',
    items: ['GitHub', 'Docker', 'AWS EC2', 'Postman', 'APIDog']
  }
];

function Skills() {
  return (
    <div>
      <p className="eyebrow">Skills</p>
      <h2 className="section-title">Technical Stack</h2>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <article className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-cloud">
              {group.items.map((skill) => (
                <span key={skill} className="skill-pill">{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Skills;
