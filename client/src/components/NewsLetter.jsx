import React from "react";

const NewsLetter = () => {
  return (
    <section className="mt-28 px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#F9FFF9] via-[#F1FAF1] to-[#E6F4E6] py-14 sm:py-16">
        {/* Decorative blur */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#4CAF50]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#2E7D32]/20 blur-3xl" />

        {/* Content */}
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 text-xs font-semibold text-[#2E7D32] shadow-sm">
            ✉️ Newsletter
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#163020]">
            Never Miss a Deal
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#5F7A67] max-w-xl mx-auto">
            Get exclusive offers, fresh arrivals, and members-only discounts
            straight to your inbox.
          </p>

          {/* Form */}
          <form className="mt-8 flex flex-col sm:flex-row items-center gap-3 bg-white rounded-2xl p-2 shadow-lg">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-xl outline-none text-sm sm:text-base text-gray-700 placeholder-gray-400"
            />

            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3 rounded-xl text-sm sm:text-base font-semibold text-white shadow-md transition-all hover:shadow-lg"
              style={{
                background: "linear-gradient(to right, #4CAF50, #2E7D32)",
              }}
            >
              Subscribe
            </button>
          </form>

          {/* Trust note */}
          <p className="mt-4 text-xs text-[#6B8E75]">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsLetter;
