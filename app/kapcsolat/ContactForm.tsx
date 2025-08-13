'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors: _errors },
    reset
  } = useForm<FormData>();

  const onSubmit = async (_data: FormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you would send the data to your API
      // const response = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data),
      // });
      // if (!response.ok) throw new Error('Hiba történt a küldés során');
      
      setSubmitStatus({
        success: true,
        message: 'Köszönjük üzenetedet! Hamarosan válaszolunk!',
      });
      reset();
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: 'Hiba történt az üzenet küldése során. Kérjük, próbáld újra később.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-800/50">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
        Küldj üzenetet
      </h2>
      
      {submitStatus && (
        <div 
          className={`p-4 mb-6 rounded-lg border ${
            submitStatus.success 
              ? 'bg-green-900/30 border-green-800/50 text-green-200' 
              : 'bg-red-900/30 border-red-800/50 text-red-200'
          }`}
        >
          {submitStatus.message}
        </div>
      )}
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 sm:space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1.5">
            Név <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            {...register('name', { required: 'Kérjük add meg a neved' })}
            className={`w-full px-4 py-3 bg-gray-800/60 border ${
              _errors.name 
                ? 'border-red-500/70' 
                : 'border-gray-700 hover:border-gray-600 focus:border-transparent'
            } rounded-lg focus:ring-2 focus:ring-purple-600/80 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 text-white placeholder-gray-500`}
            placeholder="Teljes neved"
          />
          {_errors.name && (
            <p className="mt-1.5 text-sm text-red-400 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {_errors.name.message}
            </p>
          )}
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">
            Email cím <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            {...register('email', { 
              required: 'Kérjük add meg az email címed',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Érvénytelen email cím'
              }
            })}
            className={`w-full px-4 py-3 bg-gray-800/60 border ${
              _errors.email 
                ? 'border-red-500/70' 
                : 'border-gray-700 hover:border-gray-600 focus:border-transparent'
            } rounded-lg focus:ring-2 focus:ring-purple-600/80 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 text-white placeholder-gray-500`}
            placeholder="email@pelda.hu"
          />
          {_errors.email && (
            <p className="mt-1.5 text-sm text-red-400 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {_errors.email.message}
            </p>
          )}
        </div>
        
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1.5">
            Tárgy
          </label>
          <select
            id="subject"
            {...register('subject')}
            className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 hover:border-gray-600 focus:border-transparent rounded-lg focus:ring-2 focus:ring-purple-600/80 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 text-white cursor-pointer"
            defaultValue="general"
          >
            <option value="general">Általános kérdés</option>
            <option value="tickets">Jegyekkel kapcsolatos kérdés</option>
            <option value="press">Sajtókapcsolat</option>
            <option value="sponsor">Szponzoráció</option>
            <option value="other">Egyéb</option>
          </select>
        </div>
        
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1.5">
            Üzenet <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            {...register('message', { required: 'Kérjük írd le üzeneted' })}
            className={`w-full px-4 py-3 bg-gray-800/60 border ${
              _errors.message 
                ? 'border-red-500/70' 
                : 'border-gray-700 hover:border-gray-600 focus:border-transparent'
            } rounded-lg focus:ring-2 focus:ring-purple-600/80 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 text-white placeholder-gray-500`}
            placeholder="Üzeneted..."
          />
          {_errors.message && (
            <p className="mt-1.5 text-sm text-red-400 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {_errors.message.message}
            </p>
          )}
        </div>
        
        <div className="pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3.5 px-6 rounded-lg font-bold transition-all duration-200 ${
              isSubmitting 
                ? 'bg-purple-800/70 cursor-not-allowed' 
                : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-purple-500/20'
            } text-white flex items-center justify-center`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Küldés folyamatban...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2 -ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Üzenet küldése
              </>
            )}
          </button>
          
          <p className="mt-3 text-xs text-gray-500 text-center">
            Az űrlap elküldésével elfogadod az adatvédelmi szabályzatunkat.
          </p>
        </div>
      </form>
    </div>
  );
}
