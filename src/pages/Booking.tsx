import  { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, Calendar, Clock, ChevronRight } from 'lucide-react';

export default function Booking() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const services = [
    { id: 'analysis', title: "Color Analysis", price: "$150", duration: "90 min" },
    { id: 'wardrobe', title: "Wardrobe Audit", price: "$300", duration: "3 hrs" },
    { id: 'shopping', title: "Personal Shopping", price: "$450", duration: "4 hrs" }
  ];

  const dates = [
    "Mon, Oct 24", "Tue, Oct 25", "Wed, Oct 26", "Thu, Oct 27", "Fri, Oct 28"
  ];

  const times = [
    "9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"
  ];

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-[#eff6ff] flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-[#bfdbfe] sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center text-[#1e3a8a] font-medium hover:text-[#4361EE] transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div className="font-serif font-bold text-[#1e3a8a]">Cobalt Atelier</div>
          <div className="w-20"></div> {/* Spacer for balance */}
        </div>
      </nav>

      <main className="flex-grow p-6 flex items-center justify-center">
        <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
          {/* Sidebar */}
          <div className="w-full md:w-1/3 bg-[#1e3a8a] p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#4361EE] rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
            
            <h2 className="font-serif text-3xl font-bold mb-2 relative z-10">Book Your Session</h2>
            <p className="text-[#bfdbfe] mb-12 relative z-10">Let's refine your style together.</p>
            
            <div className="space-y-8 relative z-10">
              <div className={`flex items-start gap-4 transition-opacity ${step >= 1 ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 1 ? 'bg-white text-[#1e3a8a] border-white' : 'border-[#bfdbfe] text-[#bfdbfe]'}`}>1</div>
                <div>
                  <h4 className="font-bold">Service</h4>
                  <p className="text-sm text-[#bfdbfe]">{selectedService ? services.find(s => s.id === selectedService)?.title : 'Select a service'}</p>
                </div>
              </div>
              
              <div className={`flex items-start gap-4 transition-opacity ${step >= 2 ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 2 ? 'bg-white text-[#1e3a8a] border-white' : 'border-[#bfdbfe] text-[#bfdbfe]'}`}>2</div>
                <div>
                  <h4 className="font-bold">Date & Time</h4>
                  <p className="text-sm text-[#bfdbfe]">{selectedDate ? `${selectedDate} at ${selectedTime || '...'}` : 'Choose availability'}</p>
                </div>
              </div>
              
              <div className={`flex items-start gap-4 transition-opacity ${step >= 3 ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 3 ? 'bg-white text-[#1e3a8a] border-white' : 'border-[#bfdbfe] text-[#bfdbfe]'}`}>3</div>
                <div>
                  <h4 className="font-bold">Details</h4>
                  <p className="text-sm text-[#bfdbfe]">Your information</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="w-full md:w-2/3 p-8 md:p-12 bg-white overflow-y-auto">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col"
                >
                  <h3 className="font-serif text-2xl font-bold text-[#1e3a8a] mb-6">Select a Service</h3>
                  <div className="space-y-4 flex-grow">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => setSelectedService(service.id)}
                        className={`w-full text-left p-5 rounded-xl border transition-all flex justify-between items-center ${
                          selectedService === service.id 
                            ? 'border-[#4361EE] bg-[#eff6ff] ring-1 ring-[#4361EE]' 
                            : 'border-[#bfdbfe] hover:border-[#4361EE]/50 hover:bg-slate-50'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-[#1e3a8a] text-lg">{service.title}</div>
                          <div className="text-sm text-slate-500 mt-1">{service.duration}</div>
                        </div>
                        <div className="flex items-center">
                          <span className="font-bold text-[#4361EE] text-lg mr-4">{service.price}</span>
                          <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                            selectedService === service.id ? 'bg-[#4361EE] border-[#4361EE]' : 'border-[#bfdbfe]'
                          }`}>
                            {selectedService === service.id && <Check className="w-4 h-4 text-white" />}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="pt-8 flex justify-end">
                    <button 
                      onClick={handleNext}
                      disabled={!selectedService}
                      className="px-8 py-3 bg-[#1e3a8a] text-white rounded-full font-medium hover:bg-[#4361EE] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      Next Step <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col"
                >
                  <h3 className="font-serif text-2xl font-bold text-[#1e3a8a] mb-6">Select Date & Time</h3>
                  
                  <div className="mb-8">
                    <h4 className="text-sm font-bold text-[#1e3a8a] uppercase tracking-wide mb-3 flex items-center">
                      <Calendar className="w-4 h-4 mr-2" /> Date
                    </h4>
                    <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                      {dates.map((date) => (
                        <button
                          key={date}
                          onClick={() => setSelectedDate(date)}
                          className={`flex-shrink-0 px-4 py-3 rounded-lg border transition-all text-sm font-medium whitespace-nowrap ${
                            selectedDate === date
                              ? 'bg-[#1e3a8a] text-white border-[#1e3a8a]'
                              : 'bg-white text-slate-600 border-[#bfdbfe] hover:border-[#4361EE]'
                          }`}
                        >
                          {date}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h4 className="text-sm font-bold text-[#1e3a8a] uppercase tracking-wide mb-3 flex items-center">
                      <Clock className="w-4 h-4 mr-2" /> Time
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {times.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`px-4 py-3 rounded-lg border transition-all text-sm font-medium ${
                            selectedTime === time
                              ? 'bg-[#4361EE] text-white border-[#4361EE]'
                              : 'bg-white text-slate-600 border-[#bfdbfe] hover:border-[#4361EE]'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 flex justify-between">
                    <button 
                      onClick={handleBack}
                      className="px-6 py-3 text-[#1e3a8a] font-medium hover:bg-[#eff6ff] rounded-full transition-colors"
                    >
                      Back
                    </button>
                    <button 
                      onClick={handleNext}
                      disabled={!selectedDate || !selectedTime}
                      className="px-8 py-3 bg-[#1e3a8a] text-white rounded-full font-medium hover:bg-[#4361EE] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      Next Step <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col"
                >
                  <h3 className="font-serif text-2xl font-bold text-[#1e3a8a] mb-6">Your Information</h3>
                  
                  <form className="space-y-5 flex-grow" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#1e3a8a]">First Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-lg border border-[#bfdbfe] focus:border-[#4361EE] focus:ring-2 focus:ring-[#4361EE]/20 outline-none transition-all bg-[#f8fafc]" placeholder="Jane" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#1e3a8a]">Last Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-lg border border-[#bfdbfe] focus:border-[#4361EE] focus:ring-2 focus:ring-[#4361EE]/20 outline-none transition-all bg-[#f8fafc]" placeholder="Doe" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#1e3a8a]">Email Address</label>
                      <input type="email" className="w-full px-4 py-3 rounded-lg border border-[#bfdbfe] focus:border-[#4361EE] focus:ring-2 focus:ring-[#4361EE]/20 outline-none transition-all bg-[#f8fafc]" placeholder="jane@example.com" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#1e3a8a]">Notes (Optional)</label>
                      <textarea className="w-full px-4 py-3 rounded-lg border border-[#bfdbfe] focus:border-[#4361EE] focus:ring-2 focus:ring-[#4361EE]/20 outline-none transition-all bg-[#f8fafc] h-32 resize-none" placeholder="Any specific style goals or concerns?"></textarea>
                    </div>
                  </form>

                  <div className="pt-8 flex justify-between">
                    <button 
                      onClick={handleBack}
                      className="px-6 py-3 text-[#1e3a8a] font-medium hover:bg-[#eff6ff] rounded-full transition-colors"
                    >
                      Back
                    </button>
                    <button 
                      className="px-8 py-3 bg-[#4361EE] text-white rounded-full font-medium hover:bg-[#3b53c9] transition-all shadow-lg shadow-[#4361EE]/20 flex items-center"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}