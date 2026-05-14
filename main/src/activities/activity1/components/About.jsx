import React from 'react'

const teamMembers = [
  { name: 'Ralph Cupat', role: 'Lead Developer', bio: 'Amateur Full-Stack Developer' },
  { name: 'Tom Aniban', role: 'Team Leader', bio: 'CEO and Team Leader' },
  { name: 'Denn Talon Beracis', role: 'Developer', bio: 'Web and Game Developer' },
  { name: 'Mary Rose Beltran', role: 'Lead Designer', bio: 'Creative Design Expert' },
  { name: 'Earone Raz', role: 'Designer', bio: 'Web Designer and Developer' },
]

const About = () => {
  return (
    <section id="about" className="about">
      <h2 className="section-title">About Us</h2>
      
      <div className="about-grid">
        <div className="about-info">
          <h3>Our Story</h3>
          <p>
            We are BSIT students studying in Northwest Samar State University aiming to become professionals in the IT industries. 
          </p>
          <p>
            We believe every business deserves a great online presence. 
            That's why we work closely with our clients to bring their 
            vision to life.
          </p>
          
          <div className="stats">
            <div className="stat">
              <h4>20+</h4>
              <p>Projects Done</p>
            </div>
            <div className="stat">
              <h4>10+</h4>
              <p>Happy Clients</p>
            </div>
            <div className="stat">
              <h4>2+</h4>
              <p>Years Experience</p>
            </div>
          </div>
        </div>

        <div className="team">
          <h3>Our Team</h3>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="avatar">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h4>{member.name}</h4>
                <p className="role">{member.role}</p>
                <p className="bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About