// src/pages/Home.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";


import plumbingImg from "../assets/categories/plumbering.png";
import tutoringImg from "../assets/categories/tutoring.jpg";
import cookingImg from "../assets/categories/cooking.webp";
import designImg from "../assets/categories/designer.jfif";
import repairsImg from "../assets/categories/repair.jfif";

const categories = [
  { name: "Plumbing", img: plumbingImg, desc: "Fast, trustworthy plumbing in your area." },
  { name: "Tutoring", img: tutoringImg, desc: "Local tutors for all grades and subjects." },
  { name: "Cooking", img: cookingImg, desc: "Home chefs & catering — taste your neighborhood." },
  { name: "Design", img: designImg, desc: "Freelance designers for logos, posters & more." },
  { name: "Repairs", img: repairsImg, desc: "Handyman & appliance repair services." },
];

const steps = [
  { step: "Find", desc: "Search providers nearby" },
  { step: "Book", desc: "Pick a time that works" },
  { step: "Pay", desc: "Secure, simple payment" },
  { step: "Review", desc: "Rate and help build trust" },
];

const testimonials = [
  { name: "Ali Khan", text: "Found a trusted electrician in minutes. Super easy!" },
  { name: "Sara Ahmed", text: "My kids love their new tutor — great results." },
  { name: "Bilal Hussain", text: "Signed up as a cook and already have local bookings." },
];

export default function Home() {
  const navigate = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    const form = e.target;
    const service = form.service.value.trim();
    const location = form.location.value.trim();
    // Navigate to search page (you can implement /search to read query params)
    navigate(`/search?service=${encodeURIComponent(service)}&location=${encodeURIComponent(location)}`);
  };

  return (
    <div className="min-h-screen text-gray-800">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {/* layered gradient + subtle pattern */}
          <div className="h-full bg-gradient-to-br from-yellow-600 via-blue-600 to-yellow-500 opacity-95"></div>
          {/* decorative blurred shapes */}
          <svg className="absolute right-0 top-8 w-96 opacity-20 transform rotate-12" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
            <g transform="translate(300,300)">
              <path d="M120,-150C170,-110,200,-60,210,-5C220,50,210,100,170,140C130,180,60,210,-5,215C-70,220,-140,200,-180,160C-220,120,-230,60,-230,0C-230,-60,-220,-120,-180,-160C-140,-200,-70,-220,-10,-205C50,-190,100,-170,120,-150Z" fill="#ffffff"></path>
            </g>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="text-white">
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
                Find & Offer Skills in Your Neighborhood
              </h1>
              <p className="mt-4 text-lg md:text-xl opacity-90 max-w-2xl">
                A trusted community marketplace to find local electricians, tutors, chefs, designers and more — right next door.
              </p>

              {/* Search card */}
              <form onSubmit={onSearch} className="mt-8 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg max-w-xl">
                <div className="flex flex-col md:flex-row gap-3 items-stretch">
                  <input
                    name="service"
                    placeholder="Service (e.g., Plumbing, Tutoring)"
                    className="flex-1 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                  <input
                    name="location"
                    placeholder="Location (e.g., Block, Street)"
                    className="w-44 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-black text-white font-semibold shadow-md transform transition hover:scale-105"
                  >
                    Search
                  </button>
                </div>
                {/* <div className="mt-3 text-sm text-gray-600">Or try: Plumbing • Tutoring • Cooking • Design</div> */}
              </form>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/signup" className="inline-block bg-white text-indigo-700 px-5 py-3 rounded-full font-medium shadow hover:shadow-lg transition transform hover:-translate-y-1">
                  Sign up as Provider / Find a Service
                </Link>
                {/* <Link to="/services" className="inline-block bg-white/10 border border-white/30 text-white px-5 py-3 rounded-full font-medium hover:bg-white/20 transition">
                  
                </Link> */}
                <Link to="/login" className="inline-block bg-yellow-400 text-black px-4 py-3 rounded-full font-semibold shadow hover:brightness-105 transition">
                  Login
                </Link>
              </div>

              {/* trust badges */}
              <div className="mt-6 flex items-center gap-6 text-white/90 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-semibold">✓</div>
                  Verified Providers
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-semibold">★</div>
                  Secure Payments
                </div>
              </div>
            </div>

            {/* Right hero illustration / promo panel */}
            <div className="relative">
              <div className="rounded-2xl shadow-2xl overflow-hidden bg-white/60 backdrop-blur-sm p-6 animate-fadeIn">
                <img
                  src={tutoringImg}
                  alt="Local service"
                  className="w-full h-72 object-cover rounded-xl transform transition hover:scale-105"
                />
                <div className="mt-4">
                  <h3 className="text-lg font-bold">Top local picks</h3>
                  <p className="mt-2 text-sm text-gray-700">Hand-picked, locally trusted service providers recommended by your community.</p>
                </div>
              </div>

              {/* floating card */}
              <div className="absolute -left-6 -bottom-8 w-44 p-3 bg-white rounded-2xl shadow-lg transform origin-bottom-left animate-float">
                <div className="text-sm font-semibold">Rated 4.9 ★</div>
                <div className="text-xs text-gray-600 mt-1">From neighbors in your area</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-gradient-to-br from-yellow-100 via-white to-blue-100 max-w-7xl mx-auto px-6 py-16 ">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Popular Service Categories</h2>
        <p className="mt-2 text-gray-600 max-w-2xl">Browse top local skills — images show real providers from your area (replace with your photos).</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((c, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transform transition hover:-translate-y-2">
              <div className="w-full h-40 overflow-hidden">
                <img src={c.img} alt={c.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-yellow-700 font-semibold">{c.name}</h3>
                <p className="mt-2 text-sm text-gray-600">{c.desc}</p>
                <div className="mt-4 flex justify-between items-center">
                  <Link to={`/services?category=${encodeURIComponent(c.name)}`} className="text-sm font-medium text-blue-700 hover:underline">
                    View Providers →
                  </Link>
                  <div className="text-xs text-gray-500">Avg. response 30m</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
     {/* HOW IT WORKS */}
<section className="relative py-20 bg-gradient-to-br from-blue-600 via-yellow-200 to-indigo-600">
  <div className="max-w-6xl mx-auto px-6 text-center">
    <h2 className="text-3xl font-extrabold text-gray-800">How It Works</h2>
    <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
      A simple 4-step process to connect with trusted neighbors and get your work done.
    </p>

    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {steps.map((s, i) => (
        <div
          key={i}
          className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl p-8 transition transform hover:-translate-y-2"
        >
          {/* Circle number with gradient */}
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-700 to-yellow-400 text-white text-xl font-bold shadow-md group-hover:scale-110 transition">
            {i + 1}
          </div>

          <h4 className="mt-6 text-lg font-semibold text-gray-800">{s.step}</h4>
          <p className="mt-3 text-sm text-gray-600">{s.desc}</p>

          {/* Decorative bottom bar */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-gray-400 to-yellow-300 rounded-b-2xl opacity-0 group-hover:opacity-100 transition"></div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* TESTIMONIALS */}
<section className="relative py-20 bg-gradient-to-br from-yellow-100 via-white to-blue-100">
  <div className="max-w-6xl mx-auto px-6 text-center">
    <h2 className="text-3xl font-extrabold text-gray-800">What People Say</h2>
    <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
      Hear from our happy community members who found trusted local services.
    </p>

    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
      {testimonials.map((t, i) => (
        <div
          key={i}
          className="relative bg-white rounded-2xl shadow-md hover:shadow-2xl p-6 transform transition hover:-translate-y-2"
        >
          {/* Decorative quote icon */}
          <svg
            className="absolute top-4 left-4 w-8 h-8 text-yellow-400 opacity-20"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6v-6H4.83A3.17 3.17 0 0 1 8 8.83V6H7.17zm9 0A5.17 5.17 0 0 0 11 11.17V18h6v-6h-3.17A3.17 3.17 0 0 1 16 8.83V6h.17z" />
          </svg>

          <p className="mt-6 text-gray-700 italic">“{t.text}”</p>

          <div className="mt-6 flex items-center gap-4">
            {/* Avatar (placeholder circle, replace with real imgs later) */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-indigo-500 flex items-center justify-center text-white font-bold">
              {t.name.split(" ")[0][0]}{/* First letter of name */}
            </div>
            <div className="text-left">
              <div className="font-semibold text-gray-800">{t.name}</div>
              <div className="text-sm text-gray-500">Local Resident</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* FINAL CTA */}
      <section className="bg-black py-12 text-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">Ready to connect with your neighborhood?</h3>
            <p className="mt-1 text-sm opacity-90">Create a profile, show your skills, and start getting local bookings.</p>
          </div>

          <div className="flex gap-3">
            <Link to="/signup" className="px-5 py-3 rounded-full bg-white text-indigo-800 font-semibold shadow hover:scale-105 transition">
              Sign up as Provider
            </Link>
            <Link to="/services" className="px-5 py-3 rounded-full bg-white/10 border border-white/30 hover:bg-white/20 transition">
              Find a Service
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
