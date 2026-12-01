import { ArrowUpRight, Phone, MapPin, Clock } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#F6FAF7] py-24 px-5 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="w-8 h-[2px] bg-[#269B50]" />
          <span
            className="text-xs tracking-[3px] font-semibold
            text-[#269B50] uppercase"
          >
            Get in touch
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* LEFT */}
          <div className="flex flex-col justify-between">
            <div>
              <h2
                className="text-5xl md:text-7xl font-semibold
                tracking-[-3px] leading-[1.05] text-[#192B23]"
              >
                Let's make
                <br />
                business
                <br />
                <span className="text-[#269B50]">happen.</span>
              </h2>

              <p
                className="mt-8 text-gray-500 leading-8
                max-w-md text-lg"
              >
                Have questions about starting or managing your business? Connect
                with our team for registration, licensing and compliance
                assistance.
              </p>
            </div>

            <div className="mt-14">
              <p
                className="text-xs uppercase tracking-[2px]
                text-gray-400 mb-5"
              >
                Direct contact
              </p>

              <a
                href="mailto:info@pgcagency.in"
                className="flex items-center justify-between
                border-b border-[#dce8df] py-5 group"
              >
                <span
                  className="text-xl md:text-2xl font-medium
                  text-[#192B23] group-hover:text-[#269B50] transition"
                >
                  info@pgcagency.in
                </span>
                <ArrowUpRight className="text-[#269B50]" size={22} />
              </a>

              <a
                href="tel:+919717202879"
                className="flex items-center justify-between
                border-b border-[#dce8df] py-5 group"
              >
                <span
                  className="text-xl md:text-2xl font-medium
                  text-[#192B23] group-hover:text-[#269B50] transition"
                >
                  +91 9717202879
                </span>
                <ArrowUpRight className="text-[#269B50]" size={22} />
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div
            className="relative bg-[#E7F2E9] rounded-[28px]
            p-7 md:p-11 overflow-hidden"
          >
        

            <div className="relative z-10">
              <div className="flex justify-between items-center">
                <span
                  className="text-xs tracking-[2px]
                  font-semibold text-[#269B50]"
                >
                  OUR OFFICE
                </span>
                <span className="text-xs text-[#192B23]/50">
                  NEW DELHI, INDIA
                </span>
              </div>

              <div className="mt-14">
                <div
                  className="w-14 h-14 bg-[#269B50]
                  rounded-2xl flex items-center justify-center
                  text-white"
                >
                  <MapPin size={25} />
                </div>

                <h3
                  className="text-3xl md:text-4xl font-semibold
                  text-[#192B23] mt-7 leading-tight"
                >
                  Come visit us.
                </h3>

                <p
                  className="text-[#192B23]/65 leading-7 mt-5
                  max-w-sm"
                >
                  B-4, First Floor, Prahlad Market, Block 52, Above Paulson Dry
                  Cleaners, Desh Bandhu Gupta Road, Karol Bagh, New Delhi –
                  110005.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=B-4+Prahlad+Market+Karol+Bagh+New+Delhi+110005"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 mt-7
                  bg-[#192B23] text-white px-6 py-4 rounded-full
                  text-sm font-semibold hover:bg-[#269B50] transition"
                >
                  Get directions <ArrowUpRight size={17} />
                </a>
              </div>

              <div
                className="border-t border-[#192B23]/15 mt-14
                pt-8 grid grid-cols-2 gap-7"
              >
                <div>
                  <div
                    className="flex gap-2 items-center
                    text-[#269B50] mb-3"
                  >
                    <Clock size={17} />
                    <span className="text-xs font-semibold uppercase">
                      Working hours
                    </span>
                  </div>
                  <p className="text-[#192B23] font-medium">Mon – Sun</p>
                  <p className="text-sm text-gray-500 mt-1">10 AM – 10 PM*</p>
                </div>

                <div>
                  <div
                    className="flex gap-2 items-center
                    text-[#269B50] mb-3"
                  >
                    <Phone size={17} />
                    <span className="text-xs font-semibold uppercase">
                      Call us
                    </span>
                  </div>
                  <a
                    href="tel:+919971522879"
                    className="text-[#192B23] font-medium"
                  >
                    +91 9971522879
                  </a>
                  <p className="text-sm text-gray-500 mt-1">011-45636736</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom banner */}
        <div
          className="mt-10 bg-[#192B23] rounded-2xl
          px-7 py-7 md:px-10 md:py-8 flex flex-col
          md:flex-row justify-between items-center gap-5"
        >
          <div>
            <p
              className="text-xs tracking-[2px] text-[#8BD4A2]
              uppercase mb-2"
            >
              Ready to get started?
            </p>
            <h3
              className="text-white text-xl md:text-2xl
              font-semibold"
            >
              Your business deserves the right support.
            </h3>
          </div>

          <a
            href="https://wa.me/919717202879"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-[#269B50] text-white
            px-7 py-4 rounded-full flex items-center gap-3
            font-semibold hover:bg-white hover:text-[#192B23]
            transition"
          >
            Contact our team <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
