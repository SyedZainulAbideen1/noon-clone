function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">

        <div className="hero-left">
          <h1>Everything You Need in One Place</h1>

          <p>
            Shop the latest electronics, fashion, beauty,
            groceries and much more with amazing daily deals.
          </p>

          <button className="btn">
            Shop Now
          </button>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=900"
            alt="Hero"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;