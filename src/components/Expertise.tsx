import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDatabase, faChartLine, faCode } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const dataAnalysisTools = [
    "Python",
    "SQL",
    "R",
    "MATLAB",
    "Golang",
    "Tableau",
    "Power BI",
    "Excel",
    "SPSS"
];

const technicalSkills = [
    "Requirements Gathering",
    "Data Flow Analysis",
    "Report Writing",
    "Technical Documentation",
    "Statistical Modeling"
];

const softSkills = [
    "Communication",
    "Teamwork",
    "Problem Solving",
    "Stakeholder Management",
    "Data Exploration",
    "Health Care Analytics"
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faDatabase} size="3x"/>
                    <h3>Data Analysis</h3>
                    <p>Strong expertise in quantitative and qualitative analysis, statistical modeling, and data exploration. Experienced in collecting, analyzing, and interpreting complex datasets.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tools & Technologies:</span>
                        {dataAnalysisTools.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faCode} size="3x"/>
                    <h3>Technical Documentation</h3>
                    <p>Proven experience in drafting technical documentation, requirements gathering, and data flow analysis. Expert in creating comprehensive reports and documentation.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Skills:</span>
                        {technicalSkills.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faChartLine} size="3x"/>
                    <h3>Professional Skills</h3>
                    <p>Strong background in health care data analytics and operational data platforms. Excellent communication and problem-solving abilities with focus on stakeholder management.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Competencies:</span>
                        {softSkills.map((label, index) => (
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