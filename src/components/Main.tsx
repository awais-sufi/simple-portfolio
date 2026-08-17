import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import profileImage from '../assets/images/profile.jpg';
import '../assets/styles/Main.scss';

function Main() {
  return (
    <div className="about-section">
      <div className="image-wrapper">
        <img src={profileImage} alt="Steve Mokolo" />
      </div>
      <div className="content">
        <div className="social_icons">
          <a href="https://github.com/MoksDa3rd" target="_blank" rel="noreferrer"><GitHubIcon/></a>
          <a href="https://linkedin.com/in/chibuzor-mokolo-251636146" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
        </div>
        <h1>Steve Mokolo</h1>
        <p>Data Analyst & Computer Engineer</p>

        <div className="mobile_social_icons">
          <a href="https://github.com/MoksDa3rd" target="_blank" rel="noreferrer"><GitHubIcon/></a>
          <a href="https://linkedin.com/in/chibuzor-mokolo-251636146" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
        </div>
      </div>
    </div>
  );
}

export default Main;