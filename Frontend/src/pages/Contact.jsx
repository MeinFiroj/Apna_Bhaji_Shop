import React from "react";

const Contact = () => {
  return (
    <main className="p-(--px-mobile) md:px-30 md:py-10 bg-(--accent-clr) mb-px text-(--text-clr)">
      <h1 className="text-lg uppercase font-medium text-black">Get in Touch</h1>
      <p>We're here to help! Reach out to us with any questions or feedback.</p>

      <div className="pt-5">
        <b className="block">Phone</b>
        <a className="text-(--primary-clr)" href="tel:+918767221429">+91 8767221429</a>
      </div>

      <div className="pt-5">
        <b className="block">Email</b>
        <a className="text-(--primary-clr)" href="mailto:apnabhajishop@gmail.com">apnabhajishop@gmail.com</a>
      </div>

      <div className="pt-5">
        <b>Address</b>
        <p>Near New balaji big bajar, Vallabh Nagar, Pimpri, Pune, 411018</p>
      </div>

      <div className="pt-5">
        <b>Hours of Operation</b>
        <p>Monday - Sunday: 8:00 AM - 2:00 PM</p>
      </div>

      <div className="pt-5">
        <b>Quick Help</b>
        <p>- Order Issues? <a className="text-(--primary-clr)" href="tel:+918767221429">Call us</a></p>
        <p>- Quality Complaint? Message before 10 PM</p>
        <p>- Want Bulk Orders? Contact directly</p>
      </div>

      <div className="pt-5">
        <b>WhatsApp</b>
        <p><a href="https://wa.me/+918767221429" className="text-(--primary-clr)">Whatsapp</a> - Message us for quick response</p>
      </div>
    </main>
  );
};

export default Contact;

/*
Contact Us

Get in Touch
We're here to help! Reach out to us with any questions or feedback.

Phone
[Business Phone Number]

Email
[Business Email]

Address
[Full Shop Address]
Pimpri, Maharashtra

Hours of Operation
Monday - Sunday: 8:00 AM - 8:00 PM

Quick Help
- Order Issues? Call us
- Quality Complaint? Message before 10 PM
- Want Bulk Orders? Contact directly

WhatsApp
[WhatsApp Number] - Message us for quick response
*/
