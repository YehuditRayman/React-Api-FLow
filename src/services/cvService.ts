import api from './api';

// הגדרת טיפוס (Type) בסיסי לקורות חיים
export interface CvData {
  id: string; // המזהה תמיד יהיה מחרוזת נקייה כאן
  name?: string;
  email?: string;
  expertise?: string;
  [key: string]: any; // מאפשר שדות נוספים
}

// פונקציה לשליפת כל קורות החיים
export const fetchAllCvs = async (): Promise<CvData[]> => {
  try {
    // פונה לנתיב המדויק שיצרנו בשרת. ה-Token כבר מצורף אוטומטית ב-api.ts!
    const response = await api.get('/cv/get-all-cvs');
    
    const rawData = response.data.data;
    
    // מונגו שומר את ה-ID כ- _id. כאן אנחנו ממפים את זה למבנה שה-React מכיר
    return rawData.map((cv: any) => ({
      ...cv,
      id: cv._id || cv.id // לוקח את ה-_id של מונגו, או משאיר את ה-id אם הוא קיים
    }));

  } catch (error) {
    console.error("שגיאה בשליפת קורות החיים:", error);
    throw error;
  }
};

// פונקציה לשליפת קורות חיים לפי מזהה ספציפי (לחיפוש)
export const fetchCvById = async (id: string): Promise<CvData> => {
  try {
    // הנחתי שגם כאן הוספת את הקידומת /tools בשרת
    const response = await api.post('/cv/get-cv', { id });
    
    const cv = response.data.data || response.data;
    
    // מתקנים גם כאן את המזהה של מונגו
    return {
      ...cv,
      id: cv._id || cv.id
    };
  } catch (error) {
    console.error(`שגיאה בשליפת קורות חיים עבור מזהה ${id}:`, error);
    throw error;
  }
};