import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Box, Button, Center, Heading, HStack, Icon, Pressable, Text, VStack } from 'native-base';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedView } from '@/app/components/ThemedView';
import { useThemeColor } from '@/app/hooks/useThemeColor';

type PreferenceOption = 'comprar' | 'alquilar' | 'vender' | 'explorar' | null;

export default function PreferenciasScreen() {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<PreferenceOption>(null);
  const iconColor = useThemeColor({}, 'icon');
  const primaryColor = useThemeColor({}, 'tint');
  const borderColor = useThemeColor({}, 'border');
  const cardBgColor = useThemeColor({}, 'card');

  const handleOptionSelect = (option: PreferenceOption) => {
    setSelectedOption(option);
  };

  const handleContinue = () => {
    if (selectedOption) {
      router.push('/(private)/onboarding/ubicacion' as any);
    }
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={handleGoBack}
        activeOpacity={0.7}
      >
        <Ionicons name="chevron-back" size={28} color={iconColor} />
      </TouchableOpacity>

      <Box flex={1} px={6} pt={14} pb={4}>
        <Center>
          <Heading size="xl" fontWeight="bold" mb={2}>
            ¿Qué deseas hacer?
          </Heading>
          <Text fontSize="md" color="gray.500" mb={8}>
            Quiero...
          </Text>
        </Center>

        <VStack space={4} mb={8}>
          <HStack space={4}>
            <Pressable 
              flex={1} 
              onPress={() => handleOptionSelect('comprar')}
              style={({ pressed }) => [
                { opacity: pressed ? 0.8 : 1 }
              ]}
            >
              <Box 
                bg={cardBgColor}
                borderRadius="xl"
                p={5}
                alignItems="center"
                borderWidth={selectedOption === 'comprar' ? 2 : 0}
                borderColor={primaryColor}
              >
                <Icon as={Ionicons} name="home-outline" size={8} color={iconColor} mb={2} />
                <Text fontWeight="medium">Comprar</Text>
              </Box>
            </Pressable>

            <Pressable 
              flex={1} 
              onPress={() => handleOptionSelect('alquilar')}
              style={({ pressed }) => [
                { opacity: pressed ? 0.8 : 1 }
              ]}
            >
              <Box 
                bg={cardBgColor}
                borderRadius="xl"
                p={5}
                alignItems="center"
                borderWidth={selectedOption === 'alquilar' ? 2 : 0}
                borderColor={primaryColor}
              >
                <Icon as={Ionicons} name="calendar-outline" size={8} color={iconColor} mb={2} />
                <Text fontWeight="medium">Alquilar</Text>
              </Box>
            </Pressable>
          </HStack>

          <HStack space={4}>
            <Pressable 
              flex={1} 
              onPress={() => handleOptionSelect('vender')}
              style={({ pressed }) => [
                { opacity: pressed ? 0.8 : 1 }
              ]}
            >
              <Box 
                bg={cardBgColor}
                borderRadius="xl"
                p={5}
                alignItems="center"
                borderWidth={selectedOption === 'vender' ? 2 : 0}
                borderColor={primaryColor}
              >
                <Icon as={Ionicons} name="cash-outline" size={8} color={iconColor} mb={2} />
                <Text fontWeight="medium">Vender</Text>
              </Box>
            </Pressable>

            <Pressable 
              flex={1} 
              onPress={() => handleOptionSelect('explorar')}
              style={({ pressed }) => [
                { opacity: pressed ? 0.8 : 1 }
              ]}
            >
              <Box 
                bg={cardBgColor}
                borderRadius="xl"
                p={5}
                alignItems="center"
                borderWidth={selectedOption === 'explorar' ? 2 : 0}
                borderColor={primaryColor}
              >
                <Icon as={Ionicons} name="search-outline" size={8} color={iconColor} mb={2} />
                <Text fontWeight="medium">Explorar</Text>
              </Box>
            </Pressable>
          </HStack>
        </VStack>

        <Box flex={1} />

        <Center>
          <Button
            onPress={handleContinue}
            borderRadius="full"
            width="100%"
            height={50}
            backgroundColor={primaryColor}
            _text={{ fontWeight: "medium" }}
            isDisabled={!selectedOption}
            opacity={!selectedOption ? 0.6 : 1}
          >
            Continuar
          </Button>
        </Center>
      </Box>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    padding: 5,
  },
}); 