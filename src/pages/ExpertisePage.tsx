import React, { useState } from 'react';
import {
    Box, Heading, Text, Button, SimpleGrid, VStack, HStack, Icon, Badge,
    Flex, Input, Stack // הוספנו Flex ו-Input
} from '@chakra-ui/react';
import { LuSend, LuMail, LuUserCheck, LuFileQuestion } from 'react-icons/lu';
import api from '../services/api';

const EMAIL_TEMPLATES = [
    {
        id: 1,
        title: 'הזמנה לראיון ראשוני',
        description: 'מייל למועמד שנמצא מתאים לשלב הבא.',
        content: 'שלום, שמחנו לקבל את קורות החיים שלך. נשמח לתאם שיחת היכרות בקרוב.',
        icon: LuUserCheck,
        color: 'blue'
    },
    {
        id: 2,
        title: 'בקשת פרטים משלימים',
        description: 'פנייה למועמד שחסר לו מידע מסוים.',
        content: 'שלום, תודה על פנייתך. נשמח לקבל פרטים נוספים אודות הניסיון המקצועי שלך.',
        icon: LuFileQuestion,
        color: 'purple'
    }
];

export const ExpertisePage = () => {
    const [loadingId, setLoadingId] = useState<number | null>(null);

    // הוספת שדות קלט כדי שיהיה למי לשלוח (ה-Controller שלך צריך אותם)
    const [candidateName, setCandidateName] = useState('');
    const [candidateEmail, setCandidateEmail] = useState('');

    const handleSendEmail = async (template: typeof EMAIL_TEMPLATES[0]) => {
        if (!candidateName || !candidateEmail) {
            alert('נא להזין שם ואימייל של המועמד');
            return;
        }

        setLoadingId(template.id);
        try {
            // כאן ביצענו את השינוי:
            await api.post('/extract-expertise', {
                candidate_name: candidateName,
                candidate_email: candidateEmail,
                // במקום template.content ששולח משפט ארוך, אנחנו שולחים את template.title
                expertise: template.title.split(' ').slice(0, 2).join(' ')
            });

            alert('הנתונים נשמרו והמייל נשלח בהצלחה!');
        } catch (error) {
            console.error('Error:', error);
            alert('שגיאה בשליחת המייל.');
        } finally {
            setLoadingId(null);
        }
    };

    return (
        <Box>
            <VStack gap={2} mb={8} textAlign="center">
                <Heading size="2xl" bgImage="linear-gradient(to right, #3182ce, #805ad5)" bgClip="text" color="transparent">
                    מרכז פניות למועמדים
                </Heading>
            </VStack>

            {/* הזנת פרטי המועמד - כדי שה-API שלך יעבוד */}
            <Box mb={10} p={6} bg="whiteAlpha.600" borderRadius="2xl" border="1px solid" borderColor="gray.100">
                <Stack direction={{ base: 'column', md: 'row' }} gap={4}>
                    <Stack flex={1} gap={1}>
                        <Text fontWeight="bold" fontSize="sm">שם המועמד:</Text>
                        <Input
                            placeholder="ישראל ישראלי"
                            value={candidateName}
                            onChange={(e) => setCandidateName(e.target.value)}
                            bg="white"
                        />
                    </Stack>
                    <Stack flex={1} gap={1}>
                        <Text fontWeight="bold" fontSize="sm">אימייל המועמד:</Text>
                        <Input
                            placeholder="example@gmail.com"
                            value={candidateEmail}
                            onChange={(e) => setCandidateEmail(e.target.value)}
                            bg="white"
                        />
                    </Stack>
                </Stack>
            </Box>

            <SimpleGrid columns={{ base: 1, lg: 2 }} gap={6}>
                {EMAIL_TEMPLATES.map((template) => (
                    <Box
                        key={template.id}
                        bg="rgba(255, 255, 255, 0.6)"
                        backdropFilter="blur(16px)"
                        border="1px solid"
                        borderColor="whiteAlpha.500"
                        borderRadius="2xl"
                        p={6}
                        boxShadow="0 8px 32px rgba(0, 0, 0, 0.05)"
                    >
                        <Flex justify="space-between" align="start">
                            <HStack gap={4}>
                                <Box p={3} bg={`${template.color}.50`} borderRadius="xl" color={`${template.color}.500`}>
                                    <Icon as={template.icon} boxSize={6} />
                                </Box>
                                <VStack align="start" gap={0}>
                                    <Heading size="md">{template.title}</Heading>
                                </VStack>
                            </HStack>
                        </Flex>

                        <Box mt={5} p={4} bg="whiteAlpha.800" borderRadius="lg" border="1px dashed" borderColor="gray.200">
                            {/* תיקון: fontStyle במקום italic */}
                            <Text fontSize="sm" color="gray.600" fontStyle="italic">
                                "{template.content}"
                            </Text>
                        </Box>

                        <Button
                            mt={6}
                            w="full"
                            colorPalette={template.color}
                            loading={loadingId === template.id}
                            onClick={() => handleSendEmail(template)}
                            borderRadius="full"
                        >
                            <HStack gap={2}>
                                <Icon as={LuSend} />
                                <Text>שלח מייל כעת</Text>
                            </HStack>
                        </Button>
                    </Box>
                ))}
            </SimpleGrid>
        </Box>
    );
};