"use client";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/260972145856"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="bg-green-500 hover:bg-green-600 text-white px-5 py-4 rounded-full shadow-2xl flex items-center gap-3 transition-all duration-300 hover:scale-105">
        <span className="text-2xl">💬</span>
        <span className="font-semibold hidden sm:block">
          Need Help? Chat With Us
        </span>
      </div>
    </a>
  );
}