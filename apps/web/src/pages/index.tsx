import React from 'react';
import Navbar from '../components/Navbar';

const Home: React.FC = () => {
  return (
    <div>
      <Navbar />
      <header className="hero">
        <h1>Welcome to the Vision Advocate Network</h1>
        <p>Your platform for advocacy and community engagement.</p>
      </header>
      <section className="about">
        <h2>About Us</h2>
        <p>
          The Vision Advocate Network is dedicated to empowering individuals and communities through advocacy, education, and support.
        </p>
      </section>
      <section className="upcoming-events">
        <h2>Upcoming Events</h2>
        <ul>
          <li>Event 1: Advocacy Workshop - Date</li>
          <li>Event 2: Community Gathering - Date</li>
          <li>Event 3: Fundraising Event - Date</li>
        </ul>
      </section>
    </div>
  );
};

export default Home;