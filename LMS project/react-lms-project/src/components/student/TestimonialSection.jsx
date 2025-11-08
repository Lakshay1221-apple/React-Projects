import React from "react";
import { assets, dummyTestimonial } from "../../assets/assets";

const TestimonialSection = () => {
  return (
    <div className="pb-14 px-4 md:px-10 lg:px-20 bg-gradient-to-b from-white to-cyan-50">
      <h2 className="text-3xl font-semibold text-gray-800 text-center">
        Testimonials
      </h2>
      <p className="text-base text-gray-500 mt-3 text-center">
        Hear from our learners as they share their journey of transformation,
        success, and how our platform has made a difference in their lives.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
        {dummyTestimonial.map((testimonial, index) => (
          <div
            key={index}
            className="text-sm text-left border border-gray-300 pb-6 rounded-lg bg-white shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
          >
        
            <div className="flex items-center gap-4 px-5 py-4 bg-gray-100">
              <img
                className="h-12 w-12 rounded-full object-cover"
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <h3 className="text-lg font-medium text-gray-800">
                  {testimonial.name}
                </h3>
                <p className="text-gray-600 text-sm">{testimonial.role}</p>
              </div>
            </div>

           
            <div className="px-5 mt-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <img
                    className="h-5"
                    key={i}
                    src={
                      i < Math.floor(testimonial.rating)
                        ? assets.star
                        : assets.star_blank
                    }
                    alt="star"
                  />
                ))}
              </div>
              <p className="text-gray-500 mt-4 leading-relaxed">
                {testimonial.feedback}
              </p><br/>
            </div>
            <a href = "#" className = "text-blue-500 underline px-5">Read More</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialSection;
