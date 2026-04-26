import React, { useState } from 'react';
import { 
  Box, Button, Input, 
  VStack, Heading, Text, Stack 
} from '@chakra-ui/react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';
import { useNavigate, Link } from 'react-router-dom';

export const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  
  // hook של React Router שמאפשר לנו להעביר את המשתמש עמוד
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault(); 
    
    // ולידציה בסיסית בצד לקוח
    if (password !== confirmPassword) {
      setMessage({ text: 'הסיסמאות אינן תואמות!', type: 'error' });
      return;
    }

    setLoading(true);
    setMessage({ text: '', type: '' });
    
    try {
      // פנייה לפיירבייס ליצירת המשתמש החדש
      await createUserWithEmailAndPassword(auth, email, password);
      setMessage({ text: 'נרשמת בהצלחה! מעביר למערכת...', type: 'success' });
      
      // המתנה קלה כדי שהמשתמש יראה את הודעת ההצלחה, ואז מעבר לדאשבורד
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
      
    } catch (error: any) {
      console.error("Firebase Auth Error:", error.code);
      // טיפול בשגיאות נפוצות של פיירבייס
      if (error.code === 'auth/email-already-in-use') {
        setMessage({ text: 'האימייל הזה כבר קיים במערכת.', type: 'error' });
      } else if (error.code === 'auth/weak-password') {
        setMessage({ text: 'הסיסמה חלשה מדי (מינימום 6 תווים).', type: 'error' });
      } else {
        setMessage({ text: 'שגיאה בהרשמה. נסה שנית.', type: 'error' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box w="100%" h="100vh" display="flex" alignItems="center" justifyContent="center" bg="gray.50">
      <Box p={8} maxWidth="400px" w="100%" borderWidth={1} borderRadius={8} boxShadow="lg" bg="white">
        <VStack gap={4} as="form" onSubmit={handleRegister}>
          <Heading size="lg" mb={4}>הרשמה למערכת</Heading>
          
          {message.text && (
            <Text color={message.type === 'error' ? 'red.500' : 'green.500'} fontWeight="bold">
              {message.text}
            </Text>
          )}
          
          <Stack w="100%" gap={1}>
            <Text as="label" fontWeight="medium">אימייל</Text>
            <Input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="name@example.com"
              required
            />
          </Stack>
          
          <Stack w="100%" gap={1}>
            <Text as="label" fontWeight="medium">סיסמה</Text>
            <Input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="מינימום 6 תווים"
              required
              minLength={6}
            />
          </Stack>

          <Stack w="100%" gap={1}>
            <Text as="label" fontWeight="medium">אימות סיסמה</Text>
            <Input 
              type="password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              placeholder="הקלידי שוב את הסיסמה"
              required
              minLength={6}
            />
          </Stack>
          
          <Button type="submit" colorPalette="blue" width="full" loading={loading} mt={4}>
            הרשם
          </Button>

          {/* קישור חזרה לעמוד ההתחברות */}
          <Text fontSize="sm" mt={4}>
            כבר יש לך חשבון?{' '}
            <Link to="/login" style={{ color: '#3182ce', fontWeight: 'bold' }}>
              התחבר כאן
            </Link>
          </Text>
        </VStack>
      </Box>
    </Box>
  );
};