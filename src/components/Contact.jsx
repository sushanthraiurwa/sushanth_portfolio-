import React, { useState } from 'react';
import Icon from './Icon';

const Contact = React.forwardRef((props, ref) => {

    const socialLinks = {
        linkedin: 'https://www.linkedin.com/in/sushanth-rai/',
        github: 'https://github.com/sushanthraiurwa',
    };

    const resumeLink = "https://drive.google.com/file/d/1MkHqrTSH9V7VR2ngOOYPesf2AB3k-k7e/view";

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');

        const data = new FormData();
        data.append('access_key', import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);
        data.append('name', formData.name);
        data.append('email', formData.email);
        data.append('message', formData.message);
        data.append('subject', `Portfolio Message from ${formData.name}`);

        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: data,
            });

            const result = await res.json();

            if (result.success) {
                setStatus('Message sent successfully ✅');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('Something went wrong ❌');
            }
        } catch (error) {
            setStatus('Error sending message ❌');
        }

        setTimeout(() => setStatus(''), 4000);
    };

    return (
        <section ref={ref} id="contact" className="min-h-screen flex flex-col justify-center text-white px-4 py-20">
            <div className="container mx-auto max-w-6xl">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold">Let’s Connect 🚀</h2>
                    <p className="text-gray-400 mt-2">Feel free to reach out for opportunities or collaboration</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* FORM */}
                    <div className="bg-[#111119]/50 border border-gray-800 rounded-xl p-6">
                        <h3 className="text-2xl font-bold mb-6">Send a Message</h3>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full p-3 bg-gray-800 rounded-md outline-none focus:ring-2 focus:ring-indigo-500"
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full p-3 bg-gray-800 rounded-md outline-none focus:ring-2 focus:ring-indigo-500"
                            />

                            <textarea
                                name="message"
                                rows="4"
                                placeholder="Your Message"
                                required
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full p-3 bg-gray-800 rounded-md outline-none focus:ring-2 focus:ring-indigo-500"
                            ></textarea>

                            <button
                                type="submit"
                                className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-md font-semibold transition"
                            >
                                Send Message ✉️
                            </button>
                        </form>

                        {status && <p className="mt-4 text-center text-gray-300">{status}</p>}
                    </div>

                    {/* CONTACT LINKS */}
                    <div className="space-y-5">

                        <a href={socialLinks.github} target="_blank" className="flex items-center gap-4 p-5 bg-[#111119]/50 border border-gray-800 rounded-lg hover:border-indigo-500 transition">
                            <Icon name="github" className="w-8 h-8 text-gray-400" />
                            <div>
                                <h4 className="font-semibold">GitHub</h4>
                                <p className="text-sm text-gray-400">View my work</p>
                            </div>
                        </a>

                        <a href={socialLinks.linkedin} target="_blank" className="flex items-center gap-4 p-5 bg-[#111119]/50 border border-gray-800 rounded-lg hover:border-indigo-500 transition">
                            <Icon name="linkedin" className="w-8 h-8 text-gray-400" />
                            <div>
                                <h4 className="font-semibold">LinkedIn</h4>
                                <p className="text-sm text-gray-400">Connect with me</p>
                            </div>
                        </a>

                        <a href={resumeLink} target="_blank" className="flex items-center gap-4 p-5 bg-[#111119]/50 border border-gray-800 rounded-lg hover:border-indigo-500 transition">
                            <Icon name="file" className="w-8 h-8 text-gray-400" />
                            <div>
                                <h4 className="font-semibold">Resume</h4>
                                <p className="text-sm text-gray-400">View my resume</p>
                            </div>
                        </a>

                        <a href="mailto:yourmail@gmail.com" className="flex items-center gap-4 p-5 bg-[#111119]/50 border border-gray-800 rounded-lg hover:border-indigo-500 transition">
                            <Icon name="mail" className="w-8 h-8 text-gray-400" />
                            <div>
                                <h4 className="font-semibold">Email</h4>
                                <p className="text-sm text-gray-400">sushanthraikpt@gmail.com</p>
                            </div>
                        </a>

                    </div>

                </div>
            </div>
        </section>
    );
});

export default Contact;