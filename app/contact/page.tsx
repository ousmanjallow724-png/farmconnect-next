"use client";
import React, { useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Buyer (Consumer / Restaurant)');
  const [content, setContent] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, role, content }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        alert('Failed to send message. Please check your database connection.');
      }
    } catch (error) {
      alert('Network error while sending message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16 px-4 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Left Column: Support Info */}
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
          <p className="text-slate-600">Need help setting up your shop or managing an order? Reach out directly.</p>
        </div>

        <div className="space-y-4 text-sm text-slate-700">
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
            <p className="font-bold text-slate-900">📞 Phone Support</p>
            <p className="text-slate-600 mt-1">+220 7240653 / +220 3118770</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
            <p className="font-bold text-slate-900">📍 Central Drop Zone</p>
            <p className="text-slate-600 mt-1">Serrekunda Agricultural Hub, The Gambia</p>
          </div>
        </div>
      </div>

      {/* Right Column: Interactive Form Layout */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs h-fit">
        {submitted ? (
          <div className="text-center py-12 space-y-2">
            <p className="text-3xl">✨</p>
            <h3 className="text-lg font-bold text-slate-900">Message Saved to Database!</h3>
            <p className="text-slate-500 text-sm">Our community support team will reach out shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase">Your Name</label>
              <input 
                type="text" 
                required 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-emerald-500 bg-slate-50" 
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase">Role</label>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-emerald-500 bg-slate-50"
              >
                <option>Buyer (Consumer / Restaurant)</option>
                <option>Farmer / Garden Collective</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase">Message</label>
              <textarea 
                rows={4} 
                required 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-emerald-500 bg-slate-50 resize-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white font-medium text-sm py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}