import React, { useState } from "react";
import { MapPin, Navigation, Building2, ReceiptText } from "lucide-react";
import "./ContactSection.css";

const BRANCHES = {
  velachery: {
    name: "Velachery Branch",
    address: "Velachery, Chennai, Tamil Nadu",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.346582143411!2d80.21111111111111!3d12.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d8d8d8d8d8d%3A0x8d8d8d8d8d8d8d8d!2sUrbancode%20Edutech!5e0!3m2!1sen!2sin!4v1711888888888!5m2!1sen!2sin"
  },
  pallikaranai: {
    name: "Pallikaranai Branch",
    address: "Pallikaranai, Chennai, Tamil Nadu",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.75!2d80.2166666!3d12.9333333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d0000000000%3A0x0000000000000000!2sUrbancode%20Edutech%20Pallikaranai!5e0!3m2!1sen!2sin!4v1711999999999!5m2!1sen!2sin"
  }
};

const ContactSection = () => {
  const [activeBranch, setActiveBranch] = useState("velachery");

  return (
    <section className="contact" id="contact">
      {/* Background Orbs */}
      <div className="contact__orb orb-1"></div>
      <div className="contact__orb orb-2"></div>
      
      <div className="contact__container">
        {/* Header with Phone Mockup */}
        <div className="contact__hero">
          <div className="contact__hero-left">
            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="phone-header">
                  <span className="phone-logo">UC</span>
                  <div className="phone-menu"><span></span><span></span></div>
                </div>
                <div className="phone-content-wrapper">
                  <div className="phone-content">
                    {/* First Set of Cards */}
                    <div className="phone-card dark">
                      <div className="phone-card-top">
                        <span className="phone-emoji">🚀</span>
                      </div>
                      <span className="phone-tag green">LATEST UPDATE</span>
                      <h4 className="phone-card-title">New MERN Stack Batch Starting!</h4>
                      <div className="phone-card-stats">
                        <div className="stat-item">
                          <span className="stat-num">25+</span>
                          <span className="stat-desc">Joined</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-num">Live</span>
                          <span className="stat-desc">Status</span>
                        </div>
                      </div>
                    </div>

                    <div className="phone-card dark">
                      <div className="phone-card-top">
                        <span className="phone-emoji">🎨</span>
                      </div>
                      <span className="phone-tag green">WORKSHOP</span>
                      <h4 className="phone-card-title">Free UI/UX Design Workshop</h4>
                      <div className="phone-card-stats">
                        <div className="stat-item">
                          <span className="stat-num">500+</span>
                          <span className="stat-desc">Joined</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-num">Register</span>
                          <span className="stat-desc">Status</span>
                        </div>
                      </div>
                    </div>

                    <div className="phone-card dark main-card">
                      <div className="phone-card-header">
                        <span className="phone-tag green">📱 APP DEV</span>
                        <div className="phone-avatar">
                          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=student1" alt="student" />
                        </div>
                      </div>
                      <h4 className="phone-card-title">Mobile Apps <br/><span className="text-green">Built with Flutter</span></h4>
                      <div className="phone-card-stats">
                        <div className="stat-item">
                          <span className="stat-num">10+</span>
                          <span className="stat-desc">DELIVERED</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-num">Android/iOS</span>
                          <span className="stat-desc">PLATFORMS</span>
                        </div>
                      </div>
                    </div>

                    <div className="phone-card dark">
                      <div className="phone-card-top">
                        <span className="phone-emoji">📍</span>
                      </div>
                      <span className="phone-tag green">NEW BRANCH</span>
                      <h4 className="phone-card-title">Now open in Pallikaranai!</h4>
                      <div className="phone-card-stats">
                        <div className="stat-item">
                          <span className="stat-num">2</span>
                          <span className="stat-desc">Locations</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-num">Chennai</span>
                          <span className="stat-desc">Status</span>
                        </div>
                      </div>
                    </div>

                    <div className="phone-bottom-btn">
                      Explore More
                    </div>
                    
                    {/* Duplicate Set for Loop */}
                    <div className="phone-card dark">
                      <div className="phone-card-top">
                        <span className="phone-emoji">🚀</span>
                      </div>
                      <span className="phone-tag green">LATEST UPDATE</span>
                      <h4 className="phone-card-title">New MERN Stack Batch Starting!</h4>
                      <div className="phone-card-stats">
                        <div className="stat-item">
                          <span className="stat-num">25+</span>
                          <span className="stat-desc">Joined</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-num">Live</span>
                          <span className="stat-desc">Status</span>
                        </div>
                      </div>
                    </div>

                    <div className="phone-card dark">
                      <div className="phone-card-top">
                        <span className="phone-emoji">🎨</span>
                      </div>
                      <span className="phone-tag green">WORKSHOP</span>
                      <h4 className="phone-card-title">Free UI/UX Design Workshop</h4>
                      <div className="phone-card-stats">
                        <div className="stat-item">
                          <span className="stat-num">500+</span>
                          <span className="stat-desc">Joined</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-num">Register</span>
                          <span className="stat-desc">Status</span>
                        </div>
                      </div>
                    </div>

                    <div className="phone-card dark main-card">
                      <div className="phone-card-header">
                        <span className="phone-tag green">📱 APP DEV</span>
                        <div className="phone-avatar">
                          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=student1" alt="student" />
                        </div>
                      </div>
                      <h4 className="phone-card-title">Mobile Apps <br/><span className="text-green">Built with Flutter</span></h4>
                      <div className="phone-card-stats">
                        <div className="stat-item">
                          <span className="stat-num">10+</span>
                          <span className="stat-desc">DELIVERED</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-num">Android/iOS</span>
                          <span className="stat-desc">PLATFORMS</span>
                        </div>
                      </div>
                    </div>

                    <div className="phone-card dark">
                      <div className="phone-card-top">
                        <span className="phone-emoji">📍</span>
                      </div>
                      <span className="phone-tag green">NEW BRANCH</span>
                      <h4 className="phone-card-title">Now open in Pallikaranai!</h4>
                      <div className="phone-card-stats">
                        <div className="stat-item">
                          <span className="stat-num">2</span>
                          <span className="stat-desc">Locations</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-num">Chennai</span>
                          <span className="stat-desc">Status</span>
                        </div>
                      </div>
                    </div>

                    <div className="phone-bottom-btn">
                      Explore More
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact__hero-right">
            <h2>Let's build your <span className="text-green">digital future</span> together</h2>
            <p className="contact__subheading">
              Whether you need a product built, a team trained, or a long-term technology partner — 
              Urbancode Edutech is your answer.
            </p>
          </div>
        </div>

        {/* Left: Chat/Email/Phone | Right: Enquiry Form */}
        <div className="contact__split">
          <div className="contact__split-left">
            {/* Info Grid - Three Cards */}
            <div className="contact__info-row">
              <div className="info-card info-card--green float-1">
                <div className="info-card__icon-wrap-3d">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                    alt="WhatsApp" 
                    width="32" 
                    height="32" 
                    className="info-card__icon-svg" 
                  />
                </div>
                <div className="info-card__text">
                  <span className="info-card__label white-text">LET'S TALK!</span>
                  <h3 className="info-card__value white-text">WhatsApp Chat</h3>
                </div>
              </div>

              <div className="info-card info-card--white float-2">
                <div className="info-card__icon-wrap-3d">
                  <span role="img" aria-label="email" className="info-card__icon-3d">✉️</span>
                </div>
                <div className="info-card__text">
                  <span className="info-card__label green-text">EMAIL</span>
                  <h3 className="info-card__value green-text">admin@urbancode.in</h3>
                </div>
              </div>

              <div className="info-card info-card--white float-3">
                <div className="info-card__icon-wrap-3d">
                  <span role="img" aria-label="phone" className="info-card__icon-3d">📞</span>
                </div>
                <div className="info-card__text">
                  <span className="info-card__label green-text">PHONE</span>
                  <h3 className="info-card__value dark-text">+91 98787 98797</h3>
                </div>
              </div>

              <div className="info-card info-card--white float-2 info-card--details">
                <div className="info-card__icon-wrap-3d">
                  <Building2 size={20} className="info-card__icon-lucide" aria-hidden="true" />
                </div>
                <div className="info-card__text">
                  <span className="info-card__label green-text">COMPANY</span>
                  <h3 className="info-card__value dark-text info-card__value--wrap">
                    Urbancode Edutech Solutions Pvt Ltd
                  </h3>
                  <div className="info-card__divider" />
                  <div className="info-card__row">
                    <ReceiptText size={18} className="info-card__icon-lucide subtle" aria-hidden="true" />
                    <div>
                      <span className="info-card__label green-text">GST NO</span>
                      <div className="info-card__gst dark-text">33AADCU726Q1ZR</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact__divider"></div>

          <div className="contact__split-right">
            {/* Enquiry Form */}
            <div className="contact__form-box">
              <form className="contact__form">
                <div className="form__row">
                  <div className="form__group">
                    <label>Name</label>
                    <input type="text" placeholder="Enter Name" />
                  </div>
                  <div className="form__group">
                    <label>Mail ID</label>
                    <input type="email" placeholder="Enter Mail ID" />
                  </div>
                </div>
                <div className="form__row">
                  <div className="form__group">
                    <label>Mobile No</label>
                    <input type="tel" placeholder="Enter Mobile No" />
                  </div>
                  <div className="form__group">
                  <label>Interested In</label>
                  <select required defaultValue="">
                    <option value="" disabled>Interested In</option>
                    <option value="mern">MERN Full Stack Course</option>
                    <option value="python">Python Full Stack</option>
                    <option value="corp">Corporate Training</option>
                    <option value="soft">Software Development</option>
                  </select>
                </div>
                </div>
                <div className="form__group">
                  <label>Message</label>
                  <textarea placeholder="Enter Message"></textarea>
                </div>
                <button type="submit" className="form__submit">
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Location Section with Dual Branch Support (moved below like before) */}
        <div className="location-section">
          <div className="branch-selector">
            <button 
              className={`branch-btn ${activeBranch === "velachery" ? "active" : ""}`}
              onClick={() => setActiveBranch("velachery")}
            >
              <MapPin size={18} /> Velachery Branch
            </button>
            <button 
              className={`branch-btn ${activeBranch === "pallikaranai" ? "active" : ""}`}
              onClick={() => setActiveBranch("pallikaranai")}
            >
              <MapPin size={18} /> Pallikaranai Branch
            </button>
          </div>

          <div className="location-card">
            <div className="location-icon-container">
              <div className="location-pin-wrap">
                <MapPin color="#FF0000" size={40} className="location-pin-icon" />
              </div>
            </div>
            <div className="location-details">
              <span className="location-tag">LOCATIONS</span>
              <h3 className="location-title">{BRANCHES[activeBranch].name}</h3>
              <p className="location-info">{BRANCHES[activeBranch].address} • Mon–Sat, 9AM–7PM IST</p>
            </div>
          </div>
        </div>

        {/* Map / branch details */}
        <div className="form-section-header">
          <div className="form-badge">
            SAY HELLO <span className="waving-hand">👋</span>
          </div>
          <h2 className="form-heading">Let's get you <span className="text-green">more info</span></h2>
          <p className="form-subheading">Visit our {BRANCHES[activeBranch].name}</p>
          
          <div className="interactive-map-container">
            <div className="map-wrapper">
              <div className="map-live">
                <iframe 
                  src={BRANCHES[activeBranch].mapUrl} 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title={BRANCHES[activeBranch].name}
                  key={activeBranch}
                ></iframe>
              </div>
            </div>
          </div>

          <div className="form-dots">
            <span></span><span className="active"></span><span></span>
          </div>
        </div>

        {/* External Links Buttons */}
        <div className="contact__external-links">
          <a href="https://www.urbancode.in/" target="_blank" rel="noopener noreferrer" className="external-link__btn website">
            Visit Our Website →
          </a>
          <a href="https://wa.me/919878798797" target="_blank" rel="noopener noreferrer" className="external-link__btn whatsapp">
            <span role="img" aria-label="whatsapp-bubble" className="whatsapp-icon">💬</span> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;