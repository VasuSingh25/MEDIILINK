import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { languages } from '@/constants/languages';

export const useLanguage = () => {
  const currentLanguage = useSelector((state: RootState) => state.language.currentLanguage);
  const t = languages[currentLanguage];
  
  return { t, currentLanguage };
};