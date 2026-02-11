import './App.css'
import emailjs from '@emailjs/browser'
import { useRef, useState } from 'react'

function App() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const smoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    // EmailJS configuration
    const serviceId = 'service_4rw859r';
    const templateId = 'template_83n1a89';
    const publicKey = 'yOpYnaZEmWfP5ihD4';

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then((result) => {
        console.log('Email sent successfully:', result.text);
        setSubmitMessage('Message sent successfully! I\'ll get back to you soon.');
        formRef.current.reset();
        setIsSubmitting(false);
      }, (error) => {
        console.error('Failed to send email:', error.text);
        setSubmitMessage('Failed to send message. Please try again or email me directly.');
        setIsSubmitting(false);
      });
  };

  return (
    <div className="page">
      <header className="nav">
        <div className="nav__logo"></div>
        <nav className="nav__links">
          <a href="#about" onClick={(e) => smoothScroll(e, '#about')}>About</a>
          <a href="#projects" onClick={(e) => smoothScroll(e, '#projects')}>Projects</a>
          <a href="#experience" onClick={(e) => smoothScroll(e, '#experience')}>Experience</a>
        </nav>
        <a href="#contact" className="nav__contact" onClick={(e) => smoothScroll(e, '#contact')}>
          Contact
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero__content">
            <div className="hero__meta">
              <span>© 2026</span>
              <span>Digital Designer — Amsterdam</span>
            </div>

            <h1 className="hero__name">
              <span className="hero__name-line hero__name-line--light">
                KUSHAGRA
              </span>
              <span className="hero__name-line hero__name-line--accent">
                CHAUDHARY
              </span>
            </h1>

            <p className="hero__tagline">
              Crafting digital experiences with purpose &amp; artistry.
            </p>

            <div className="hero__cta-row">
              <button className="hero__cta-primary" onClick={(e) => smoothScroll(e, '#contact')}>Let&apos;s talk</button>
              <button className="hero__cta-secondary" onClick={(e) => smoothScroll(e, '#projects')}>View projects</button>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <p className="about__eyebrow">About Me</p>
          
          <div className="about__header">
            <h2 className="about__title">
              BLENDING UX
              <br />
              THINKING WITH
              <br />
              FRONTEND PRECISION
            </h2>
            <p className="about__aside">
              Designing websites that feel as good as they look.
            </p>
          </div>

          <div className="about__grid">
            <article className="about__item">
              <h3>1. DESIGN PHILOSOPHY</h3>
              <p className="about__item-subtitle">&quot;Where Aesthetics Meet Functionality&quot;</p>
              <p className="about__item-body">
                I believe great design starts with understanding users, not trends.
              </p>
              <p className="about__item-body">
                My goal is to create interfaces that feel simple, intuitive, and meaningful while solving real problems.
              </p>
            </article>

            <article className="about__item">
              <h3>2. MY APPROACH</h3>
              <p className="about__item-subtitle">&quot;Precision, Storytelling &amp; Innovation&quot;</p>
              <p className="about__item-body">
                Every project starts with understanding the story behind it. I take a thoughtful approach, combining design precision, brand storytelling, and innovative problem-solving to create designs that leave a lasting impact.
              </p>
            </article>

            <article className="about__item">
              <h3>3. WHAT DRIVES ME</h3>
              <p className="about__item-subtitle">&quot;Passion for Simplicity &amp; Meaningful Design&quot;</p>
              <p className="about__item-body">
                I believe in less, but better. My goal is to strip away the unnecessary, highlight what truly matters, and build designs that feel effortless yet powerful. Simplicity is not just an aesthetic—it&apos;s an experience.
              </p>
            </article>

            <article className="about__item">
              <h3>4. THE EXPERIENCE</h3>
              <p className="about__item-subtitle">&quot;Blending Emotion with Functionality&quot;</p>
              <p className="about__item-body">
                Design isn&apos;t just about looks—it&apos;s about how it feels. I create experiences that are intuitive, engaging, and emotionally impactful, ensuring every detail enhances both usability and connection.
              </p>
            </article>
          </div>

          <div className="about__footer">
            <span>Want to find more about me?</span>
            <button className="about__cta">
              Read More <span className="about__cta-icon">➜</span>
            </button>
          </div>
        </section>

        <section className="metrics">
          <div className="metrics__inner">
            <div className="metrics__header">
              <h2 className="metrics__title">
                TRACK RECORD OF EXCELLENCE
              </h2>
              <p className="metrics__aside">
                A data-driven reflection of my work and impact.
              </p>
            </div>

            <div className="metrics__grid">
              <article className="metrics__card">
                <h3>PROJECTS COMPLETED</h3>
                <p className="metrics__value metrics__value--accent">7</p>
                <p className="metrics__body">
                  Bringing creative visions to life, one project at a time.
                </p>
              </article>

              <article className="metrics__card">
                <h3>SATISFIED CLIENTS</h3>
                <p className="metrics__value metrics__value--accent">98%</p>
                <p className="metrics__body">
                  Crafting designs that meet and exceed expectations.
                </p>
              </article>

              <article className="metrics__card">
                <h3>YEARS OF EXPERIENCE</h3>
                <p className="metrics__value metrics__value--accent">2+</p>
                <p className="metrics__body">
                  Refining my craft and evolving with design trends.
                </p>
              </article>

              <article className="metrics__card">
                <h3>WEBSITE ENGAGEMENT</h3>
                <p className="metrics__value metrics__value--accent">10+</p>
                <p className="metrics__body">
                  Designs that captivate audiences worldwide.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="projects" className="projects">
          <div className="projects__header">
            <div>
              <p className="projects__eyebrow">[Projects]</p>
              <h2 className="projects__title">
                MY NEWEST
                <br />
                PROJECTS
              </h2>
            </div>
            <p className="projects__aside">
              A showcase of projects that make brands stand out online.
            </p>
          </div>

          <div className="projects__grid">
            <a href="https://evalis-gt.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-card project-card--aero">
              <div className="project-card__overlay">
                <h3 className="project-card__title">
                  EVALIS — EDUCATION PLATFORM
                </h3>
              </div>
            </a>

            <a href="https://real-93g3.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-card project-card--rently">
              <div className="project-card__overlay">
                <h3 className="project-card__title">
                  RK PROPWELL — REAL ESTATE PLATFORM
                </h3>
              </div>
            </a>

            <a href="https://bu-serves.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-card project-card--quomi">
              <div className="project-card__overlay">
                <h3 className="project-card__title">
                  BU-SERVES — SERVICE PLATFORM
                </h3>
              </div>
            </a>
          </div>
        </section>

        <section className="black-page">
          <div className="black-page__content">
            <h2 className="black-page__title">SCREENSHOTS</h2>
            <div className="black-page__box">
              <img src="/screenshot-evalis.jpg" alt="Evalis Platform" className="screenshot-img" />
              <img src="/screenshot-rk.jpg" alt="RK Propwell Platform" className="screenshot-img" />
              <img src="/screenshot-buserves.jpg" alt="BU-Serves Platform" className="screenshot-img" />
            </div>
          </div>
        </section>

        <section id="experience" className="black-page">
          <div className="black-page__content">
            <h2 className="black-page__title">EXPERIENCE</h2>
            
            <div className="experience-grid">
              <div className="experience-card">
                <div className="experience-card__header">
                  <div className="experience-card__logo">
                    <img src="/edflics-logo.png" alt="Edflics" />
                  </div>
                  <div className="experience-card__info">
                    <a href="https://www.edflics.com/" target="_blank" rel="noopener noreferrer" className="experience-card__company-link">
                      <h3 className="experience-card__company">Edflics.com</h3>
                    </a>
                    <p className="experience-card__role">UI/UX Designer Intern</p>
                  </div>
                </div>
                
                <div className="experience-card__body">
                  <div className="experience-card__section">
                    <h4>What I Did</h4>
                    <p>Designed intuitive user interfaces and engaging user experiences for educational content delivery. Created wireframes, prototypes, and high-fidelity mockups. Collaborated with development teams to ensure seamless implementation of design systems.</p>
                  </div>
                  
                  <div className="experience-card__section">
                    <h4>About the Company</h4>
                    <p>Edflics is a leading educational technology platform that provides high-quality learning content and interactive courses to students worldwide, making education accessible and engaging for learners of all ages.</p>
                  </div>
                </div>
              </div>

              <div className="experience-card">
                <div className="experience-card__header">
                  <div className="experience-card__logo">
                    <img src="/inditech-logo.png" alt="Inditech Technology" />
                  </div>
                  <div className="experience-card__info">
                    <a href="https://www.inditech.co.in/" target="_blank" rel="noopener noreferrer" className="experience-card__company-link">
                      <h3 className="experience-card__company">Inditech Technology</h3>
                    </a>
                    <p className="experience-card__role">UI/UX Designer & Frontend Developer</p>
                  </div>
                </div>
                
                <div className="experience-card__body">
                  <div className="experience-card__section">
                    <h4>What I Did</h4>
                    <p>Designed and developed responsive web applications with focus on user experience and modern frontend technologies. Built interactive interfaces using React and modern CSS frameworks. Collaborated with cross-functional teams to deliver high-quality digital solutions.</p>
                  </div>
                  
                  <div className="experience-card__section">
                    <h4>About the Company</h4>
                    <p>Inditech is the digital education and services partner to IAP and SAPA, delivering academy-endorsed healthcare programs and clinic-first solutions. They combine academy credibility with technology to help pharmaceutical brands improve measurable outcomes through digital platforms and patient engagement tools.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="contact__content">
            <h2 className="contact__title">LET'S CONNECT</h2>
            
            <div className="contact__grid">
              <div className="contact__form-wrapper">
                <form className="contact__form" onSubmit={handleFormSubmit} ref={formRef}>
                  <div className="contact__form-row">
                    <input 
                      type="text" 
                      name="user_name"
                      placeholder="Your Name" 
                      className="contact__input"
                      required
                    />
                    <input 
                      type="email" 
                      name="user_email"
                      placeholder="Your Email" 
                      className="contact__input"
                      required
                    />
                  </div>
                  
                  <input 
                    type="text" 
                    name="subject"
                    placeholder="Subject" 
                    className="contact__input contact__input--full"
                    required
                  />
                  
                  <textarea 
                    name="message"
                    placeholder="Message" 
                    className="contact__textarea"
                    rows="8"
                    required
                  ></textarea>
                  
                  <button type="submit" className="contact__submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>

                  {submitMessage && (
                    <p className={`contact__message ${submitMessage.includes('success') ? 'contact__message--success' : 'contact__message--error'}`}>
                      {submitMessage}
                    </p>
                  )}
                </form>
              </div>
              
              <div className="contact__info">
                <h3 className="contact__info-title">WHERE TO FIND ME</h3>
                <div className="contact__info-content">
                  <div className="contact__info-item">
                    <h4>Email</h4>
                    <p>Kushagrachaudhary196@gmail.com</p>
                  </div>
                  
                  <div className="contact__info-item">
                    <h4>Phone</h4>
                    <p>+91 7579710491</p>
                  </div>
                  
                  <div className="contact__info-item">
                    <h4>Location</h4>
                    <p>Noida, India</p>
                  </div>
                  
                  <div className="contact__info-item">
                    <h4>Social</h4>
                    <div className="contact__social">
                      <a href="https://www.linkedin.com/in/kushagra-chaudhary-1323b628a/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                      <a href="https://www.instagram.com/guylikeisaac/" target="_blank" rel="noopener noreferrer">Instagram</a>
                      <a href="https://github.com/Guylikeisaac" target="_blank" rel="noopener noreferrer">GitHub</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
