
"use client";

import { useState } from "react";
import {
  Activity,
  Baby,
  Brain,
  Bone,
  CalendarDays,
  CheckCircle,
  Clock,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Eye,
  Microscope,
  Building2,
  Ambulance,
  Pill,
  BedDouble,
  ArrowRight,
  X,
} from "lucide-react";

const doctors = [
  {
    name: "Dr. Shahbar Saifi",
    specialty: "Pediatrics & Neonatology",
    qualification: "MBBS, DCH • Fellowship in Neonatology",
  },
  {
    name: "Dr. Imrana Akhtar",
    specialty: "Obstetrics & Gynecology",
    qualification: "MBBS, MS (OBS & Gynecology)",
  },
  {
    name: "Dr. Sakil Ahmed",
    specialty: "General Physician",
    qualification: "MBBS, FFM, FDM",
  },
  {
    name: "Dr. Nabab Khan",
    specialty: "Senior RMO",
    qualification: "BAMS",
  },
  {
    name: "Dr. Rashmi",
    specialty: "Obstetrics & Gynecology",
    qualification: "MBBS, MS (OBS & Gynecology)",
  },
  {
    name: "Dr. Iram Habeeb",
    specialty: "Obstetrics & Gynecology / Senior RMO",
    qualification: "BUMS, MD (OBS & Gynae)",
  },
  {
    name: "Dr. Viqar",
    specialty: "General & Laparoscopic Surgery",
    qualification: "MBBS, MS",
  },
  {
    name: "Dr. Iqra Saifi",
    specialty: "Obstetrics & Gynecology / RMO",
    qualification: "BUMS",
  },
  {
    name: "Dr. Asma Baseer",
    specialty: "Obstetrics & Gynecology",
    qualification: "MBBS, MS (OBS & Gynecology)",
  },
  {
    name: "Dr. Reetu",
    specialty: "Obstetrics & Gynecology",
    qualification: "MBBS, MS (OBS & Gynecology)",
  },
  {
    name: "Dr. Danish Hussain",
    specialty: "Urology & Surgery",
    qualification: "MBBS, MS",
  },
  {
    name: "Dr. Istikhar Ahmed",
    specialty: "Gastroenterology",
    qualification: "MBBS, MS",
  },
  {
    name: "Dr. Zameer",
    specialty: "Anesthesia & Critical Care",
    qualification: "MBBS, MD",
  },
  {
    name: "Dr. Nadeem",
    specialty: "Orthopedic Surgery",
    qualification: "MBBS, MS",
  },
  {
    name: "Dr. Sameena Asfaq",
    specialty: "Cardiology",
    qualification: "MBBS, MD",
  },
  {
    name: "Dr. Nida",
    specialty: "Obstetrics & Gynecology",
    qualification: "MBBS, MS (OBS & Gynecology)",
  },
  {
    name: "Dr. Abdul Qadir",
    specialty: "Ophthalmology",
    qualification: "MBBS, DOMS",
  },
  {
    name: "Dr. Naeem Ahmad Siddiqui",
    specialty: "ENT",
    qualification: "MBBS, DNB",
  },
];

const services = [
  {
    icon: Baby,
    title: "Pediatrics",
    description:
      "Specialized healthcare and treatment for infants, children and young patients.",
  },
  {
    icon: HeartPulse,
    title: "Cardiology",
    description:
      "Heart health services with attention to diagnosis and patient care.",
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description:
      "Care for bones, joints, muscles and orthopedic conditions.",
  },
  {
    icon: Brain,
    title: "Neurology",
    description:
      "Medical consultation and care for brain and nervous system conditions.",
  },
  {
    icon: Stethoscope,
    title: "General Medicine",
    description:
      "General health checkups, medical consultation and treatment.",
  },
  {
    icon: Eye,
    title: "Ophthalmology",
    description:
      "Eye checkups, eye health consultation and treatment services.",
  },
  {
    icon: Activity,
    title: "Dentistry",
    description:
      "Dental consultation and oral healthcare services.",
  },
  {
    icon: Microscope,
    title: "Pathology & Lab",
    description:
      "Diagnostic and laboratory services to support medical care.",
  },
];

const facilities = [
  {
    icon: Ambulance,
    title: "24×7 Emergency",
    description: "Emergency support available around the clock.",
  },
  {
    icon: Pill,
    title: "On-Site Pharmacy",
    description: "Pharmacy facility for patient convenience.",
  },
  {
    icon: BedDouble,
    title: "ICU & Rooms",
    description: "Patient care facilities and room services.",
  },
  {
    icon: Microscope,
    title: "Advanced Diagnostics",
    description: "Diagnostic and laboratory support.",
  },
];

const scrollingDoctors = [...doctors, ...doctors];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleAppointment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      
     <header className="header">
      <div className="header-content">
    <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
      <span className="logo-mark">A+</span>
      <span className="logo-text">
        <strong>APEX HOSPITAL</strong>
        <small>MULTISPECIALITY & CHILD CARE</small>
      </span>
    </a>

    <button
      type="button"
      className="menu-toggle"
      onClick={() => setMenuOpen(!menuOpen)}
      aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={menuOpen}
      aria-controls="main-navigation"
    >
      {menuOpen ? <X size={25} /> : <Menu size={25} />}
    </button>

    <nav
      id="main-navigation"
      className={`navigation ${menuOpen ? "open" : ""}`}
    >
      <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
      <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
      <a href="#doctors" onClick={() => setMenuOpen(false)}>Doctors</a>
      <a href="#services" onClick={() => setMenuOpen(false)}>Specialities</a>
      <a href="#facilities" onClick={() => setMenuOpen(false)}>Facilities</a>
      <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

      <a
        href="#appointment"
        className="header-button"
        onClick={() => setMenuOpen(false)}
      >
        Book Now
      </a>
         </nav>
        </div>
     </header>



      <div className="top-bar">
        <div className="top-bar-content">
          <p>
            <span className="emergency-dot"></span>
            24×7 Emergency Services &nbsp; | &nbsp;
            <a href="tel:+918447772830">
              Call Now: +91 84477 72830
            </a>
          </p>
        </div>
      </div>


      <div className="contact-strip">
        <div className="contact-strip-content">
          <div className="contact-item">
            <MapPin size={14} />
            <span>
              G87Q+Q75, Shamsul Rd, Khadda Colony, Jaitpur,
              New Delhi, Delhi 110044
            </span>
          </div>

          <div className="contact-right">
            <div className="contact-item">
              <Clock size={14} />
              <span>Open 24 Hours</span>
            </div>

            <div className="contact-item">
              <Mail size={14} />
              <a href="mailto:apex2025hospital@gmail.com">
                apex2025hospital@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>


      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-text">
            <div className="eyebrow">
              Trusted Healthcare in Delhi
            </div>

            <h1>
              Your Health,
              <br />
              <span>Our Priority</span>
            </h1>

            <p>
              Apex Hospital Multispeciality & Child Care delivers
              quality healthcare with compassion, modern facilities
              and patient-focused services.
            </p>

            <div className="hero-buttons">
              <a href="#appointment" className="primary-button">
                Book Appointment <ArrowRight size={18} />
              </a>

              <a
                href="https://wa.me/918447772830"
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                WhatsApp Us
              </a>
            </div>

            <a href="#services" className="explore-link">
              Explore Services <ArrowRight size={17} />
            </a>
          </div>

          <div>
            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1100&q=85"
                alt="Hospital building"
              />
            </div>

            <div className="hero-image-label">
              Quality Healthcare — Patient-focused care
            </div>
          </div>
        </div>
      </section>


      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div>
              <h2>15+</h2>
              <p>Years of Experience</p>
            </div>

            <div>
              <h2>50+</h2>
              <p>Specialist Doctors</p>
            </div>

            <div>
              <h2>20K+</h2>
              <p>Happy Patients</p>
            </div>

            <div>
              <h2>24×7</h2>
              <p>Emergency Care</p>
            </div>
          </div>
        </div>
      </section>


      <section className="highlights-section">
        <div className="container">
          <div className="highlights-grid">
            <div>
              <Pill />
              <p>On-Site Pharmacy</p>
            </div>

            <div>
              <Ambulance />
              <p>24×7 Emergency</p>
            </div>

            <div>
              <Baby />
              <p>Child Care Unit</p>
            </div>

            <div>
              <Microscope />
              <p>Advanced Diagnostics</p>
            </div>

            <div>
              <BedDouble />
              <p>ICU & Rooms</p>
            </div>
          </div>
        </div>
      </section>


      <section className="services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">Our Medical Services</div>
            <h2>Our Specialities</h2>
            <p>
              Comprehensive medical services designed to support
              your health and well-being.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div className="service-card" key={index}>
                  <div className="service-icon">
                    <Icon />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      <section className="doctors-section" id="doctors">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">Meet Our Medical Team</div>
            <h2>Our Specialist Doctors</h2>
            <p>
              Meet the doctors listed for Apex Hospital's
              medical specialities.
            </p>
          </div>

          <div className="doctor-slider">
            {scrollingDoctors.map((doctor, index) => (
              <div className="doctor-card" key={`${doctor.name}-${index}`}>
                <div className="doctor-avatar">
                  <UserRound />
                </div>

                <div className="doctor-info">
                  <h3>{doctor.name}</h3>
                  <p>{doctor.specialty}</p>
                  <span>{doctor.qualification}</span>
                  <a href="#appointment">Book Appointment</a>
                </div>
              </div>
            ))}
          </div>

          <a href="#appointment" className="doctor-view-all">
            Book an Appointment <ArrowRight size={17} />
          </a>
        </div>
      </section>


      <section className="about-section" id="about">
        <div className="about-content">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
              alt="Healthcare professional in hospital"
            />
          </div>

          <div className="about-text">
            <div className="eyebrow">About Apex Hospital</div>

            <h2>Healthcare With Care & Compassion</h2>

            <p>
              Apex Hospital Multispeciality & Child Care aims to
              provide patient-focused healthcare services in a
              supportive environment.
            </p>

            <p>
              Our focus is on accessible medical care, a range of
              specialities and attention to the needs of patients
              and their families.
            </p>

            <ul>
              <li>Patient-focused healthcare services</li>
              <li>Multiple medical specialities</li>
              <li>Emergency support available 24×7</li>
              <li>Dedicated child care services</li>
            </ul>

            <a href="#appointment" className="primary-button">
              Contact Our Team <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>


      <section className="facilities-section" id="facilities">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">Hospital Facilities</div>
            <h2>Our Facilities</h2>
            <p>
              Facilities designed to support patient comfort
              and medical care.
            </p>
          </div>

          <div className="facilities-grid">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;

              return (
                <div className="facility-card" key={index}>
                  <div className="service-icon">
                    <Icon />
                  </div>

                  <div className="facility-info">
                    <h3>{facility.title}</h3>
                    <p>{facility.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
      <section className="appointment-section" id="appointment">
        <div className="appointment-content">
          <div className="appointment-heading">
            <div className="eyebrow">Get In Touch</div>
            <h2>Book an Appointment</h2>
            <p>
              Fill in your details to prepare an appointment request.
            </p>
          </div>

          {submitted ? (
            <div className="success-message">
              <CheckCircle size={22} />
              Your request has been submitted in this demo.
              Please contact the hospital directly to confirm
              an appointment.
            </div>
          ) : (
            <form className="appointment-form" onSubmit={handleAppointment}>
              <div className="form-group">
                <label htmlFor="patient-name">Full Name</label>
                <input
                  id="patient-name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="patient-phone">Phone Number</label>
                <input
                  id="patient-phone"
                  type="tel"
                  placeholder="Enter phone number"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="patient-email">Email Address</label>
                <input
                  id="patient-email"
                  type="email"
                  placeholder="Enter email address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="appointment-date">Appointment Date</label>
                <input
                  id="appointment-date"
                  type="date"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="department">Select Speciality</label>
                <select id="department" required defaultValue="">
                  <option value="" disabled>Select speciality</option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="patient-message">Message</label>
                <textarea
                  id="patient-message"
                  placeholder="Write your message"
                />
              </div>

              <button type="submit">
                Submit Appointment Request <ArrowRight size={17} />
              </button>
            </form>
          )}
        </div>
      </section>

    

      <section className="contact-section" id="contact">
        <div className="section-heading">
          <div className="eyebrow">Contact Apex Hospital</div>
          <h2>Get In Touch With Us</h2>
          <p>
            Contact us for hospital information and assistance.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-details">
            <h3>Hospital Information</h3>

            <p>
              <MapPin size={19} />
              G87Q+Q75, Shamsul Rd, Khadda Colony,
              Jaitpur, New Delhi, Delhi 110044
            </p>

            <a href="tel:+918447772830">
              <Phone size={19} />
              +91 84477 72830
            </a>

            <a href="mailto:apex2025hospital@gmail.com">
              <Mail size={19} />
              apex2025hospital@gmail.com
            </a>

            <p>
              <Clock size={19} />
              Open 24 Hours
            </p>
          </div>

          <div className="contact-details">
            <h3>Find Our Location</h3>

            <p>
              Visit Apex Hospital at the Jaitpur address
              listed above.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=G87Q%2BQ75%2C+Shamsul+Rd%2C+Jaitpur%2C+New+Delhi"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Get Directions <ArrowRight size={17} />
            </a>

            <a href="tel:+918447772830" className="secondary-button">
              Call Hospital <Phone size={17} />
            </a>
          </div>
        </div>
      </section>

     

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              Apex Hospital
            </div>

            <p>
              Multispeciality & Child Care.
              Patient-focused healthcare services.
            </p>

            <p>
              Quality care and support for patients and families.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#doctors">Our Doctors</a>
            <a href="#services">Specialities</a>
            <a href="#facilities">Facilities</a>
          </div>

          <div>
            <h3>Contact Us</h3>
            <a href="tel:+918447772830">+91 84477 72830</a>
            <a href="mailto:apex2025hospital@gmail.com">
              Email Hospital
            </a>
            <a href="#contact">Our Location</a>
            <a href="#appointment">Book Appointment</a>
          </div>
        </div>
        <div className="copyright">
           © 2026 Apex Hospital. All Rights Reserved.
        </div>
        
      </footer>
    </main>
  );
}
