import { useState } from 'react';
import { FAQS } from '../data/faqs';
import FaqAccordion from '../components/FaqAccordion';
import './ContactPage.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: 'General Question',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section className="contact-page">
      <div className="container">
        <header className="contact-header">
          <span className="eyebrow">Support · Studio Desk</span>
          <h1 className="contact-title">Contact &amp; FAQ</h1>
          <p className="contact-subtitle">
            Questions about hardware specs, finishes, or orders? Send a note
            below or browse the quick answers.
          </p>
        </header>

        <div className="contact-grid">
          {/* Left Column: Support Details */}
          <aside className="contact-info-card">
            <h2 className="contact-card-heading">Support Channels</h2>
            <p className="contact-card-intro">
              Our studio desk typically responds within one business day.
            </p>

            <div className="info-group">
              <span className="info-label">Email</span>
              <p className="info-value">support@monodesk.studio</p>
            </div>

            <div className="info-group">
              <span className="info-label">Hours</span>
              <p className="info-value">Mon–Fri, 9:00 AM – 6:00 PM</p>
            </div>

            <div className="info-group">
              <span className="info-label">Shipping</span>
              <p className="info-value">Free Express Shipping on orders $150+</p>
            </div>

            <div className="info-group">
              <span className="info-label">Note</span>
              <p className="info-note">
                This is a frontend portfolio demo — submitting the form displays
                a local confirmation message without sending external emails.
              </p>
            </div>
          </aside>

          {/* Right Column: Validated Form */}
          <div className="contact-form-card">
            <h2 className="contact-card-heading">Send a Message</h2>

            {submitted && (
              <div className="form-success-banner" role="status">
                Message received — thanks for reaching out to MonoDesk Studio.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <label className="form-field">
                  <span className="form-label">Name</span>
                  <input
                    type="text"
                    name="name"
                    className={
                      errors.name ? 'form-input has-error' : 'form-input'
                    }
                    placeholder="Alex Rivera"
                    value={form.name}
                    onChange={handleChange}
                  />
                  {errors.name && (
                    <span className="form-error">{errors.name}</span>
                  )}
                </label>

                <label className="form-field">
                  <span className="form-label">Email</span>
                  <input
                    type="email"
                    name="email"
                    className={
                      errors.email ? 'form-input has-error' : 'form-input'
                    }
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <span className="form-error">{errors.email}</span>
                  )}
                </label>
              </div>

              <label className="form-field">
                <span className="form-label">Topic</span>
                <select
                  name="subject"
                  className="form-input"
                  value={form.subject}
                  onChange={handleChange}
                >
                  <option value="General Question">General Question</option>
                  <option value="Product Specs & Compatibility">
                    Product Specs &amp; Compatibility
                  </option>
                  <option value="Shipping & Warranty">
                    Shipping &amp; Warranty
                  </option>
                  <option value="Portfolio Inquiry">Portfolio Inquiry</option>
                </select>
              </label>

              <label className="form-field">
                <span className="form-label">Message</span>
                <textarea
                  name="message"
                  rows="5"
                  className={
                    errors.message
                      ? 'form-input form-textarea has-error'
                      : 'form-input form-textarea'
                  }
                  placeholder="Tell us how we can help..."
                  value={form.message}
                  onChange={handleChange}
                />
                {errors.message && (
                  <span className="form-error">{errors.message}</span>
                )}
              </label>

              <button type="submit" className="btn btn-primary contact-submit">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="contact-faq-section">
          <div className="faq-header">
            <span className="eyebrow">Quick Answers</span>
            <h2 className="faq-title">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}