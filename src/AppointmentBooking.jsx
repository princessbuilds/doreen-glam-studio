
import { useState } from 'react';

function AppointmentBooking() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  const today = new Date().toLocaleDateString('en-CA');

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello Doreen Glam Studio!

I would like to book a nail appointment.

Name: ${name}
Phone: ${phone}
Service: ${service}
Preferred Date: ${date}
Preferred Time: ${time}

Additional Notes:
${notes}

Please confirm if this appointment is available.

Thank you!
    `;

    const whatsappURL = `https://wa.me/2348169962690?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');
  };

  return (
    <section className="appointment-section" id="appointment">

      <div className="appointment-heading">
        <p>YOUR BEAUTY MOMENT</p>

        <h2>Book Your Appointment</h2>

        <span>
          A little time for yourself.
          Let's make your next nail appointment special.
        </span>
      </div>

      <form className="appointment-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>

          <input
            type="tel"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Select a Service</label>

          <select
            value={service}
            onChange={(event) => setService(event.target.value)}
            required
          >
            <option value="">Choose a service</option>
            <option value="Manicure">Manicure</option>
            <option value="Gel Nails">Gel Nails</option>
            <option value="Nail Extensions">Nail Extensions</option>
            <option value="Nail Art">Nail Art</option>
          </select>
        </div>

        <div className="form-group">
          <label>Preferred Appointment Date</label>

          <input
            type="date"
            min={today}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Preferred Appointment Time</label>

          <select
            value={time}
            onChange={(event) => setTime(event.target.value)}
            required
          >
            <option value="">Choose a preferred time</option>
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Evening">Evening</option>
          </select>
        </div>

        <div className="form-group">
          <label>Additional Notes (Optional)</label>

          <textarea
            rows="4"
            placeholder="Tell us anything else we should know..."
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>

        <button type="submit" className="custom-submit-button">
          REQUEST APPOINTMENT →
        </button>

      </form>

    </section>
  );
}

export default AppointmentBooking;
