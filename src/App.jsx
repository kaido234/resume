import React from "react";
import "./App.css";
import profileImg from "/profile.jpg"; // if in public folder

export default function App() {
  return (
    <div className="resume-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="profile-img-container">
          <img src={profileImg} alt="Profile" className="profile-img" />
        </div>
        <h2 className="name">Dave Isip</h2>

        <div className="contact">
          <h3>Contact</h3>
          <p><strong>Address</strong><br/>Malauli Masantol Pampanga</p>
          <p><strong>Phone</strong><br/>+639751856373</p>
          <p><strong>E-mail</strong><br/>dvbisip.student@ua.edu.ph</p>
        </div>

        <div className="skills">
          <h3>Skills</h3>
          <ul>
            <li>Skilled in Python,java, and Javascript for software and web dev </li>
            <li>Knowledgeable in database management using MySQL and SQL queries</li>
            <li>Efficient in networking configuration,including subnetting,routing, and trouble shooting </li>
            <li>Strong technical problem solving, communication and interpersonal skills</li>
            <li></li>
          </ul>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <p className="summary">
          Motivated IT with a backround in programming, database, and
          networking.Skilled in developing web applications, managing databases,
          and configuring networks.Dedicated to creating workable solutions and
          quick to pick up new technology.
      
        </p>

        <section>
          <h2>Education</h2>
          <p>
            <strong>Bachelor of Science in Information Technology</strong><br />
            University of the Assumption - City of sanfernando
          </p>
          <p>
            <strong></strong><br />
            
          </p>
        </section>

        <section>
          <h2>Experience</h2>
          <p>
            <span className="years">2027 - 2029 </span><br />
            <strong>IT interm</strong><br />
            CloudStaff, Inc.
            <ul>
              <li>Assisted in setting up and debugging networks.</li>
              <li>Helped update systems and install application</li>
              
            </ul>
          </p>

          <p>
            <span className="years">2029 - present</span><br />
            <strong>Network & Systems Administrator</strong><br />
            University Of The Assumption, San Fernando, Pampanga
            <ul>
              <li>Create and manage software programs.</li>
              <li>Set up and manage security, routing, and networks</li>
              <li>Create and manage databases for business systems.</li>
            </ul>
          </p>

          <p>
            <span className="years"></span><br />
            <strong></strong><br />
            
            <ul>
              <li></li>
              
            </ul>
          </p>
        </section>
      </div>
    </div>
  );
}
