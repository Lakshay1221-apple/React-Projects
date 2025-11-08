// import React from 'react'
// import { assets } from '../../assets/assets'

// const Companies = () => {
//   return (
//     <div className = "pt-16"  >
//       <p className = "text-gray-500 text-base">Trusted by learners from</p>

//       <div className='flex flex-wrap items-center justify-center gap-16 mt-10 ' >
 
//         <img src = {assets.microsoft_logo} alt = "Microsoft" className = "w-28" />
//         <img src = {assets.walmart_logo} alt = "Walmark" className = "w-28" />
//         <img src = {assets.accenture_logo} alt = "Accenture" className = "w-28" />
//         <img src = {assets.adobe_logo} alt = "Adobe" className = "w-28" />
//         <img src = {assets.paypal_logo} alt = "PayPal" className = "w-28" />
        


//       </div>
        
//     </div>
//   )
// }

// export default Companies



import React from 'react';
import { assets } from '../../assets/assets';

const Companies = () => {
  const companies = [
    { logo: assets.microsoft_logo, name: 'Microsoft' },
    { logo: assets.walmart_logo, name: 'Walmart' },
    { logo: assets.accenture_logo, name: 'Accenture' },
    { logo: assets.adobe_logo, name: 'Adobe' },
    { logo: assets.paypal_logo, name: 'PayPal' },
    { logo: assets.google_logo, name: 'Google' },
    { logo: assets.amazon_logo, name: 'Amazon' },
    { logo: assets.apple_logo, name: 'Apple' },
  ];

  return (
    <div className="py-16 lg:py-20 overflow-hidden relative w-full">
      
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200/30 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 bg-cyan-200/40 rounded-full blur-lg animate-bounce"></div>
      
     
      <div className="text-center mb-12 px-4 relative z-10">
        <p className="text-gray-700 text-lg md:text-xl font-semibold mb-3">
          Trusted by learners from world's leading companies
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
      </div>

 
      <div className="relative w-full overflow-hidden mb-8">
       
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-blue-50/50 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-cyan-50/50 to-transparent z-10"></div>
        
       
        <div className="flex items-center gap-12 md:gap-16 lg:gap-20 animate-slide-slow">
          {[...companies, ...companies].map((company, index) => (
            <div 
              key={index} 
              className="flex-shrink-0 transform hover:scale-110 transition-transform duration-300 group"
            >
              <img 
                src={company.logo} 
                alt={company.name} 
                className="w-20 md:w-24 lg:w-28 drop-shadow-lg group-hover:drop-shadow-xl transition-all duration-300" 
              />
            </div>
          ))}
        </div>
      </div>

      
      <div className="relative w-full overflow-hidden">
        <div className="flex items-center gap-12 md:gap-16 lg:gap-20 animate-slide-reverse">
          {[...companies.slice(2), ...companies.slice(2)].map((company, index) => (
            <div 
              key={index} 
              className="flex-shrink-0 transform hover:scale-105 transition-transform duration-300 group"
            >
              <img 
                src={company.logo} 
                alt={company.name} 
                className="w-16 md:w-20 lg:w-24 opacity-90 group-hover:opacity-100 group-hover:brightness-110 transition-all duration-300" 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Companies;