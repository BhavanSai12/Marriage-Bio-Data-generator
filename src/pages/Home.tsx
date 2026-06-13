import { useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
import { Button } from "../components/ui/button";
import { HeartIcon } from "@heroicons/react/24/solid";
import { useTranslation } from "../hooks/useTranslation";

export default function Home() {
  const navigate = useNavigate();
  const setLanguage = useAppStore(state => state.setLanguage);
  const { t, language } = useTranslation();

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center p-4 font-sans text-[#333333]">
      <div className="bg-white p-10 rounded-[24px] shadow-sm w-full max-w-md text-center border border-[#E5E2D9]">
        <div className="w-16 h-16 bg-[#8B1D1D] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-3">
          <HeartIcon className="w-8 h-8 rotate-3" />
        </div>
        <h1 className="text-3xl font-serif font-semibold text-[#8B1D1D] mb-2">{t('app_title')}</h1>
        <p className="text-[#7A7568] mb-8">{t('app_description')}</p>
        
        <div className="space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#A09B8E] mb-3">{t('language_select')}</p>
            <div className="grid grid-cols-2 gap-3 p-1 bg-[#F3F1ED] rounded-xl border border-[#E5E2D9]">
              <Button 
                variant={language === 'en' ? 'default' : 'ghost'}
                onClick={() => setLanguage('en')}
                className="w-full rounded-lg"
              >
                English
              </Button>
              <Button 
                variant={language === 'te' ? 'default' : 'ghost'}
                onClick={() => setLanguage('te')}
                className="w-full rounded-lg"
              >
                తెలుగు
              </Button>
            </div>
          </div>
          
          <div className="pt-2">
            <Button size="lg" className="w-full" onClick={() => navigate('/form')}>
              {t('start_button')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
