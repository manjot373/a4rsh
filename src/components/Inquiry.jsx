import { useState } from 'react';
import '../styles/Inquiry.css';
import emailjs from 'emailjs-com';

export default function Inquiry() {
    const [showModal, setShowModal] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSend = (e) => {

        e.preventDefault();  // Prevent Refresh

      const templateParams = {
         user_name: name,
         user_email: email,
         user_message: message
      };

      if(!name.trim()){
        setError('Please enter your name');
        return;
      }
      if(!email.trim()){
        setError('Please enter your email');
        return;
      }
      const emailPattern = /^[a-zA-Z0-9._-]+@[A-Za-z0-9.-]+\.[a-zA-Z]{2,}$/i;

      if (!emailPattern.test(email)) {
      setError("Enter a valid email address");
      return;
      }
      // if(!email.includes('@')){
      //   setError('Please enter a valid email');
      //   return;

      if(!message.trim()){
        setError('Please enter your message');
        return;
      }

    emailjs.send (
      "service_92nxmyb",
      "template_s9vnyyu",
      templateParams,
      "6ttfWK2dk_9PFGB_N"
    )
     .then(() => {
      setSuccess(true);
        setName("");
        setEmail("");
        setMessage("");

        setTimeout(() => {
        setShowModal(false);
        setSuccess(false);
        setError('');
        }, 4000);
      
    })
    .catch(() => {
      alert("Failed to send");
    });
  };

    return (
        <>
        <section className="inquiry-section">
        <div className="container text-center">
    
    <h5>Have a Question?</h5>
    <p>Ask about recording prices, mixing, or any music services.</p>

    <button className="inquiry-btn"
    onClick={() => {setShowModal(true); setError('');
      setName(''); setEmail(''); setMessage('');
    }}
    >
      Send Inquiry
    </button>

  </div>
</section>

{/* Modal */}

{showModal && (

    <div className="modal-overlay"
        onClick={() => setShowModal(false)}
        >
        <div className='modal-box'
        onClick={(e) => e.stopPropagation()}
        >
          {success && <div className='alert alert-success'>Inquiry Sent Successfully!</div>}
          {error && <div className="alert alert-danger">{error}</div>}
          <h4 className='modal-title'>Send Inquiry</h4>

          <form method='POST' onSubmit={handleSend} noValidate>
            <input 
            type="text"
            placeholder="Your Name"
            value={name}
            required
            onChange={(e) => {setName(e.target.value);
            setError('');
            }}
            />
            <input 
            type="email" 
            placeholder="Your Email"
            value={email}
            required
            onChange={(e) => {setEmail(e.target.value);
            setError('');
            }}
            />
            <textarea
            placeholder="Your Message"
            value={message}
            required
            onChange={(e) => {setMessage(e.target.value)
            setError('');
            }}
            >
            </textarea>

              <button className="btn btn-dark mx-1" onClick={() => setShowModal(false)}>
                Close
              </button>
              <button
              type="submit"
              className="btn btn-danger mx-1"
              >Send</button>  
              </form>
        </div>
    </div>
    
)}

</>
    );
}