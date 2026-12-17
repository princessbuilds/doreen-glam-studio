
import { useState } from 'react';

function CustomDesignRequest({ service }) {
  const [name, setName] = useState('');
  const [shape, setShape] = useState('');
  const [length, setLength] = useState('');
  const [instructions, setInstructions] = useState('');
  const [photoName, setPhotoName] = useState('');

  const handlePhotoChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setPhotoName(file.name);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello Doreen Glam Studio!

I would like to request a custom nail design.

Name: ${name}
Service: ${service}
Preferred nail shape: ${shape}
Preferred nail length: ${length}
Inspiration photo: ${photoName || 'I will send my photo separately.'}

Additional instructions:
${instructions}

Please let me know the price and availability.

Thank you!
    `;

    const whatsappURL = `https://wa.me/2348169962690?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');
  };

  return (
    <section className="custom-design-section">

      <div className="custom-design-heading">
        <p>YOUR STYLE, YOUR WAY</p>

        <h2>Have a design in mind?</h2>

        <span>
          Found a beautiful nail design somewhere else?
          Send us your inspiration and let's bring it to life.
        </span>
      </div>

      <form className="custom-design-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Your Full Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Preferred Nail Shape</label>

          <select
            value={shape}
            onChange={(event) => setShape(event.target.value)}
            required
          >
            <option value="">Choose nail shape</option>
            <option value="Square">Square</option>
            <option value="Coffin">Coffin</option>
            <option value="Almond">Almond</option>
            <option value="Oval">Oval</option>
            <option value="Stiletto">Stiletto</option>
            <option value="Round">Round</option>
            <option value="Not sure">Not sure yet</option>
          </select>
        </div>

        <div className="form-group">
          <label>Preferred Nail Length</label>

          <select
            value={length}
            onChange={(event) => setLength(event.target.value)}
            required
          >
            <option value="">Choose nail length</option>
            <option value="Short">Short</option>
            <option value="Medium">Medium</option>
            <option value="Long">Long</option>
            <option value="Extra Long">Extra Long</option>
            <option value="Not sure">Not sure yet</option>
          </select>
        </div>

        <div className="form-group">
          <label>Upload Your Inspiration Photo</label>

          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
          />

          {photoName && (
            <p className="photo-name">
              Selected: {photoName}
            </p>
          )}

          <small>
            You'll attach this photo in WhatsApp before sending your request.
          </small>
        </div>

        <div className="form-group">
          <label>Additional Instructions</label>

          <textarea
            placeholder="Tell us more about the design you want..."
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
            rows="4"
          />
        </div>

        <button type="submit" className="custom-submit-button">
          SEND REQUEST ON WHATSAPP →
        </button>

      </form>

    </section>
  );
}

export default CustomDesignRequest;
