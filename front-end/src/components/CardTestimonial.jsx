import { FiStar } from 'react-icons/fi';

const CardTestimonial = ({ testimonial }) => {
  return (
    <div className="card p-8 hover:border-secondary transition-all duration-300">
      <div className="flex items-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
          {testimonial.name.charAt(0)}
        </div>
        <div className="mr-4">
          <h4 className="font-heading font-bold text-gray-900 text-lg mb-1">{testimonial.name}</h4>
          <p className="text-sm text-secondary font-semibold">{testimonial.role}</p>
        </div>
      </div>
      <div className="flex mb-4 space-x-1 space-x-reverse">
        {[...Array(5)].map((_, i) => (
          <FiStar
            key={i}
            className={`w-6 h-6 ${
              i < testimonial.rating 
                ? 'text-secondary fill-secondary' 
                : 'text-gray-300'
            } transition-all duration-300`}
          />
        ))}
      </div>
      <p className="text-gray-700 leading-relaxed text-base">{testimonial.text}</p>
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-2 space-x-reverse">
          <div className="w-2 h-2 bg-secondary rounded-full"></div>
          <span className="text-xs text-gray-500 font-medium">رأي موثق</span>
        </div>
      </div>
    </div>
  );
};

export default CardTestimonial;

