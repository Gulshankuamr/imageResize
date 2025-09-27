import React from "react";

const SiteFooter = () => {
  return (
    <footer className="bg-pink-200 text-black ">
      <div className="max-w-[1200px] mx-auto px-6 py-10 grid gap-8 md:grid-cols-3">
        {/* Brand / About */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <h2 className="text-xl font-bold  text-black">Image Toolbox</h2>
          <p className="text-sm leading-relaxed text-gray-600 max-w-xs text-center md:text-left">
            Simple & powerful tools to resize, compress, and optimize your
            images. Made with  by Gulshan.Dev .
          </p>
        </div>

        {/* Useful Links */}
        <div className="flex flex-col items-center gap-2">
          <h3 className="text-lg font-semibold text-black mb-2">Quick Links</h3>
          <a href="#" className="hover:text-white transition-colors text-sm">
            Docs
          </a>
          <a href="#" className="hover:text-white transition-colors text-sm">
            API
          </a>
          <a href="#" className="hover:text-white transition-colors text-sm">
            Contact
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-lg font-semibold text-black mb-2">Follow Me</h3>
          <div className="flex gap-6">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/gulshan-kumar-61b446253/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452H16.86V14.86c0-1.333-.025-3.048-1.857-3.048-1.861 0-2.146 1.45-2.146 2.948v5.692H9.27V9h3.44v1.561h.048c.479-.906 1.647-1.857 3.389-1.857 3.623 0 4.291 2.384 4.291 5.482v6.266zM5.337 7.433a1.99 1.99 0 110-3.981 1.99 1.99 0 010 3.981zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.723v20.555C0 23.23.792 24 1.771 24h20.451C23.2 24 24 23.23 24 22.278V1.723C24 .771 23.2 0 22.225 0z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/developer_tipss/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.056 1.97.24 2.427.403a4.92 4.92 0 011.773 1.153 4.92 4.92 0 011.153 1.773c.163.457.347 1.257.403 2.427.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.24 1.97-.403 2.427a4.92 4.92 0 01-1.153 1.773 4.92 4.92 0 01-1.773 1.153c-.457.163-1.257.347-2.427.403-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.24-2.427-.403a4.92 4.92 0 01-1.773-1.153 4.92 4.92 0 01-1.153-1.773c-.163-.457-.347-1.257-.403-2.427C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.056-1.17.24-1.97.403-2.427a4.92 4.92 0 011.153-1.773 4.92 4.92 0 011.773-1.153c.457-.163 1.257-.347 2.427-.403C8.416 2.175 8.796 2.163 12 2.163zm0 1.684c-3.163 0-3.532.012-4.777.069-1.027.047-1.58.218-1.947.363-.49.19-.84.418-1.207.785a3.238 3.238 0 00-.785 1.207c-.145.367-.316.92-.363 1.947-.057 1.245-.069 1.614-.069 4.777s.012 3.532.069 4.777c.047 1.027.218 1.58.363 1.947.19.49.418.84.785 1.207.367.367.717.595 1.207.785.367.145.92.316 1.947.363 1.245.057 1.614.069 4.777.069s3.532-.012 4.777-.069c1.027-.047 1.58-.218 1.947-.363a3.238 3.238 0 001.207-.785 3.238 3.238 0 00.785-1.207c.145-.367.316-.92.363-1.947.057-1.245.069-1.614.069-4.777s-.012-3.532-.069-4.777c-.047-1.027-.218-1.58-.363-1.947a3.238 3.238 0 00-.785-1.207 3.238 3.238 0 00-1.207-.785c-.367-.145-.92-.316-1.947-.363-1.245-.057-1.614-.069-4.777-.069zm0 3.905a5.252 5.252 0 110 10.505 5.252 5.252 0 010-10.505zm0 8.673a3.421 3.421 0 100-6.842 3.421 3.421 0 000 6.842zm6.406-9.862a1.229 1.229 0 110-2.457 1.229 1.229 0 010 2.457z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-600">
        © 2025 Gulshan.Dev. All rights reserved.
      </div>
    </footer>
  );
};

export default SiteFooter;
