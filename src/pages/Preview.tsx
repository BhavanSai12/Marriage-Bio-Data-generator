import { useRef, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../hooks/useTranslation';
import { Button } from '../components/ui/button';
import { ChevronLeftIcon, ArrowDownTrayIcon, ShareIcon, HomeIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function Preview() {
  const { formData } = useAppStore();
  const { t, language } = useTranslation();
  const navigate = useNavigate();
  const [isExporting, setIsExporting] = useState(false);

  const handleDownloadPdf = async () => {
    try {
      setIsExporting(true);
      const buttonEl = document.getElementById('action-buttons');
      if (buttonEl) buttonEl.style.display = 'none';

      let pdf: jsPDF | null = null;
      const pdfWidth = 210;

      // Page 1
      const p1El = document.getElementById('pdf-page-1');
      if (p1El) {
        const canvas1 = await html2canvas(p1El, { scale: 2, useCORS: true, logging: false });
        const imgData1 = canvas1.toDataURL('image/jpeg', 1.0);
        const pdfHeight1 = (canvas1.height * pdfWidth) / canvas1.width;
        
        pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: [pdfWidth, pdfHeight1]
        });
        pdf.addImage(imgData1, 'JPEG', 0, 0, pdfWidth, pdfHeight1);
      }

      // Page 2
      const p2El = document.getElementById('pdf-page-2');
      if (p2El) {
        const canvas2 = await html2canvas(p2El, { scale: 2, useCORS: true, logging: false });
        const imgData2 = canvas2.toDataURL('image/jpeg', 1.0);
        const pdfHeight2 = (canvas2.height * pdfWidth) / canvas2.width;
        
        if (!pdf) {
           pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [pdfWidth, pdfHeight2] });
        } else {
           pdf.addPage([pdfWidth, pdfHeight2], 'portrait');
        }
        pdf.addImage(imgData2, 'JPEG', 0, 0, pdfWidth, pdfHeight2);
      }

      if (pdf) {
        pdf.save(`${formData.fullName || 'Biodata'}_Marriage_Biodata.pdf`);
      }
    } catch (error) {
      console.error("Failed to generate PDF", error);
    } finally {
      const buttonEl = document.getElementById('action-buttons');
      if (buttonEl) buttonEl.style.display = 'flex';
      setIsExporting(false);
    }
  };

  const handleShareWhatsApp = () => {
    const text = language === 'en' 
      ? `Please find the marriage biodata of ${formData.fullName}` 
      : `${formData.fullName} గారి వివాహ బయోడేటా పంపబడింది.`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const DetailRow = ({ label, value }: { label: string, value: string }) => {
    if (!value) return null;
    return (
      <div className="flex flex-col sm:flex-row py-2.5 border-b border-[#E5E2D9] last:border-0">
        <span className="w-full sm:w-1/3 font-bold uppercase tracking-wider text-[#7A7568] text-xs mb-1 sm:mb-0 mt-0.5">{label}</span>
        <span className="w-full sm:w-2/3 text-[#333333] font-medium">{value}</span>
      </div>
    );
  };
  
  const SectionHeader = ({ title }: { title: string }) => (
    <h3 className="font-bold text-[#8B1D1D] bg-[#F3EFED] border border-[#D9D1C9] px-4 min-h-[38px] flex items-center justify-center sm:justify-start mt-6 mb-3 rounded-xl uppercase tracking-wider text-[13px] w-full">
      {title}
    </h3>
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] py-6 sm:py-10 px-4 flex flex-col items-center font-sans tracking-wide">
      {/* Top Actions */}
      <div className="w-full max-w-3xl mb-6 flex items-center justify-between gap-2">
        <Button variant="outline" size="sm" onClick={() => navigate('/form')} className="bg-white border-none shadow-sm text-[#8B1D1D] hover:text-[#721818] text-xs sm:text-sm px-2 sm:px-4" disabled={isExporting}>
          <ChevronLeftIcon className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" /> {t('edit_details')}
        </Button>
        <Button variant="outline" size="sm" onClick={() => navigate('/')} className="bg-white border-none shadow-sm text-[#7A7568] text-xs sm:text-sm px-2 sm:px-4" disabled={isExporting}>
          <HomeIcon className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" /> {t('go_home')}
        </Button>
      </div>

      <div className="w-full overflow-x-auto pb-8">
        <div className="flex flex-col gap-8 w-[210mm] mx-auto shrink-0 px-4 sm:px-0">
          {/* PAGE 1 */}
          <div 
            id="pdf-page-1"
            className="w-[210mm] bg-white shadow-xl text-[#333333] relative border-t-8 border-[#8B1D1D] p-12 shrink-0"
            style={{ minHeight: '297mm' }}
          >
            {/* Header */}
            <div className="flex flex-col items-center mb-8 border-b border-[#E5E2D9] pb-8 text-center pt-2">
              <img src="https://res.cloudinary.com/bbs123/image/upload/v1781345535/Ganesh_Png_Png_Free_Download_PNG_Images_Ganesh_Png_Ganesh_Hindus_God_PNG_Transparent_Background_-_Pngtree_nj8n36.jpg" alt="Om Ganesha" className="h-16 w-auto mb-4 opacity-100 mix-blend-multiply object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling!.classList.remove('hidden'); }} />
              <div className="text-4xl text-[#8B1D1D] mb-4 hidden">🕉️</div>
              <h1 className="text-5xl font-serif font-black text-[#8B1D1D] uppercase tracking-widest mb-3">
                {formData.fullName || 'Your Name'}
              </h1>
              {(formData.occupation || formData.address) && (
                <div className="text-lg text-[#333333] font-medium tracking-wide">
                  <span>{formData.occupation}</span>
                  {formData.occupation && formData.address && <span className="mx-2 text-[#A09B8E]">•</span>}
                  <span>{formData.address}</span>
                </div>
              )}
              <div className="text-xs font-bold text-[#A09B8E] uppercase tracking-[0.3em] mt-5">
                Marriage Biodata
              </div>
            </div>

            <div className="flex flex-row gap-8">
              {/* Left Details */}
              <div className="flex-1">
                <SectionHeader title={t('step_personal')} />
                <div className="px-2">
                  <DetailRow label={t('dob')} value={formData.dob} />
                  <DetailRow label={t('tob')} value={formData.tob} />
                  <DetailRow label={t('pob')} value={formData.pob} />
                  <DetailRow label={t('height')} value={formData.height} />
                  <DetailRow label={t('blood_group')} value={formData.bloodGroup} />
                  <DetailRow label={t('complexion')} value={formData.complexion} />
                  <DetailRow label={t('marital_status')} value={formData.maritalStatus} />
                </div>

                <SectionHeader title="Horoscope Details" />
                <div className="px-2">
                  <DetailRow label={t('caste')} value={formData.caste} />
                  <DetailRow label={t('gothram')} value={formData.gothram} />
                  <DetailRow label={t('star')} value={formData.star} />
                  <DetailRow label={t('rasi')} value={formData.rasi} />
                </div>
              </div>

              {/* Right Main Photo */}
              {formData.photos.length > 0 && (
                <div className="w-72 mt-0 pt-2 shrink-0 flex flex-col items-center">
                  <div className="w-full aspect-[3/4] bg-[#F3F1ED] rounded-xl overflow-hidden border-8 border-white shadow-lg">
                    <img src={formData.photos[0]} alt="Main Profile" className="w-full h-full object-cover" />
                  </div>
                </div>
              )}
            </div>
            
            <div className="mt-16 pt-6 border-t border-[#E5E2D9] text-center text-[10px] text-[#A09B8E] uppercase tracking-widest opacity-60 font-bold absolute bottom-8 left-0 right-0">
              Marriage Biodata | Page 1 / 2
            </div>
          </div>

          {/* PAGE 2 */}
          <div 
            id="pdf-page-2"
            className="w-[210mm] bg-white shadow-xl text-[#333333] relative border-t-8 border-[#8B1D1D] p-12 shrink-0"
            style={{ minHeight: '297mm' }}
          >
            <div className="flex flex-row gap-8">
              <div className="flex-1">
                <SectionHeader title={t('step_professional')} />
                <div className="px-2">
                  <DetailRow label={t('education')} value={formData.education} />
                  <DetailRow label={t('occupation')} value={formData.occupation} />
                  <DetailRow label={t('income')} value={formData.income} />
                </div>

                <SectionHeader title={t('step_family')} />
                <div className="px-2">
                  <DetailRow label={`👨 ${t('father_name')}`} value={formData.fatherName} />
                  <DetailRow label={t('father_occ')} value={formData.fatherOcc} />
                  <DetailRow label={`👩 ${t('mother_name')}`} value={formData.motherName} />
                  <DetailRow label={t('mother_occ')} value={formData.motherOcc} />
                  <DetailRow label={`👶 ${t('brothers')}`} value={formData.brothers} />
                  <DetailRow label={`👶 ${t('sisters')}`} value={formData.sisters} />
                  <DetailRow label={`🏠 ${t('family_type')}`} value={formData.familyType} />
                  <DetailRow label={t('family_values')} value={formData.familyValues} />
                  <DetailRow label={t('family_background')} value={formData.familyBackground} />
                </div>

                <SectionHeader title={t('step_preferences')} />
                <div className="px-2">
                  <DetailRow label={t('pref_age')} value={formData.prefAge} />
                  <DetailRow label={t('pref_height')} value={formData.prefHeight} />
                  <DetailRow label={t('pref_education')} value={formData.prefEducation} />
                  <DetailRow label={t('pref_profession')} value={formData.prefProfession} />
                  <DetailRow label={t('pref_location')} value={formData.prefLocation} />
                  <DetailRow label={t('pref_caste')} value={formData.prefCaste} />
                  <DetailRow label={t('pref_lifestyle')} value={formData.prefLifestyle} />
                </div>

                <SectionHeader title={t('step_contact')} />
                <div className="px-2">
                  <DetailRow label={t('contact_person')} value={formData.contactPerson} />
                  <DetailRow label={t('contact_relation')} value={formData.contactRelation} />
                  <DetailRow label={t('phone')} value={formData.phone} />
                  <DetailRow label={t('whatsapp_no')} value={formData.whatsappNumber} />
                  <DetailRow label={t('email')} value={formData.email} />
                </div>
              </div>

              {/* Right Secondary Photos - Only show if > 1 photo exists */}
              {formData.photos.length > 1 && (
                <div className="w-56 mt-0 pt-2 shrink-0 flex flex-col gap-6">
                  {formData.photos.slice(1).map((photo, i) => (
                    <div key={i} className="w-full aspect-[3/4] bg-[#F3F1ED] rounded-xl overflow-hidden border-4 border-[#E5E2D9] shadow-md">
                      <img src={photo} alt={`Additional Photo ${i+1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="mt-16 pt-6 border-t border-[#E5E2D9] text-center text-[10px] text-[#A09B8E] uppercase tracking-widest opacity-60 font-bold absolute bottom-8 left-0 right-0">
              Marriage Biodata | Page 2 / 2
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons Desktop / Bottom Bar Mobile */}
      <div id="action-buttons" className="fixed bottom-0 left-0 right-0 p-3 sm:p-4 bg-white/90 backdrop-blur-md border-t border-[#E5E2D9] flex flex-row items-center justify-center gap-2 sm:gap-4 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <Button size="lg" className="flex-1 sm:max-w-xs flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 text-[11px] sm:text-base h-12 leading-tight" onClick={handleDownloadPdf} disabled={isExporting}>
          <ArrowDownTrayIcon className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
          <span className="text-center">{isExporting ? 'Wait...' : t('download_pdf')}</span>
        </Button>
        <Button size="lg" variant="outline" className="flex-1 sm:max-w-xs border-green-600 text-green-700 hover:bg-green-50 flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 text-[11px] sm:text-base h-12 leading-tight" onClick={handleShareWhatsApp} disabled={isExporting}>
          <ShareIcon className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
          <span className="text-center text-wrap">{t('share_wa')}</span>
        </Button>
      </div>
      
      {/* Spacer for mobile fixed bottom bar */}
      <div className="h-20"></div>
    </div>
  );
}
