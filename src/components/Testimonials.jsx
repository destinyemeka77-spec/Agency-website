function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Our Clients Say</h2>

      <div className="testimonial-cards">

        <div className="testimonial-card">
          <div className="testimonial-header">
            <img src="/james.jpg" alt="James Carter" />
            <div>
              <div className="testimonial-author">James Carter</div>
              <div className="testimonial-role">Marketing Consultant</div>
            </div>
          </div>
          <p>
            "Our landing page completely transformed our conversion rate.
            We started getting qualified leads within weeks."
          </p>
        </div>

        <div className="testimonial-card">
          <div className="testimonial-header">
            <img src="/sarah.jpg" alt="Sarah Williams" />
            <div>
              <div className="testimonial-author">Sarah Williams</div>
              <div className="testimonial-role">Business Coach</div>
            </div>
          </div>
          <p>
            "The design feels premium and professional. Clients now trust
            our brand instantly."
          </p>
        </div>

        <div className="testimonial-card">
          <div className="testimonial-header">
            <img src="/daniel.jpg" alt="Daniel Lee" />
            <div>
              <div className="testimonial-author">Daniel Lee</div>
              <div className="testimonial-role">Startup Founder</div>
            </div>
          </div>
          <p>
            "Best investment we made for our online presence.
            Clean, modern, and conversion-focused."
          </p>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;