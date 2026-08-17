import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faRobot, faMobileAlt } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const frontendSkills = [
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "JavaScript"
];

const backendSkills = [
    "Node.js",
    "NestJS",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Supabase"
];

const aiMlSkills = [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Git",
    "GitHub",
    "Docker",
    "Linux",
    "Nginx"
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faMobileAlt} size="3x"/>
                    <h3>Web & Mobile Applications</h3>
                    <p>Building modern, responsive web and mobile applications with a focus on user experience and performance. Experienced in cross-platform development.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Frontend:</span>
                        {frontendSkills.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faCode} size="3x"/>
                    <h3>Full-Stack Development</h3>
                    <p>Designing and implementing scalable backend services and APIs. Proficient in database design, authentication, and deployment strategies.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Backend & Database:</span>
                        {backendSkills.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faRobot} size="3x"/>
                    <h3>AI & Machine Learning</h3>
                    <p>Exploring artificial intelligence and machine learning concepts. Building models, analyzing data, and experimenting with open-source AI tools and frameworks.</p>
                    <div className="flex-chips">
                        <span className="chip-title">AI/ML & Tools:</span>
                        {aiMlSkills.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;