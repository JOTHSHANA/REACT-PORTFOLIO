import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import contact from '../assets/contact.webp'

const EMAILJS_SERVICE_ID = 'service_kxxew8c';
const EMAILJS_TEMPLATE_ID = 'template_8glokru';
const EMAILJS_PUBLIC_KEY = '8IrwQE_OGLFRgedrQ';

function describeMailError(err) {
    const text = err?.text || err?.message || '';
    if (/invalid grant/i.test(text)) {
        return 'Mail could not be sent because the Gmail connection in EmailJS has expired. Reconnect Gmail for this service in the EmailJS dashboard, then try again.';
    }
    return text || 'Message could not be sent. Please try again in a moment.';
}

function Contacts() {
    const [message, setMessage] = useState('');
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [status, setStatus] = useState({ type: '', text: '' });
    const [sending, setSending] = useState(false);

    const sendEmail = async (e) => {
        e.preventDefault();
        if (sending) return;

        const templateParams = {
            from_name: userName,
            from_email: userEmail,
            user_name: userName,
            user_email: userEmail,
            name: userName,
            email: userEmail,
            message,
            reply_to: userEmail,
            to_name: 'Jothshana S M',
        };

        setSending(true);
        setStatus({ type: '', text: '' });

        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams,
                { publicKey: EMAILJS_PUBLIC_KEY }
            );
            setMessage('');
            setUserName('');
            setUserEmail('');
            setStatus({ type: 'success', text: 'Message sent. I will get back to you soon.' });
        } catch (err) {
            console.error('Failed to send the email.', err);
            setStatus({ type: 'error', text: describeMailError(err) });
        } finally {
            setSending(false);
        }
    };

    return (
        <div className='contact'>
            <div className='text-area-skills'>
                <p data-aos="fade-up" data-aos-duration="700" data-aos-delay="5" style={{ fontSize: "18px" }}><b>CONTACT ME</b></p>
                <p data-aos="fade-down" data-aos-duration="700" data-aos-delay="5"><b>__Get In Touch__</b></p>
                <div className='page-content'>
                    <div className='letter-desk'>
                        <span className="desk-mark tl" />
                        <span className="desk-mark tr" />
                        <span className="desk-mark bl" />
                        <span className="desk-mark br" />
                        <span className="orbit-plus a" />
                        <span className="orbit-plus b" />
                        <span className="orbit-plus c" />
                        <aside className='letter-seal' data-aos="zoom-in" data-aos-duration="900">
                            <img src={contact} alt="Illustration of a person writing a message" loading="lazy" decoding="async" />
                            <p>A short note is enough.</p>
                        </aside>

                        <form className='contact-form letter-form' onSubmit={sendEmail} data-aos="fade-left"
                            data-aos-duration="1000"
                        >
                            <label htmlFor='userName'>Your Name</label>
                            <input
                                type='text'
                                id='userName'
                                name='user_name'
                                placeholder='Your Name'
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                required
                            />
                            <label htmlFor='userEmail'>Your Email</label>
                            <input
                                type='email'
                                id='userEmail'
                                name='user_email'
                                placeholder='Your Email'
                                value={userEmail}
                                onChange={(e) => setUserEmail(e.target.value)}
                                required
                            />
                            <label htmlFor='message'>Your Message</label>
                            <textarea
                                id='message'
                                name='message'
                                placeholder='Type your message here'
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                            />
                            {status.text && (
                                <p className={`form-status ${status.type}`} role="status">{status.text}</p>
                            )}
                            <button type='submit' disabled={sending}>
                                {sending ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Contacts;
