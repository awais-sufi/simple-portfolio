import React from "react";
import handwashingImg from "../assets/images/projects/handwashing.png";
import housingBAImg from "../assets/images/projects/housing-buenos-aires.png";
import abTestingImg from "../assets/images/projects/ab-testing.png";
import airQualityImg from "../assets/images/projects/air-quality.png";
import housingMexicoImg from "../assets/images/projects/housing-mexico.png";
import earthquakeImg from "../assets/images/projects/earthquake-nepal.png";
import groceryImg from "../assets/images/projects/product-analysis.png";
import customerSegImg from "../assets/images/projects/customer-segmentation.png";
import bankruptcyImg from "../assets/images/projects/bankruptcy-poland.png";
import electricMopedImg from "../assets/images/projects/electric-moped.png";
import '../assets/styles/Project.scss';

function Project() {
    const projects = [
        {
            title: "Electric Moped Analysis",
            description: "Developed Python analysis for EMO, enhancing product quality and customer satisfaction by 15%. Created interactive dashboard to visualize key insights and support data-driven optimizations.",
            link: "https://github.com/awais-sufi/DATACAMP--Electric-Moped",
            image: electricMopedImg,
            date: "03/2023 - present"
        },
        {
            title: "A-B Testing at WorldQuant University",
            description: "This project is an example of A/B testing, also known as a randomized controlled experiment. In the private sector, A/B tests are used improve things like email marketing and product pricing.",
            link: "https://github.com/awais-sufi/7.-A-B-TESTING-AT-WORLDQUANT-UNIVERSITY",
            image: abTestingImg,
            date: "02/2022 - present"
        },
        {
            title: "Customer Segmentation Web App",
            description: "Built k-means clustering model to identify key customer segments based on behavioral attributes. Designed and deployed interactive Dash web application to showcase persona insights. Presented to marketing leadership.",
            link: "https://github.com/awais-sufi/Customer-Segmentation-in-the-US",
            image: customerSegImg,
            date: "02/2022 - 09/2023"
        },
        {
            title: "Air Quality in Nairobi",
            description: "How to get data by querying a MongoDB database. How to prepare time series data for analysis. How to build an autoregression model. How to improve a model by tuning its hyperparameters.",
            link: "https://github.com/awais-sufi/Air-Quality-in-Nairobi",
            image: airQualityImg
        },
        {
            title: "Housing in Mexico Analysis",
            description: "How to organize information using basic Python data structures. How to import data from CSV files and clean it using the pandas library. How to create data visualizations like scatter and box plots.",
            link: "https://github.com/awais-sufi/Project-on-Housing-in-Mexico-main",
            image: housingMexicoImg
        },
        {
            title: "Earthquake Damage in Nepal",
            description: "How to get data by querying a SQL database. How to build a logistic regression model for classification. How to build a decision tree model for classification. How to incorporate ethical considerations.",
            link: "https://github.com/awais-sufi/Earthquake-Damage-in-Nepal",
            image: earthquakeImg
        },
        {
            title: "Bankruptcy in Poland Analysis",
            description: "A model that predicts company bankruptcy. Includes Linux command line navigation, Python file handling, addressing imbalanced data using resampling techniques, and model evaluation using classification metrics.",
            link: "https://github.com/awais-sufi/Project-on-Bankruptcy-in-Poland-main",
            image: bankruptcyImg
        },
        {
            title: "Grocery Store Sales Analysis",
            description: "Statistical analysis project for forecasting grocery store sales. Analyzes metrics including sales by product category, store location, and customer demographics.",
            link: "https://github.com/awais-sufi/Project-Grocery-Store-Sales",
            image: groceryImg
        },
        {
            title: "Housing Prices in Buenos Aires",
            description: "How to create a linear regression model using scikit-learn library. How to build a data pipeline for imputing missing values and encoding categorical features.",
            link: "https://github.com/awais-sufi/Project-on-Predicting-Housing-Prices-in-Buenos-Aires-Argentina-main",
            image: housingBAImg
        },
        {
            title: "Handwashing Discovery Analysis",
            description: "Analysis providing visual insights that reinforce the impact of handwashing on reducing maternal mortality.",
            link: "https://github.com/awais-sufi/Dr.-Semmelweis-and-the-Discovery-of-Handwashing",
            image: handwashingImg
        }
    ];

    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">
            {projects.map((project, index) => (
                <div className="project" key={index}>
                    <a href={project.link} target="_blank" rel="noreferrer">
                        <img src={project.image} className="zoom" alt={project.title} width="100%"/>
                    </a>
                    <a href={project.link} target="_blank" rel="noreferrer">
                        <h2>{project.title}</h2>
                    </a>
                    <p>{project.description}</p>
                </div>
            ))}
        </div>
    </div>
    );
}

export default Project;