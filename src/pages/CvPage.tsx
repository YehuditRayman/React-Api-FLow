import React, { useEffect, useState } from 'react';
import { Box, SimpleGrid, Text, Heading, Input, Flex, Spinner, Stack, Badge, Button } from '@chakra-ui/react';
import { fetchAllCvs, type CvData } from '../services/cvService';

export const CvPage = () => {
  const [cvs, setCvs] = useState<CvData[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // משיכת הנתונים מהשרת ברגע שהעמוד נטען
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchAllCvs();
        setCvs(data);
      } catch (err) {
        setError('שגיאה בטעינת הנתונים מהשרת.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // סינון קורות החיים לפי מה ~~~~לד בחיפוש
  const filteredCvs = cvs.filter(cv => 
    cv.name?.includes(searchQuery) || 
    cv.email?.includes(searchQuery) ||
    cv.id?.includes(searchQuery)
  );

  if (loading) {
    return (
      <Flex h="60vh" align="center" justify="center">
        <Spinner size="xl" color="purple.500" borderWidth="4px" />
      </Flex>
    );
  }

  return (
    <Box>
      <Flex justify="space-between" align="center" mb={8} flexWrap="wrap" gap={4}>
        <Heading 
          size="xl" 
          bgImage="linear-gradient(to right, #3182ce, #805ad5)" 
          bgClip="text" 
          color="transparent"
        >
          מאגר המועמדים
        </Heading>
        
        {/* שורת חיפוש מעוצבת */}
        <Input
          placeholder="חיפוש לפי שם, אימייל או ת.ז..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          w={{ base: '100%', md: '300px' }}
          bg="whiteAlpha.800"
          backdropFilter="blur(10px)"
          border="1px solid"
          borderColor="gray.200"
          borderRadius="full"
          px={6}
          boxShadow="sm"
          _focus={{ borderColor: 'purple.400', boxShadow: '0 0 0 1px #9f7aea' }}
        />
      </Flex>

      {error && <Text color="red.500" fontWeight="bold" mb={4}>{error}</Text>}

      {/* גריד הכרטיסיות */}
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
        {filteredCvs.map((cv) => (
          <Box
            key={cv.id}
            bg="rgba(255, 255, 255, 0.6)"
            backdropFilter="blur(16px)"
            border="1px solid"
            borderColor="whiteAlpha.500"
            borderRadius="2xl"
            p={6}
            boxShadow="0 8px 32px rgba(0, 0, 0, 0.05)"
            transition="all 0.3s"
            _hover={{ transform: 'translateY(-5px)', boxShadow: '0 12px 40px rgba(0, 0, 0, 0.1)', borderColor: 'purple.200' }}
          >
            <Stack gap={3}>
              <Flex justify="space-between" align="center">
                <Heading size="md" color="gray.800">{cv.name || 'מועמד ללא שם'}</Heading>
                <Badge colorPalette="purple" variant="subtle" borderRadius="full" px={2}>
                  ID: {cv.id.substring(0, 6)}
                </Badge>
              </Flex>
              
              <Text color="gray.600" fontSize="sm">📧 {cv.email || 'אין אימייל'}</Text>
              
              <Box mt={2}>
                <Text fontSize="xs" fontWeight="bold" color="gray.500" textTransform="uppercase" mb={1}>התמחות מרכזית:</Text>
                <Text color="gray.700" lineClamp={2}>
                  {cv.expertise || 'לא צוינה התמחות ספציפית.'}
                </Text>
              </Box>

              <Button 
                mt={4} 
                variant="outline" 
                colorPalette="blue" 
                borderRadius="full" 
                size="sm"
                w="full"
              >
                צפה בפרופיל המלא
              </Button>
            </Stack>
          </Box>
        ))}
      </SimpleGrid>

      {filteredCvs.length === 0 && !error && (
        <Text textAlign="center" color="gray.500" mt={10} fontSize="lg">
          לא נמצאו מועמדים התואמים לחיפוש שלך.
        </Text>
      )}
    </Box>
  );
};