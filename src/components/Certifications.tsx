import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCertificate, faGraduationCap, faAward } from '@fortawesome/free-solid-svg-icons';
import '../assets/styles/Certifications.scss';

function Certifications() {
    const certifications = [
        {
            title: "Data Scientist Associate",
            issuer: "DataCamp",
            link: "https://www.datacamp.com/certificate/DSA0010333336570",
            icon: faCertificate
        },
        {
            title: "Google Analytics Certification",
            issuer: "Google",
            icon: faGraduationCap
        },
        {
            title: "HSE 1,2 & 3 Training",
            issuer: "Health, Safety and Environment",
            icon: faAward
        },
        {
            title: "Marketing Analytics",
            issuer: "Meta",
            icon: faCertificate
        }
    ];

    return (
        <div className="certifications-section" id="certifications">
            <h1>Certifications</h1>
            <div className="certifications-grid">
                {certifications.map((cert, index) => (
                    <div className="certification-card" key={index}>
                        <div className="cert-icon">
                            <FontAwesomeIcon icon={cert.icon} />
                        </div>
                        <h3>{cert.title}</h3>
                        <p>{cert.issuer}</p>
                        {cert.link && (
                            <a href={cert.link} target="_blank" rel="noopener noreferrer">
                                View Certificate
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Certifications;