import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="pt-[100px]">
      <section className="py-24 sm:py-32 lg:py-40 px-4 sm:px-5 lg:px-10 text-center" style={{ backgroundColor: '#d9927a' }}>
        <div className="max-w-[700px] mx-auto">
          <p className="font-script text-[28px] sm:text-[32px] lg:text-[42px] text-white/80">Error 404</p>
          <h1 className="font-header text-white mt-2 mb-5 text-hero-page">Page Not Found</h1>
          <p className="font-body text-[15px] sm:text-[16px] mb-8 sm:mb-10" style={{ color: 'rgba(255,255,255,0.9)', lineHeight: 1.7 }}>
            The page you were looking for has moved or does not exist.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link to="/" className="btn-girly-dark text-center btn-mobile-full">Back to Home</Link>
            <Link to="/contact" className="btn-girly-dark text-center btn-mobile-full">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
