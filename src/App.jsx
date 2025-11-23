import './App.css';
import pic1 from './assets/pic1.jpg';

function App() {
  return (
    <div className="homepage bg-black text-gray-100">
      <header className="header bg-white text-gray-800 p-6 flex items-center justify-between">
        <div >
          <img src="https://asllc.org/wp-content/uploads/2022/03/ATLANTIS-BUSINESS-SOLUTIONS-LOGO.png" alt="Atlantis Logo" className="w-32" />
        </div>
        <nav className="flex space-x-6">
          <a href="#home" className="text-gray-800 hover:underline">HOME</a>
          <a href="#about" className="text-gray-800 hover:underline">ABOUT</a>
          <a href="#services" className="text-gray-800 hover:underline">SERVICES</a>
          <a href="#why-us" className="text-gray-800 hover:underline">WHY US</a>
          <a href="#careers" className="text-gray-800 hover:underline">CAREERS</a>
          <a href="#contact" className="text-gray-800 hover:underline">CONTACT US</a>
        </nav>
      </header>

      <section id="slide" className="relative w-full h-[726px] bg-cover bg-center" >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 flex flex-col items-start justify-center h-full px-10">
          <p className="text-[#185a5d] text-lg uppercase mb-4">Boutique Style</p>
          <h1 className="text-gray-500  text-4xl md:text-5xl font-semibold leading-tight mb-6">Financial Healthcare<br />Management</h1>
          <p className="text-black text-lg mb-8">We operate as a small company, focused on treating each client as if they are our only one.</p>
          <div className="flex space-x-4">
            <a href="https://asllc.org/about/" className="bg-[#185a5d] text-white px-6 py-3 rounded-full hover:bg-[#9e1e23] transition">Learn More</a>
            <a href="https://asllc.org/contact-us/" className="bg-[#9e1e23] text-white px-6 py-3 rounded-full hover:bg-[#185a5d] transition">Contact Us</a>
          </div>
        </div>
        <div className="absolute bottom-10 top-0 left-0 right-0  ">
      <img src={pic1} alt="Placeholder" className="rounded shadow-lg w-full" />
        </div>
      </section>

      <section id="services" className="services p-15">
        <h2 className="text-2xl font-semibold text-center mb-6">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="service bg-white text-black p-4 shadow-md rounded-md">
            <div className="pt-fancy-box pt-fancybox-style-1">
              <div className="pt-fancy-box-media mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" className="w-12 h-12 fill-[#185A5D]"><path d="M51.1,56H4.1c-2.1,0-3.8-1.7-3.8-3.8V16.5c0-2.1,1.7-3.8,3.8-3.8h46.9c2.1,0,3.8,1.7,3.8,3.8v11.8c0,0.6-0.5,1.1-1.1,1.1c-0.6,0-1.1-0.5-1.1-1.1V16.5c0-0.8-0.7-1.5-1.5-1.5H4.1c-0.8,0-1.5,0.7-1.5,1.5v35.7c0,0.8,0.7,1.5,1.5,1.5h46.9c0.8,0,1.5-0.7,1.5-1.5V40.4c0-0.6,0.5-1.1,1.1-1.1c0.6,0,1.1,0.5,1.1,1.1v11.8C54.8,54.3,53.1,56,51.1,56z" /></svg>
              </div>
              <h5 className="text-xl font-bold mb-2">Accounts Receivable</h5>
              <p className="text-sm mb-4">We are well-versed in multiple billing softwares, as well as telehealth billing, our team assists in overseeing a variety of Accounts Receivable tasks.</p>
              <a href="http://s7s.363.myftpupload.com/accounts-receivable/" className="text-blue-600 hover:underline">Read More</a>
            </div>
          </div>
          <div className="service bg-white text-black p-4 shadow-md rounded-md">
            <div className="pt-fancy-box pt-fancybox-style-1">
              <div className="pt-fancy-box-media mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" className="w-12 h-12 fill-[#185A5D]"><path d="M57,41.6H45.4c-1.5,0-2.7-1.2-2.7-2.7v-9c0-1.5,1.2-2.7,2.7-2.7H57c1.5,0,2.7,1.2,2.7,2.7v9C59.6,40.3,58.4,41.6,57,41.6z" /></svg>
              </div>
              <h5 className="text-xl font-bold mb-2">Accounts Payable</h5>
              <p className="text-sm mb-4">Our robust AP approval process allows us to gather, analyze and review each invoice to ensure accuracy and approval through our streamlined workflow.</p>
              <a href="http://s7s.363.myftpupload.com/accounts-payable/" className="text-blue-600 hover:underline">Read More</a>
            </div>
          </div>
          <div className="service bg-white text-black p-4 shadow-md rounded-md">
            <div className="pt-fancy-box pt-fancybox-style-1">
              <div className="pt-fancy-box-media mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" className="w-12 h-12 fill-[#185A5D]"><path d="M30,38.5c-3.1,0-5.6-2.1-5.6-4.7c0-0.5,0.4-0.8,0.8-0.8s0.8,0.4,0.8,0.8c0,1.7,1.8,3,3.9,3c2.2,0,3.9-1.3,3.9-3c0-1.7-1.8-3-3.9-3c-3.1,0-5.6-2.1-5.6-4.7s2.5-4.7,5.6-4.7c3.1,0,5.6,2.1,5.6,4.7c0,0.5-0.4,0.8-0.8,0.8c-0.5,0-0.8-0.4-0.8-0.8c0-1.7-1.8-3-3.9-3c-2.2,0-3.9,1.3-3.9,3c0,1.7,1.8,3,3.9,3c3.1,0,5.6,2.1,5.6,4.7S33.1,38.5,30,38.5z" /></svg>
              </div>
              <h5 className="text-xl font-bold mb-2">Payroll</h5>
              <p className="text-sm mb-4">We manage payroll, overseeing staff payments, providing employee gross earnings, payroll deductions & net pay, and the facility’s payroll tax liability.</p>
              <a href="http://s7s.363.myftpupload.com/payroll/" className="text-blue-600 hover:underline">Read More</a>
            </div>
          </div>
        </div>
      </section>

     

      <section id="backend-management" className="p-6 bg-gray-100 text-gray-800">
        <div className="container mx-auto flex flex-wrap items-center">
          <div className="w-full md:w-1/2 p-4">
            <img
              src="https://asllc.org/wp-content/uploads/2022/04/care-network-healthcare-management-group-2.jpg"
              alt="Care Network Healthcare Management"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
          <div className="w-full md:w-1/2 p-4">
            <div className="pt-section-title pt-section-title-style-1 text-left">
              <span className="pt-section-sub-title text-[#185A5D] uppercase text-sm font-semibold">YOUR BACK-END</span>
              <h5 className="pt-section-title text-2xl font-bold mb-4">Managing Finances From Beginning to End</h5>
              <p className="mb-4">We tailor services to your systems and provide accessible effective open-communication to your staff, Monday through Friday, 24 hours a day.</p>
              <p className="mb-6">Our comprehensive financial services, allows you to concentrate on upgraded clinical care and improved quality of life for your residents.</p>
              <div className="pt-btn-container">
                <div className="pt-button-block">
                  <a
                    href="http://s7s.363.myftpupload.com/accounts-receivable/"
                    className="pt-button pt-button-flat bg-[#185A5D] text-white px-6 py-3 rounded-full hover:bg-[#9e1e23] transition"
                  >
                    <span className="text">Discover More</span>
                    <i className="ion-chevron-right ml-2"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      

     <footer className="bg-gray-900 text-white py-12">
  <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

    {/* Logo + Description */}
    <div>
      <img
        src="https://asllc.org/wp-content/uploads/2022/03/ATLANTIS-BUSINESS-SOLUTIONS-LOGO.png"
        alt="Atlantis Logo"
        className="w-32 mb-4"
      />
      <p className="text-sm leading-relaxed">
        Atlantis Business Solutions functions as your comprehensive back-end
        financial office, efficiently managing your accounts receivable,
        payable and payroll.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold mb-4 text-[#2fb6b8]">Quick Links</h3>
      <ul className="space-y-2 text-sm">
        <li><a href="https://asllc.org/about/" className="hover:text-[#2fb6b8]">About</a></li>
        <li><a href="https://asllc.org/why-us/" className="hover:text-[#2fb6b8]">Why Us</a></li>
        <li><a href="https://asllc.org/careers/" className="hover:text-[#2fb6b8]">Careers</a></li>
        <li><a href="https://asllc.org/contact-us/" className="hover:text-[#2fb6b8]">Contact Us</a></li>
        <li><a href="https://asllc.org/terms-of-service/" className="hover:text-[#2fb6b8]">Terms of Service</a></li>
        <li><a href="https://asllc.org/privacy-policy/" className="hover:text-[#2fb6b8]">Privacy Policy</a></li>
      </ul>
    </div>

    {/* Services */}
    <div>
      <h3 className="text-lg font-semibold mb-4 text-[#2fb6b8]">Services</h3>
      <ul className="space-y-2 text-sm">
        <li><a href="https://asllc.org/accounts-receivable/" className="hover:text-[#2fb6b8]">Accounts Receivable</a></li>
        <li><a href="https://asllc.org/accounts-payable/" className="hover:text-[#2fb6b8]">Accounts Payable</a></li>
        <li><a href="https://asllc.org/payroll/" className="hover:text-[#2fb6b8]">Payroll</a></li>
      </ul>
    </div>

    {/* Contact Info */}
    <div>
      <h3 className="text-lg font-semibold mb-4 text-[#2fb6b8]">Contact Us</h3>
      <p className="text-sm">265 E Merrick Rd. Valley Stream, NY 11580</p>
      <p className="text-sm mt-2">
        Phone: <a href="tel:(631) 292-1250" className="hover:text-[#2fb6b8]">(631) 292-1250</a>
      </p>
      <p className="text-sm mt-1">
        Email: <a href="mailto:info@asllc.org" className="hover:text-[#2fb6b8]">info@asllc.org</a>
      </p>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="mt-10 text-center border-t border-gray-700 pt-6 text-sm">
    © 2024 Atlantis Business Solutions. All rights reserved.
  </div>
</footer>

    </div>
  );
}

export default App;