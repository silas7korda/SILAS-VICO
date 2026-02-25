import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  FileCheck, 
  CreditCard, 
  ChevronRight, 
  ChevronLeft,
  ShieldCheck,
  AlertCircle,
  Loader2,
  CheckCircle,
  Printer,
  X,
  Linkedin,
  Twitter,
  Instagram,
  ArrowRight
} from 'lucide-react';
import { FileUpload } from './components/FileUpload';
import { PersonalInfo, ApplicationStatus, StudentDetails, ProfessionalDetails, OtherDetails, ApplicationDetails } from './types';

const STEPS = [
  { id: 1, title: 'Personal', icon: User },
  { id: 2, title: 'Verification', icon: ShieldCheck },
  { id: 3, title: 'Application', icon: Briefcase },
  { id: 4, title: 'Finalize', icon: FileCheck },
];

export default function App() {
  const [view, setView] = useState<'landing' | 'application'>('landing');
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [applicationId, setApplicationId] = useState<string | null>(null);

  // Form State
  const [personal, setPersonal] = useState<PersonalInfo>({
    fullName: '',
    dob: '',
    phone: '',
    email: '',
    regionCity: '',
    address: '',
    status: 'Student'
  });

  const [studentDetails, setStudentDetails] = useState<StudentDetails>({
    universityName: '',
    program: '',
    level: '',
    studentProofType: 'School ID',
    studentProof: '',
    legalDocType: 'Ghana Card',
    legalDoc: '',
    selfie: ''
  });

  const [profDetails, setProfDetails] = useState<ProfessionalDetails>({
    companyName: '',
    companyType: '',
    position: '',
    yearsExperience: '',
    proofOfEmployment: '',
    legalDocType: 'Ghana Card',
    legalDoc: '',
    selfie: ''
  });

  const [otherDetails, setOtherDetails] = useState<OtherDetails>({
    q1: '',
    q2: '',
    q3: '',
    legalDocType: 'Ghana Card',
    legalDoc: '',
    selfie: ''
  });

  const [appDetails, setAppDetails] = useState<ApplicationDetails>({
    role: '',
    yearsExperience: '',
    portfolio: '',
    socialPlatform: 'Instagram',
    socialHandle: '',
    workSamples: [
      { type: 'file', value: '' },
      { type: 'file', value: '' },
      { type: 'file', value: '' }
    ],
    freeHours: '',
    availability: 'Remote',
    workType: 'Full-time',
    motivation: {
      whyJoin: '',
      valueBring: '',
      projectInterest: '',
      differentiation: ''
    },
    confidentiality: false
  });

  const [signature, setSignature] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Validation
  const isAgeValid = (dob: string) => {
    if (!dob) return true;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 15;
  };

  const handlePayment = async () => {
    setPaymentLoading(true);
    // Simulate payment gateway
    setTimeout(async () => {
      const id = 'VJX-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      const details = personal.status === 'Student' ? studentDetails : personal.status === 'Other' ? otherDetails : profDetails;
      
      try {
        const res = await fetch('/api/applications/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id,
            personal,
            details,
            skills: appDetails,
            motivation: appDetails.motivation
          })
        });
        if (res.ok) {
          setApplicationId(id);
          setShowPayment(false);
        } else {
          alert("Submission failed. Please try again.");
        }
      } catch (e) {
        alert("Network error. Please try again.");
      } finally {
        setPaymentLoading(false);
      }
    }, 2000);
  };

  if (applicationId) {
    return (
      <div className="min-h-screen bg-vjx-dark flex flex-col md:flex-row perspective-1000">
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="md:w-1/2 p-12 flex flex-col justify-center bg-vjx-red text-white relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
          <h1 className="editorial-title text-[15vw] mb-8 relative z-10">SUCCESS</h1>
          <p className="text-2xl font-display font-bold uppercase tracking-widest opacity-80 relative z-10">Application Received</p>
        </motion.div>
        
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="md:w-1/2 p-12 flex flex-col justify-center bg-vjx-dark"
        >
          <div className="max-w-md mx-auto">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
              className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mb-12 shadow-2xl shadow-emerald-500/20"
            >
              <CheckCircle className="w-12 h-12 text-white" />
            </motion.div>
            
            <h2 className="flyer-heading text-5xl mb-6">Welcome to the Lab</h2>
            <p className="text-white/60 mb-12 text-lg leading-relaxed">Your application is now under review. We've sent a confirmation to <span className="text-white font-bold">{personal.email}</span>.</p>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="border-2 border-white/10 p-8 mb-12 bg-white/5 rounded-2xl"
            >
              <p className="text-[11px] text-white/40 uppercase tracking-[0.3em] font-bold mb-4">Reference ID</p>
              <p className="text-4xl font-display font-black text-vjx-red tracking-tighter">{applicationId}</p>
            </motion.div>

            <div className="flex flex-col gap-6">
              <button onClick={() => window.print()} className="btn-primary py-6 flex items-center justify-center gap-4">
                <Printer className="w-6 h-6" /> Print Confirmation
              </button>
              <button onClick={() => {
                setApplicationId(null);
                setView('landing');
                setCurrentStep(1);
              }} className="btn-secondary py-6">
                Return to Entry
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-vjx-dark flex flex-col items-center justify-center relative overflow-hidden p-6 text-center">
        {/* Background Image - Person */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0 flex items-end justify-center"
        >
          <img 
            src="https://res.cloudinary.com/dmuddhfdr/image/upload/v1771483210/image-removebg-preview_19_pyi1iz.png" 
            alt="Person"
            className="h-[90%] w-auto object-contain opacity-60"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Atmospheric Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(225,29,72,0.1),transparent_70%)] pointer-events-none z-1" />
        
        {/* Content */}
        <div className="relative z-10 max-w-lg space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight drop-shadow-2xl">
              VJX Creative Labs – Official Membership Application
            </h1>
            <p className="text-lg md:text-xl text-white/60 font-medium drop-shadow-lg">
              Please provide accurate information. All data will be treated confidentially.
            </p>
          </motion.div>

          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(225,29,72,0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setView('application')}
            className="bg-white text-vjx-red font-bold text-xl md:text-2xl px-12 py-4 rounded-md shadow-2xl hover:bg-neutral-100 transition-all"
          >
            Join Lab
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-vjx-dark flex flex-col items-center overflow-x-hidden">
      {/* Mobile-First Container */}
      <div className="w-full max-w-2xl min-h-screen flex flex-col relative bg-vjx-dark shadow-2xl shadow-black/50">
        
        {/* Header: Branding & Progress */}
        <div className="w-full bg-vjx-red p-6 flex flex-col relative overflow-hidden shrink-0 z-30">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)] pointer-events-none" />
          
          {/* Back Button */}
          <button 
            onClick={() => setView('landing')}
            className="absolute top-6 right-6 z-30 w-10 h-10 bg-black/20 rounded-full flex items-center justify-center text-white hover:bg-black/40 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="absolute top-0 left-0 w-full bg-black/10 py-1 marquee-container z-20">
            <div className="marquee-content">
              {[1,2,3,4].map(i => (
                <span key={i} className="text-[8px] font-black uppercase tracking-[0.5em] px-8 text-white/40">
                  VJX CREATIVE LABS — ADMISSIONS OPEN 2026 — JOIN THE FUTURE — 
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-6">
            <div className="flex items-center gap-4 mb-6">
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                onClick={() => setView('landing')}
                className="w-10 h-10 bg-white text-vjx-red flex items-center justify-center font-black text-xl cursor-pointer"
              >
                VJX
              </motion.div>
              <span className="font-display font-bold uppercase tracking-[0.3em] text-xs">Creative Labs</span>
            </div>
            
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {STEPS.map((s) => (
                <motion.div 
                  key={s.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * s.id }}
                  className={`flex items-center gap-3 transition-all duration-500 shrink-0 ${currentStep === s.id ? 'opacity-100' : 'opacity-30'}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${currentStep === s.id ? 'bg-white text-vjx-red border-white' : 'border-white/20 text-white'}`}>
                    <s.icon className="w-4 h-4" />
                  </div>
                  <p className={`font-display font-bold uppercase tracking-widest text-[10px] ${currentStep === s.id ? 'block' : 'hidden sm:block'}`}>
                    {s.title}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 bg-vjx-dark overflow-y-auto custom-scrollbar relative flex flex-col">
          <div className="flex-1 p-6 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="space-y-12 pb-32"
              >
                  {currentStep === 1 && (
                    <div className="space-y-12">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <h3 className="flyer-heading text-6xl mb-4">Identity</h3>
                        <p className="text-white/40 text-lg">Who are you? Let's start with the basics.</p>
                      </motion.div>

                      <div className="grid grid-cols-1 gap-12">
                        <motion.div 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 }}
                          className="space-y-2"
                        >
                          <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Full Name</label>
                          <input 
                            type="text" 
                            className="input-field" 
                            placeholder="ENTER YOUR NAME"
                            value={personal.fullName}
                            onChange={e => setPersonal({...personal, fullName: e.target.value})}
                          />
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          <div className="space-y-2">
                            <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Date of Birth</label>
                            <input 
                              type="date" 
                              className={`input-field ${!isAgeValid(personal.dob) ? 'border-vjx-red' : ''}`}
                              value={personal.dob}
                              onChange={e => setPersonal({...personal, dob: e.target.value})}
                            />
                            {!isAgeValid(personal.dob) && (
                              <p className="text-[10px] text-vjx-red font-bold uppercase tracking-widest mt-2">Must be at least 15 years old</p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Email Address</label>
                            <input 
                              type="email" 
                              className="input-field" 
                              placeholder="EMAIL@EXAMPLE.COM"
                              value={personal.email}
                              onChange={e => setPersonal({...personal, email: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          <div className="space-y-2">
                            <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Phone Number</label>
                            <input 
                              type="tel" 
                              className="input-field" 
                              placeholder="+233..."
                              value={personal.phone}
                              onChange={e => setPersonal({...personal, phone: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Region / City</label>
                            <input 
                              type="text" 
                              className="input-field" 
                              placeholder="ACCRA, GHANA"
                              value={personal.regionCity}
                              onChange={e => setPersonal({...personal, regionCity: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          <div className="space-y-2">
                            <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Current Status</label>
                            <select 
                              className="input-field"
                              value={personal.status}
                              onChange={e => setPersonal({...personal, status: e.target.value as ApplicationStatus})}
                            >
                              <option value="Student">STUDENT</option>
                              <option value="Employed">EMPLOYED</option>
                              <option value="Freelancer">FREELANCER</option>
                              <option value="Other">OTHER</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Residential Address</label>
                            <input 
                              type="text" 
                              className="input-field" 
                              placeholder="WHERE DO YOU LIVE?"
                              value={personal.address}
                              onChange={e => setPersonal({...personal, address: e.target.value})}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

              {currentStep === 2 && (
                <div className="space-y-12">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="flyer-heading text-6xl mb-4">Verify</h3>
                    <p className="text-white/40 text-lg">Prove your status as a <span className="text-vjx-red font-bold">{personal.status}</span>.</p>
                  </motion.div>

                  {personal.status === 'Student' && (
                    <div className="space-y-12">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-2">
                          <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">University</label>
                          <input type="text" className="input-field" value={studentDetails.universityName} onChange={e => setStudentDetails({...studentDetails, universityName: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Program</label>
                          <input type="text" className="input-field" value={studentDetails.program} onChange={e => setStudentDetails({...studentDetails, program: e.target.value})} />
                        </div>
                      </div>
                      <div className="space-y-6">
                        <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Proof of Enrollment</label>
                        <select 
                          className="input-field"
                          value={studentDetails.studentProofType}
                          onChange={e => setStudentDetails({...studentDetails, studentProofType: e.target.value as any})}
                        >
                          <option value="School ID">SCHOOL ID CARD</option>
                          <option value="Admission Letter">ADMISSION LETTER</option>
                        </select>
                        <FileUpload 
                          label={`UPLOAD ${studentDetails.studentProofType}`} 
                          onUpload={val => setStudentDetails({...studentDetails, studentProof: val})} 
                          preview={studentDetails.studentProof} 
                          required 
                        />
                      </div>
                    </div>
                  )}

                  {(personal.status === 'Employed' || personal.status === 'Freelancer') && (
                    <div className="space-y-12">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-2">
                          <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Company</label>
                          <input type="text" className="input-field" value={profDetails.companyName} onChange={e => setProfDetails({...profDetails, companyName: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Role</label>
                          <input type="text" className="input-field" value={profDetails.position} onChange={e => setProfDetails({...profDetails, position: e.target.value})} />
                        </div>
                      </div>
                      <FileUpload label="PROOF OF EMPLOYMENT" onUpload={val => setProfDetails({...profDetails, proofOfEmployment: val})} preview={profDetails.proofOfEmployment} required />
                    </div>
                  )}

                  {personal.status === 'Other' && (
                    <div className="space-y-12">
                      <div className="space-y-8">
                        <div className="space-y-2">
                          <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Current Activity</label>
                          <textarea className="input-field h-24" value={otherDetails.q1} onChange={e => setOtherDetails({...otherDetails, q1: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Income Source</label>
                          <textarea className="input-field h-24" value={otherDetails.q2} onChange={e => setOtherDetails({...otherDetails, q2: e.target.value})} />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-12 border-t border-white/10 space-y-12">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Legal Identity Document</label>
                      <select 
                        className="input-field"
                        value={personal.status === 'Student' ? studentDetails.legalDocType : personal.status === 'Other' ? otherDetails.legalDocType : profDetails.legalDocType}
                        onChange={e => {
                          const val = e.target.value;
                          if (personal.status === 'Student') setStudentDetails({...studentDetails, legalDocType: val});
                          else if (personal.status === 'Other') setOtherDetails({...otherDetails, legalDocType: val});
                          else setProfDetails({...profDetails, legalDocType: val});
                        }}
                      >
                        <option>GHANA CARD</option>
                        <option>BIRTH CERTIFICATE</option>
                        <option>DRIVER'S LICENSE</option>
                        <option>PASSPORT</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <FileUpload 
                        label="ID DOCUMENT" 
                        onUpload={val => {
                          if (personal.status === 'Student') setStudentDetails({...studentDetails, legalDoc: val});
                          else if (personal.status === 'Other') setOtherDetails({...otherDetails, legalDoc: val});
                          else setProfDetails({...profDetails, legalDoc: val});
                        }} 
                        preview={personal.status === 'Student' ? studentDetails.legalDoc : personal.status === 'Other' ? otherDetails.legalDoc : profDetails.legalDoc}
                        required 
                      />
                      <FileUpload 
                        label="SELFIE WITH ID" 
                        onUpload={val => {
                          if (personal.status === 'Student') setStudentDetails({...studentDetails, selfie: val});
                          else if (personal.status === 'Other') setOtherDetails({...otherDetails, selfie: val});
                          else setProfDetails({...profDetails, selfie: val});
                        }} 
                        preview={personal.status === 'Student' ? studentDetails.selfie : personal.status === 'Other' ? otherDetails.selfie : profDetails.selfie}
                        required 
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-12">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="flyer-heading text-6xl mb-4">Skills</h3>
                    <p className="text-white/40 text-lg">Show us what you can do.</p>
                  </motion.div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Role</label>
                      <select className="input-field" value={appDetails.role} onChange={e => setAppDetails({...appDetails, role: e.target.value})}>
                        <option value="">SELECT ROLE</option>
                        <option>FULL STACK DEVELOPER</option>
                        <option>UI/UX DESIGNER</option>
                        <option>GRAPHIC DESIGNER</option>
                        <option>CONTENT CREATOR</option>
                        <option>PROJECT MANAGER</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Experience (Years)</label>
                      <input type="number" className="input-field" value={appDetails.yearsExperience} onChange={e => setAppDetails({...appDetails, yearsExperience: e.target.value})} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Social Platform</label>
                      <select 
                        className="input-field" 
                        value={appDetails.socialPlatform} 
                        onChange={e => setAppDetails({...appDetails, socialPlatform: e.target.value as any})}
                      >
                        <option value="Instagram">INSTAGRAM</option>
                        <option value="Twitter">TWITTER / X</option>
                        <option value="LinkedIn">LINKEDIN</option>
                        <option value="Behance">BEHANCE</option>
                        <option value="Dribbble">DRIBBBLE</option>
                        <option value="Other">OTHER</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Social Handle / Link</label>
                      <input 
                        type="text" 
                        className="input-field" 
                        placeholder="@username or link"
                        value={appDetails.socialHandle} 
                        onChange={e => setAppDetails({...appDetails, socialHandle: e.target.value})} 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Portfolio URL (Optional)</label>
                    <input 
                      type="url" 
                      className="input-field" 
                      placeholder="https://yourportfolio.com"
                      value={appDetails.portfolio} 
                      onChange={e => setAppDetails({...appDetails, portfolio: e.target.value})} 
                    />
                  </div>

                  <div className="space-y-8">
                    <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Work Samples (2-3 items)</label>
                    <div className="grid grid-cols-1 gap-8">
                      {appDetails.workSamples.map((sample, i) => (
                        <div key={i} className="bg-white/5 p-6 rounded-xl space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-vjx-red">Sample {i+1}</span>
                            <div className="flex bg-vjx-dark rounded-lg p-1">
                              <button 
                                onClick={() => {
                                  const newSamples = [...appDetails.workSamples];
                                  newSamples[i] = { type: 'file', value: '' };
                                  setAppDetails({...appDetails, workSamples: newSamples});
                                }}
                                className={`px-3 py-1 text-[10px] font-bold uppercase rounded-md transition-colors ${sample.type === 'file' ? 'bg-vjx-red text-white' : 'text-white/40'}`}
                              >
                                File
                              </button>
                              <button 
                                onClick={() => {
                                  const newSamples = [...appDetails.workSamples];
                                  newSamples[i] = { type: 'url', value: '' };
                                  setAppDetails({...appDetails, workSamples: newSamples});
                                }}
                                className={`px-3 py-1 text-[10px] font-bold uppercase rounded-md transition-colors ${sample.type === 'url' ? 'bg-vjx-red text-white' : 'text-white/40'}`}
                              >
                                URL
                              </button>
                            </div>
                          </div>
                          
                          {sample.type === 'file' ? (
                            <FileUpload 
                              label={`UPLOAD FILE ${i+1}`} 
                              onUpload={val => {
                                const newSamples = [...appDetails.workSamples];
                                newSamples[i] = { ...newSamples[i], value: val };
                                setAppDetails({...appDetails, workSamples: newSamples});
                              }}
                              preview={sample.value}
                            />
                          ) : (
                            <input 
                              type="url" 
                              className="input-field" 
                              placeholder="https://link-to-your-work.com"
                              value={sample.value}
                              onChange={e => {
                                const newSamples = [...appDetails.workSamples];
                                newSamples[i] = { ...newSamples[i], value: e.target.value };
                                setAppDetails({...appDetails, workSamples: newSamples});
                              }}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-12 pt-12 border-t border-white/10">
                    <h4 className="text-2xl font-display font-bold uppercase tracking-widest text-vjx-red">Motivation</h4>
                    <div className="space-y-8">
                      <div className="space-y-2">
                        <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Why VJX?</label>
                        <textarea className="input-field h-24" value={appDetails.motivation.whyJoin} onChange={e => setAppDetails({...appDetails, motivation: {...appDetails.motivation, whyJoin: e.target.value}})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">What makes you different?</label>
                        <textarea className="input-field h-24" value={appDetails.motivation.differentiation} onChange={e => setAppDetails({...appDetails, motivation: {...appDetails.motivation, differentiation: e.target.value}})} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-12">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="flyer-heading text-6xl mb-4">Finalize</h3>
                    <p className="text-white/40 text-lg">Review and confirm your application.</p>
                  </motion.div>

                  <div className="border-2 border-white/10 p-8 space-y-6 text-sm text-white/60 leading-relaxed uppercase tracking-widest font-bold">
                    <p>1. Information provided is accurate.</p>
                    <p>2. I agree to company policies.</p>
                    <p className="text-vjx-red">3. Processing fee of 10.80pGHC is non-refundable.</p>
                  </div>

                  <div className="space-y-12">
                    <FileUpload label="DIGITAL SIGNATURE" onUpload={setSignature} preview={signature} required />
                    
                    <div className="flex items-center gap-4">
                      <input 
                        type="checkbox" 
                        id="terms"
                        className="w-6 h-6 bg-transparent border-2 border-white/20 text-vjx-red focus:ring-0 rounded-none cursor-pointer"
                        checked={termsAccepted}
                        onChange={e => setTermsAccepted(e.target.checked)}
                      />
                      <label htmlFor="terms" className="text-sm font-bold uppercase tracking-widest cursor-pointer">I accept the terms</label>
                    </div>
                  </div>

                  <div className="bg-vjx-gray p-8 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Processing Fee</p>
                      <p className="text-4xl font-display font-black text-white">10.80pGHC</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="fixed bottom-0 left-0 w-full bg-vjx-dark/80 backdrop-blur-lg p-6 border-t border-white/10 flex items-center justify-between z-40">
                <button 
                  onClick={() => {
                    if (currentStep === 1) setView('landing');
                    else setCurrentStep(s => s - 1);
                  }}
                  className="btn-secondary px-8"
                >
                  {currentStep === 1 ? 'Exit' : 'Back'}
                </button>
                
                {currentStep < 4 ? (
                  <button 
                    onClick={() => setCurrentStep(s => s + 1)}
                    disabled={
                      (currentStep === 1 && (!personal.fullName || !personal.email || !personal.phone || !personal.regionCity || !isAgeValid(personal.dob))) ||
                      (currentStep === 2 && (
                        (personal.status === 'Student' && (!studentDetails.studentProof || !studentDetails.legalDoc || !studentDetails.selfie)) ||
                        ((personal.status === 'Employed' || personal.status === 'Freelancer') && (!profDetails.proofOfEmployment || !profDetails.legalDoc || !profDetails.selfie)) ||
                        (personal.status === 'Other' && (!otherDetails.q1 || !otherDetails.legalDoc || !otherDetails.selfie))
                      )) ||
                      (currentStep === 3 && !appDetails.role)
                    }
                    className="btn-primary flex items-center gap-4 px-8"
                  >
                    Next <ArrowRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button 
                    onClick={() => setShowPayment(true)}
                    disabled={!termsAccepted || !signature}
                    className="btn-primary flex items-center gap-4 px-8"
                  >
                    Pay & Submit <CreditCard className="w-5 h-5" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>

    {/* Payment Modal */}
    <AnimatePresence>
      {showPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-vjx-dark/95 backdrop-blur-sm"
            onClick={() => !paymentLoading && setShowPayment(false)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-md bg-vjx-gray border border-white/10 overflow-hidden"
          >
            <div className="bg-vjx-red p-12 text-white text-center">
              <h3 className="text-3xl font-display font-black uppercase tracking-tighter mb-2">SECURE PAYMENT</h3>
              <div className="text-5xl font-display font-black mt-4 tracking-tighter">10.80pGHC</div>
            </div>
            
            <div className="p-12 space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Method</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="py-4 border-2 border-vjx-red bg-vjx-red/10 text-xs font-bold uppercase tracking-widest">Mobile Money</button>
                    <button className="py-4 border-2 border-white/10 text-xs font-bold uppercase tracking-widest text-white/40">Card</button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Phone</label>
                  <input type="tel" className="input-field" defaultValue={personal.phone} />
                </div>
              </div>

              <button 
                onClick={handlePayment}
                disabled={paymentLoading}
                className="w-full btn-primary py-6"
              >
                {paymentLoading ? (
                  <Loader2 className="w-6 h-6 animate-spin mx-auto" />
                ) : (
                  <>Pay Now</>
                )}
              </button>
            </div>
            
            {!paymentLoading && (
              <button 
                onClick={() => setShowPayment(false)}
                className="absolute top-6 right-6 text-white/20 hover:text-white transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>

    {/* Footer */}
    <footer className="fixed bottom-0 right-0 p-8 flex flex-col items-end gap-6 hidden md:flex">
      <div className="flex gap-6">
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-white/20 hover:text-vjx-red transition-colors">
          <Linkedin className="w-5 h-5" />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-white/20 hover:text-vjx-red transition-colors">
          <Twitter className="w-5 h-5" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-white/20 hover:text-vjx-red transition-colors">
          <Instagram className="w-5 h-5" />
        </a>
      </div>
      <p className="text-[10px] font-bold text-white/10 uppercase tracking-[0.5em]">© 2026 VJX Creative Labs</p>
    </footer>
  </div>
);
}
