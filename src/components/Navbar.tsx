import React from 'react';
import { Box, Flex, HStack, Button, Text, Container } from '@chakra-ui/react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  // פונקציה שבודקת אם הקישור כרגע פעיל
  const isActive = (path: string) => location.pathname === path;

  return (
    <Box
      position="sticky"
      top={0}
      zIndex={50}
      // אפקט Glassmorphism - שקוף למחצה עם טשטוש של מה שמאחוריו
      bg="rgba(255, 255, 255, 0.75)"
      backdropFilter="blur(12px)"
      borderBottom="1px solid"
      borderColor="whiteAlpha.300"
      boxShadow="0 4px 30px rgba(0, 0, 0, 0.05)"
    >
      <Container maxWidth="1200px" px={6}>
        <Flex h={16} alignItems="center" justifyContent="space-between">
          
          {/* לוגו גרדיאנט חדשני */}
          <Text 
            fontSize="2xl" 
            fontWeight="extrabold" 
            letterSpacing="tight"
            bgImage="linear-gradient(to right, #3182ce, #805ad5)" // כחול לסגול
            bgClip="text"
            color="transparent"
          >
            FlowCV
          </Text>

          {/* תפריט ניווט */}
          <HStack gap={8}>
            {[
              { path: '/dashboard', label: 'דאשבורד' },
              { path: '/cv', label: 'קורות חיים' },
              { path: '/expertise', label: 'מיילים והתמחויות' }
            ].map((link) => (
              <Link key={link.path} to={link.path}>
                <Text
                  fontWeight="bold"
                  fontSize="md"
                  color={isActive(link.path) ? "purple.600" : "gray.500"}
                  transition="all 0.2s"
                  _hover={{ color: "blue.500", transform: "translateY(-2px)" }}
                  position="relative"
                  // קו תחתון זוהר לעמוד הפעיל
                  _after={isActive(link.path) ? {
                    content: '""',
                    position: "absolute",
                    bottom: "-6px",
                    left: "0",
                    width: "100%",
                    height: "3px",
                    bgImage: "linear-gradient(to right, #3182ce, #805ad5)",
                    borderRadius: "full"
                  } : {}}
                >
                  {link.label}
                </Text>
              </Link>
            ))}
          </HStack>

          {/* כפתור התנתקות מודרני */}
          <Button 
            onClick={handleLogout} 
            colorPalette="red" 
            variant="surface"
            borderRadius="full"
            fontWeight="bold"
            px={6}
            transition="all 0.2s"
            _hover={{ transform: "scale(1.05)", boxShadow: "md" }}
          >
            התנתק
          </Button>
        </Flex>
      </Container>
    </Box>
  );
};