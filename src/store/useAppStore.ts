import { create } from 'zustand';
import { Language } from '../locales';

export interface BiodataForm {
  fullName: string;
  dob: string;
  tob: string;
  pob: string;
  height: string;
  bloodGroup: string;
  complexion: string;
  maritalStatus: string;
  caste: string;
  gothram: string;
  star: string;
  rasi: string;
  education: string;
  occupation: string;
  income: string;
  fatherName: string;
  fatherOcc: string;
  motherName: string;
  motherOcc: string;
  brothers: string;
  sisters: string;
  familyType: string;
  familyValues: string;
  familyBackground: string;
  prefAge: string;
  prefHeight: string;
  prefEducation: string;
  prefProfession: string;
  prefLocation: string;
  prefCaste: string;
  prefLifestyle: string;
  contactPerson: string;
  contactRelation: string;
  whatsappNumber: string;
  phone: string;
  email: string;
  address: string;
  photos: string[]; // base64 strings
}

const defaultForm: BiodataForm = {
  fullName: '', dob: '', tob: '', pob: '', height: '', bloodGroup: '', complexion: '',
  maritalStatus: '', caste: '', gothram: '', star: '', rasi: '',
  education: '', occupation: '', income: '',
  fatherName: '', fatherOcc: '', motherName: '', motherOcc: '', brothers: '', sisters: '',
  familyType: '', familyValues: '', familyBackground: '',
  prefAge: '', prefHeight: '', prefEducation: '', prefProfession: '', prefLocation: '', prefCaste: '', prefLifestyle: '',
  contactPerson: '', contactRelation: '', whatsappNumber: '',
  phone: '', email: '', address: '',
  photos: []
};

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;
  formData: BiodataForm;
  setFormData: (data: Partial<BiodataForm>) => void;
  resetForm: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  language: 'en',
  setLanguage: (lang) => set({ language: lang }),
  formData: defaultForm,
  setFormData: (data) => set((state) => ({ formData: { ...state.formData, ...data } })),
  resetForm: () => set({ formData: defaultForm }),
}));
