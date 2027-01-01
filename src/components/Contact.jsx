function Contact () {
    return (
        <section id="contact" className="py-20">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-brand mb-4">
                    Let's Work Together
                </h2>
                <a
                    href="mailto:esthersesede@gmail.com"
                    className="inline-block mt-6 text-brand font-semibold hover:underline">
                    esthersesede@gmail.com
                </a>
                <form
                    action="https://formspree.io/f/xdezjvyo" method="POST" className="mt-10 max-w-xl space-y-5">
                    <div>
                        <label htmlFor="name" className="block text-dark font-medium mb-2">
                            Fullname
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Enter your name"
                            required
                            className="w-full border border-brand/30 rounded-lg px-4 py-2 bg-cream outline-none focus:border-brand"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-dark font-medium mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            required
                            className="w-full border border-brand/30 rounded-lg px-4 py-2 bg-cream outline-none focus:border-brand"
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-dark font-medium mb-2">
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows="3"
                            placeholder="Write your message..."
                            required
                            className="w-full border border-brand/30 rounded-lg px-4 py-2 bg-cream outline-none focus:border-brand resize-none"
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-brand text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}
export default Contact;