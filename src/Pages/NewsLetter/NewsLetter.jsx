import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FiMail, FiSend } from 'react-icons/fi';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!email.includes('@')) {
      toast.error('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch('https://scholarship-server-tan.vercel.app/newsletter', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success('Subscribed successfully! Check your inbox soon.');
        setEmail('');
      } else {
        toast.error(data.message || 'Subscription failed. Please try again.');
      }
    } catch (err) {
      toast.error('🚨 Server error. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-[#254453] py-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl border border-white/10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Never Miss an Opportunity
          </h2>
          <p className="text-gray-300 mb-8 text-lg max-w-2xl mx-auto">
            Get the latest scholarships, application tips, and university updates delivered to your inbox.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col md:flex-row items-stretch gap-4 max-w-md mx-auto md:max-w-xl"
          >
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiMail className="text-gray-400" />
              </div>
              <input
                type="email"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-600 bg-[#254453] focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent placeholder-gray-400 text-white"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-3 bg-teal-900 text-white font-semibold rounded-lg hover:bg-teal-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-70"
            >
              {isLoading ? (
                'Sending...'
              ) : (
                <>
                  <FiSend /> Subscribe
                </>
              )}
            </button>
          </form>

          <p className="text-gray-400 text-sm mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;