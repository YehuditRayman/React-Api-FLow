import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Box, Spinner } from '@chakra-ui/react';
import { Navbar } from './Navbar';

export const ProtectedRoute = () => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <Box display="flex" h="100vh" alignItems="center" justifyContent="center" bg="gray.50">
        <Spinner size="xl" color="purple.500" borderWidth="4px" />
      </Box>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    // הגדרת קופסה יחסית שתכיל את הרקעים המרחפים
    <Box minH="100vh" bg="#f8fafc" position="relative" overflow="hidden">
      
      {/* אלמנטים גרפיים ברקע (Mesh Gradient) */}
      <Box 
        position="absolute" 
        top="-10%" left="-5%" 
        w="500px" h="500px" 
        bg="purple.300" 
        filter="blur(150px)" 
        borderRadius="full" 
        opacity="0.3" 
        zIndex="0" 
      />
      <Box 
        position="absolute" 
        bottom="-10%" right="-5%" 
        w="600px" h="600px" 
        bg="blue.300" 
        filter="blur(150px)" 
        borderRadius="full" 
        opacity="0.2" 
        zIndex="0" 
      />

      {/* אזור התוכן עצמו (חייב להיות מעל הרקע) */}
      <Box position="relative" zIndex="1">
        <Navbar />
        
        <Box p={8} maxWidth="1200px" margin="0 auto" mt={4}>
          <Outlet /> 
        </Box>
      </Box>
      
    </Box>
  );
};