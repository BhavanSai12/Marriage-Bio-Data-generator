import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select } from '../components/ui/select';
import { ChevronLeftIcon, PhotoIcon, XMarkIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export default function FormPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { formData, setFormData } = useAppStore();
  const [step, setStep] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const steps = [
    t('step_personal'),
    t('step_professional'),
    t('step_family'),
    t('step_preferences'),
    t('step_contact'),
    t('step_photos')
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      navigate('/preview');
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(prev => prev - 1);
      window.scrollTo(0, 0);
    } else {
      navigate('/');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ [e.target.name]: e.target.value });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    if (formData.photos.length + files.length > 3) {
      alert(t('max_photos'));
      return;
    }

    Array.from(files as Iterable<File>).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ photos: [...useAppStore.getState().formData.photos, reader.result as string] });
      };
      reader.readAsDataURL(file);
    });
    
    // Clear input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removePhoto = (index: number) => {
    const newPhotos = [...formData.photos];
    newPhotos.splice(index, 1);
    setFormData({ photos: newPhotos });
  };

  const handleLoadMock = async () => {
    setFormData({
      fullName: "Srikanth Reddy",
      dob: "1995-08-15",
      tob: "08:45",
      pob: "Hyderabad, Telangana",
      height: "5' 10\"",
      bloodGroup: "O+",
      complexion: "Fair",
      maritalStatus: "Never Married",
      caste: "Reddy",
      gothram: "Shiva",
      star: "Ardra",
      rasi: "Mithuna (Gemini)",
      education: "M.Tech in Computer Science",
      occupation: "Software Developer",
      income: "24 LPA",
      fatherName: "Narayan Reddy",
      fatherOcc: "Business",
      motherName: "Sujatha",
      motherOcc: "Homemaker",
      brothers: "1 Younger Brother",
      sisters: "None",
      familyType: "Nuclear Family",
      familyValues: "Traditional yet Modern",
      familyBackground: "Well settled business family from Hyderabad.",
      prefAge: "24 - 28 Years",
      prefHeight: "5' 3\" - 5' 7\"",
      prefEducation: "B.Tech / M.Tech / MBA / Masters",
      prefProfession: "Software, IT, Architecture, or Doctor",
      prefLocation: "Hyderabad, Bangalore, or USA",
      prefCaste: "Reddy",
      prefLifestyle: "Vegetarian / Non-Vegetarian occasionally",
      contactPerson: "Narayan Reddy",
      contactRelation: "Father",
      whatsappNumber: "+91 9876543210",
      phone: "+91 9876543210",
      email: "srikanth.r@example.com",
      address: "Banjara Hills, Hyderabad",
    });

    try {
      const getBase64 = async (url: string) => {
        const response = await fetch(url);
        const blob = await response.blob();
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(blob);
        });
      };
      
      const p1 = await getBase64('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop');
      const p2 = await getBase64('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop');
      
      setFormData({ photos: [p1, p2] });
    } catch {
      // Ignore if fetch fails
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center py-8 px-4 sm:px-8 font-sans">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-sm border border-[#E5E2D9] overflow-hidden flex flex-col md:flex-row">
        {/* Sidebar / Topbar depending on responsive */}
        <div className="bg-[#FDFBF7] md:w-72 border-b md:border-b-0 md:border-r border-[#E5E2D9] p-6 flex flex-col">
          <div className="mb-6 hidden md:block">
            <Button variant="ghost" size="sm" onClick={handlePrev} className="text-[#A09B8E] hover:text-[#8B1D1D] hover:bg-[#F3EFED] px-0 -ml-2 mb-4">
              <ChevronLeftIcon className="w-4 h-4 mr-1" /> Back
            </Button>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#A09B8E] font-bold mb-4">Completion: {Math.round((step / steps.length) * 100)}%</p>
            <div className="w-full h-1.5 bg-[#E5E2D9] rounded-full overflow-hidden">
              <div className="h-full bg-[#8B1D1D] transition-all duration-300" style={{ width: `${(step / steps.length) * 100}%` }}></div>
            </div>
          </div>
          
          <div className="md:hidden flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={handlePrev} className="-ml-2 text-[#7A7568] hover:text-[#333]">
              <ChevronLeftIcon className="w-6 h-6" />
            </Button>
            <div className="text-sm font-semibold text-[#8B1D1D] tracking-tight">Step {step + 1} of {steps.length}</div>
            <div className="w-10"></div>
          </div>

          <nav className="space-y-1 hidden md:block mt-2">
            {steps.map((stepName, index) => {
              const isActive = index === step;
              const isPast = index < step;
              return (
                <div key={index} className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isActive ? 'bg-[#F3EFED] border border-[#D9D1C9] text-[#8B1D1D] font-medium' : isPast ? 'text-[#7A7568]' : 'text-[#7A7568] opacity-60'}`}>
                   <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs ${isActive || isPast ? 'bg-[#8B1D1D] text-white' : 'border border-[#D9D1C9] text-[#7A7568]'}`}>
                     {index + 1}
                   </span>
                   {stepName}
                </div>
              );
            })}
          </nav>
        </div>

        <div className="flex-1 p-6 sm:p-10">
          <header className="mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-2">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-[#2C2C2C] mb-2">{steps[step]}</h2>
                <p className="text-[#7A7568]">Fill in the required information to build your biodata profile.</p>
              </div>
              <div className="flex flex-row gap-2 w-full md:w-auto">
                <Button variant="outline" size="sm" onClick={handleLoadMock} className="text-xs h-8 px-3 flex-1 md:flex-none">Fill Mock Data</Button>
                <Button variant="ghost" size="sm" onClick={() => useAppStore.getState().resetForm()} className="text-xs h-8 px-3 text-red-600 hover:text-red-700 hover:bg-red-50 flex-1 md:flex-none">Reset</Button>
              </div>
            </div>
          </header>

          <div className="space-y-6">
            {step === 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-in slide-in-from-right-4 fade-in duration-300">
                <div>
                  <Label>{t('full_name')} *</Label>
                  <Input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. John Doe" />
                </div>
                <div>
                  <Label>{t('dob')} *</Label>
                  <Input type="date" name="dob" value={formData.dob} onChange={handleChange} />
                </div>
                <div>
                  <Label>{t('tob')} *</Label>
                  <Input type="time" name="tob" value={formData.tob} onChange={handleChange} />
                </div>
                <div>
                  <Label>{t('pob')} *</Label>
                  <Input name="pob" value={formData.pob} onChange={handleChange} placeholder="City, State" />
                </div>
                <div>
                  <Label>{t('height')}</Label>
                  <Input name="height" value={formData.height} onChange={handleChange} placeholder="e.g. 5' 8&quot;" />
                </div>
                <div>
                  <Label>{t('blood_group')}</Label>
                  <Select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange as any}>
                    <option value="">Select...</option>
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                  </Select>
                </div>
                <div>
                   <Label>{t('complexion')}</Label>
                   <Select name="complexion" value={formData.complexion} onChange={handleChange as any}>
                     <option value="">Select...</option>
                     {['Very Fair', 'Fair', 'Wheatish', 'Dark'].map(c => <option key={c} value={c}>{c}</option>)}
                   </Select>
                </div>
                 <div>
                   <Label>{t('marital_status')}</Label>
                   <Select name="maritalStatus" value={formData.maritalStatus} onChange={handleChange as any}>
                     <option value="">Select...</option>
                     {['Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce'].map(m => <option key={m} value={m}>{m}</option>)}
                   </Select>
                </div>
                <div>
                   <Label>{t('caste')}</Label>
                   <Select name="caste" value={formData.caste} onChange={handleChange as any}>
                     <option value="">Select...</option>
                     {['Brahmin', 'Reddy', 'Kamma', 'Kapu', 'Yadav', 'Gowda', 'Padmashali', 'Vysya', 'SC', 'ST', 'BC', 'Muslim', 'Christian', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
                   </Select>
                </div>
                <div>
                   <Label>{t('gothram')}</Label>
                   <Input name="gothram" value={formData.gothram} onChange={handleChange} />
                </div>
                <div>
                   <Label>{t('star')}</Label>
                   <Select name="star" value={formData.star} onChange={handleChange as any}>
                     <option value="">Select...</option>
                     {['Ashwini', 'Bharani', 'Krithika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'].map(s => <option key={s} value={s}>{s}</option>)}
                   </Select>
                </div>
                <div>
                   <Label>{t('rasi')}</Label>
                   <Select name="rasi" value={formData.rasi} onChange={handleChange as any}>
                     <option value="">Select...</option>
                     {['Mesha (Aries)', 'Vrishabha (Taurus)', 'Mithuna (Gemini)', 'Karka (Cancer)', 'Simha (Leo)', 'Kanya (Virgo)', 'Tula (Libra)', 'Vrischika (Scorpio)', 'Dhanu (Sagittarius)', 'Makara (Capricorn)', 'Kumbha (Aquarius)', 'Meena (Pisces)'].map(r => <option key={r} value={r}>{r}</option>)}
                   </Select>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="grid grid-cols-1 gap-5 animate-in slide-in-from-right-4 fade-in duration-300">
                <div>
                  <Label>{t('education')} *</Label>
                  <Input name="education" value={formData.education} onChange={handleChange} placeholder="e.g. B.Tech (Computer Science)" />
                </div>
                <div>
                  <Label>{t('occupation')} *</Label>
                  <Input name="occupation" value={formData.occupation} onChange={handleChange} placeholder="e.g. Software Engineer" />
                </div>
                <div>
                  <Label>{t('income')}</Label>
                  <Input name="income" value={formData.income} onChange={handleChange} placeholder="e.g. 10 LPA" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-in slide-in-from-right-4 fade-in duration-300">
                <div className="sm:col-span-2">
                  <Label>{t('father_name')} *</Label>
                  <Input name="fatherName" value={formData.fatherName} onChange={handleChange} />
                </div>
                <div className="sm:col-span-2">
                  <Label>{t('father_occ')}</Label>
                  <Input name="fatherOcc" value={formData.fatherOcc} onChange={handleChange} />
                </div>
                <div className="sm:col-span-2">
                  <Label>{t('mother_name')} *</Label>
                  <Input name="motherName" value={formData.motherName} onChange={handleChange} />
                </div>
                <div className="sm:col-span-2">
                  <Label>{t('mother_occ')}</Label>
                  <Input name="motherOcc" value={formData.motherOcc} onChange={handleChange} />
                </div>
                <div>
                  <Label>{t('brothers')}</Label>
                  <Input name="brothers" value={formData.brothers} onChange={handleChange} placeholder="e.g. 1 (Married)" />
                </div>
                <div>
                  <Label>{t('sisters')}</Label>
                  <Input name="sisters" value={formData.sisters} onChange={handleChange} placeholder="e.g. None" />
                </div>
                <div>
                  <Label>{t('family_type')}</Label>
                  <Select name="familyType" value={formData.familyType} onChange={handleChange as any}>
                    <option value="">Select...</option>
                    {['Joint Family', 'Nuclear Family', 'Other'].map(v => <option key={v} value={v}>{v}</option>)}
                  </Select>
                </div>
                <div>
                  <Label>{t('family_values')}</Label>
                  <Select name="familyValues" value={formData.familyValues} onChange={handleChange as any}>
                    <option value="">Select...</option>
                    {['Orthodox', 'Traditional', 'Moderate', 'Liberal'].map(v => <option key={v} value={v}>{v}</option>)}
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <Label>{t('family_background')}</Label>
                  <Input name="familyBackground" value={formData.familyBackground} onChange={handleChange} placeholder="e.g. Middle Class, Upper Middle Class" />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-in slide-in-from-right-4 fade-in duration-300">
                <div>
                  <Label>{t('pref_age')}</Label>
                  <Input name="prefAge" value={formData.prefAge} onChange={handleChange} placeholder="e.g. 24 - 28 Years" />
                </div>
                <div>
                  <Label>{t('pref_height')}</Label>
                  <Input name="prefHeight" value={formData.prefHeight} onChange={handleChange} placeholder="e.g. 5' 2&quot; - 5' 6&quot;" />
                </div>
                <div>
                  <Label>{t('pref_education')}</Label>
                  <Input name="prefEducation" value={formData.prefEducation} onChange={handleChange} />
                </div>
                <div>
                  <Label>{t('pref_profession')}</Label>
                  <Input name="prefProfession" value={formData.prefProfession} onChange={handleChange} />
                </div>
                <div>
                  <Label>{t('pref_location')}</Label>
                  <Input name="prefLocation" value={formData.prefLocation} onChange={handleChange} />
                </div>
                <div>
                  <Label>{t('pref_caste')}</Label>
                  <Input name="prefCaste" value={formData.prefCaste} onChange={handleChange} />
                </div>
                <div className="sm:col-span-2">
                  <Label>{t('pref_lifestyle')}</Label>
                  <Input name="prefLifestyle" value={formData.prefLifestyle} onChange={handleChange} />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="grid grid-cols-1 gap-5 animate-in slide-in-from-right-4 fade-in duration-300">
                <div>
                  <Label>{t('contact_person')}</Label>
                  <Input name="contactPerson" value={formData.contactPerson} onChange={handleChange} />
                </div>
                <div>
                  <Label>{t('contact_relation')}</Label>
                  <Input name="contactRelation" value={formData.contactRelation} onChange={handleChange} />
                </div>
                <div>
                  <Label>{t('phone')} *</Label>
                  <Input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div>
                  <Label>{t('whatsapp_no')}</Label>
                  <Input type="tel" name="whatsappNumber" value={formData.whatsappNumber} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div>
                  <Label>{t('email')}</Label>
                  <Input type="email" name="email" value={formData.email} onChange={handleChange} />
                </div>
                <div>
                  <Label>{t('address')} *</Label>
                  <Input name="address" value={formData.address} onChange={handleChange} />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="flex flex-col items-center justify-center py-6 animate-in slide-in-from-right-4 fade-in duration-300">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#F3EFED] text-[#8B1D1D] mb-4 border border-[#D9D1C9]">
                    <PhotoIcon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-[#2C2C2C]">{t('upload_photo')}</h3>
                  <p className="text-sm text-[#7A7568] mt-1">{t('photo_disclaimer')}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full mb-6 max-w-xl mx-auto">
                  {formData.photos.map((photo, i) => (
                     <div key={i} className="relative aspect-[3/4] bg-[#FDFBF7] rounded-xl overflow-hidden border border-[#E5E2D9]">
                        <img src={photo} alt={`Upload ${i}`} className="w-full h-full object-cover" />
                        <button onClick={() => removePhoto(i)} className="absolute top-2 right-2 bg-white/90 backdrop-blur shadow-sm text-[#7A7568] hover:text-[#8B1D1D] p-1.5 rounded-full transition-colors">
                           <XMarkIcon className="w-4 h-4" />
                        </button>
                     </div>
                  ))}
                  {formData.photos.length < 3 && (
                     <button onClick={() => fileInputRef.current?.click()} className="aspect-[3/4] flex flex-col items-center justify-center border border-dashed border-[#A09B8E] rounded-xl text-[#7A7568] hover:border-[#8B1D1D] hover:text-[#8B1D1D] hover:bg-[#F3EFED] transition-all bg-[#F3F1ED]">
                        <PhotoIcon className="w-6 h-6 mb-2" />
                        <span className="text-xs font-bold uppercase tracking-wider">{t('choose_photo')}</span>
                     </button>
                  )}
                </div>

                <input type="file" accept="image/*" multiple className="hidden" ref={fileInputRef} onChange={handlePhotoUpload} />
              </div>
            )}
          </div>

          <div className="mt-10 pt-6 border-t border-[#E5E2D9] flex items-center justify-between">
            <span className="text-xs text-[#7A7568] font-medium flex items-center gap-1.5">
              <CheckCircleIcon className="w-4 h-4 text-[#8B1D1D]" /> {t('draft_saved')}
            </span>
            <Button size="lg" className="px-8" onClick={handleNext}>
              {step === steps.length - 1 ? t('submit') : t('next')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
