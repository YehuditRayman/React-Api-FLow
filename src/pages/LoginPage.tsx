import React, { useState } from 'react';
import {
    Box, Button, Input, VStack, Heading, Text, Stack
} from '@chakra-ui/react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';
import { useNavigate, Link } from 'react-router-dom';

export const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    // ניהול הודעות שגיאה או הצלחה
    const [message, setMessage] = useState({ text: '', type: '' });

    // Hook לניווט בין עמודים
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ text: '', type: '' });

        try {
            // ניסיון התחברות מול פיירבייס
            await signInWithEmailAndPassword(auth, email, password);

            // שליפת הטוקן הסודי של המשתמש שהרגע התחבר
            const token = await auth.currentUser?.getIdToken();
            console.log("🔥 MY FIREBASE TOKEN 🔥:", token);

            setMessage({ text: 'התחברת בהצלחה! מעביר למערכת...', type: 'success' });

            // המתנה של שנייה כדי שהמשתמש יראה את הודעת ההצלחה, ואז מעבר לדאשבורד
            setTimeout(() => {
                navigate('/dashboard');
            }, 1000);

        } catch (error: any) {
            console.error("Login error:", error);
            // טיפול בשגיאות נפוצות
            if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
                setMessage({ text: 'אימייל או סיסמה שגויים.', type: 'error' });
            } else {
                setMessage({ text: 'אירעה שגיאה בהתחברות. נסו שנית.', type: 'error' });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            w="100%"
            h="100vh"
            display="flex"
            alignItems="center"
            justifyContent="center"
            bg="gray.50"
        >
            <Box
                p={8}
                maxWidth="400px"
                w="100%"
                borderWidth={1}
                borderRadius={12}
                boxShadow="xl"
                bg="white"
            >
                <VStack gap={4} as="form" onSubmit={handleLogin}>
                    <Heading size="lg" mb={2}>התחברות למערכת</Heading>

                    {/* הצגת הודעות סטטוס */}
                    {message.text && (
                        <Text
                            color={message.type === 'error' ? 'red.500' : 'green.500'}
                            fontWeight="bold"
                            fontSize="sm"
                        >
                            {message.text}
                        </Text>
                    )}

                    <Stack w="100%" gap={1}>
                        <Text as="label" fontWeight="medium" fontSize="sm">אימייל</Text>
                        <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your@email.com"
                            required
                        />
                    </Stack>

                    <Stack w="100%" gap={1}>
                        <Text as="label" fontWeight="medium" fontSize="sm">סיסמה</Text>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="********"
                            required
                        />
                    </Stack>

                    <Button
                        type="submit"
                        colorPalette="blue"
                        width="full"
                        loading={loading}
                        mt={4}
                        borderRadius="full"
                    >
                        היכנס
                    </Button>

                    <Text fontSize="sm" mt={2} textAlign="center">
                        אין לך חשבון?{' '}
                        <Link to="/register" style={{ color: '#3182ce', fontWeight: 'bold' }}>
                            הרשם כאן
                        </Link>
                    </Text>
                </VStack>
            </Box>
        </Box>
    );
};