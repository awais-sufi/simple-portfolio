import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import profileImage from '../assets/images/profile.jpg';
import '../assets/styles/Main.scss';

function Main() {
  return (
    <div className="about-section">
      <div className="image-wrapper">
        <img src={profileImage} alt="Awais Ali" />
      </div>
      <div className="content">
        <div className="social_icons">
          <a href="https://github.com/awais-sufi" target="_blank" rel="noreferrer"><GitHubIcon/></a>
          <a href="https://linkedin.com/in/awaisali-exe1" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
        </div>
        <h1>Awais Ali</h1>
        <p>Software Engineer · Full-Stack Developer · AI/ML Enthusiast</p>

        <div className="mobile_social_icons">
          <a href="https://github.com/awais-sufi" target="_blank" rel="noreferrer"><GitHubIcon/></a>
          <a href="https://linkedin.com/in/awaisali-exe1" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
        </div>
      </div>
    </div>
  );
}

export default Main;