import { Ionicons } from '@expo/vector-icons';
import { getCurrentPositionAsync, requestForegroundPermissionsAsync } from 'expo-location';
import { useRouter } from 'expo-router';
import { Box, Button, Center, Heading, Icon, Input, Pressable, Text, VStack } from 'native-base';
import React, { useState } from 'react';
import { Alert, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedView } from '@/app/components/ThemedView';
import { useThemeColor } from '@/app/hooks/useThemeColor';

type LocationOption = 'current' | 'laPaz' | 'santaCruz' | 'cochabamba' | null;

const popularLocations = [
  { id: 'laPaz', name: 'La Paz' },
  { id: 'santaCruz', name: 'Santa Cruz' },
  { id: 'cochabamba', name: 'Cochabamba' },
];

export default function UbicacionScreen() {
  const router = useRouter();
  const [selectedLocation, setSelectedLocation] = useState<LocationOption>(null);
  const [searchText, setSearchText] = useState('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  
  const iconColor = useThemeColor({}, 'icon');
  const primaryColor = useThemeColor({}, 'tint');
  const inputBgColor = useThemeColor({}, 'backgroundSecondary');

  const handleLocationSelect = (option: LocationOption) => {
    setSelectedLocation(option);
  };

  const handleGetCurrentLocation = async () => {
    setIsLoadingLocation(true);
    try {
      const { status } = await requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permiso de ubicación requerido',
          'Necesitamos acceso a tu ubicación para esta función.',
          [{ text: 'OK' }]
        );
        setIsLoadingLocation(false);
        return;
      }
      
      await getCurrentPositionAsync({});
      setSelectedLocation('current');
      
    } catch (error) {
      console.error('Error getting location:', error);
      Alert.alert('Error', 'No se pudo obtener tu ubicación.');
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const handleContinue = () => {
    if (selectedLocation) {
      router.push('/(private)/onboarding/mapa' as any);
    }
  };

  const handleGoBack = () => {
    router.back();
  };

  // Renderizar punto de selección personalizado
  const CustomRadio = ({ selected }: { selected: boolean }) => (
    <Box 
      width={5} 
      height={5} 
      borderRadius="full" 
      borderWidth={2}
      borderColor={primaryColor}
      bg={selected ? primaryColor : 'transparent'}
      mr={3}
      alignItems="center"
      justifyContent="center"
    >
      {selected && (
        <Box width={2} height={2} borderRadius="full" bg="white" />
      )}
    </Box>
  );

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
            ¿Dónde buscas?
          </Heading>
          <Text fontSize="md" color="gray.500" mb={8}>
            Selecciona una ubicación
          </Text>
        </Center>

        <VStack space={5} mb={8}>
          {/* Campo de búsqueda */}
          <Box
            bg={inputBgColor}
            borderRadius="xl"
            p={1}
            flexDirection="row"
            alignItems="center"
          >
            <Icon as={Ionicons} name="search-outline" size={5} ml={3} color="gray.500" />
            <Input
              placeholder="Buscar por ciudad, zona o barrio"
              borderWidth={0}
              flex={1}
              fontSize="md"
              _focus={{ bg: 'transparent' }}
              value={searchText}
              onChangeText={setSearchText}
            />
          </Box>

          {/* Opción de ubicación actual */}
          <Pressable 
            onPress={handleGetCurrentLocation}
            disabled={isLoadingLocation}
            opacity={isLoadingLocation ? 0.7 : 1}
            style={({ pressed }) => [
              { opacity: pressed ? 0.8 : isLoadingLocation ? 0.7 : 1 }
            ]}
          >
            <Box 
              flexDirection="row" 
              alignItems="center" 
              py={3}
            >
              <CustomRadio selected={selectedLocation === 'current'} />
              <Icon as={Ionicons} name="location-outline" size={5} mr={2} color={iconColor} />
              <Text fontSize="md">Usar mi ubicación actual</Text>
              {isLoadingLocation && (
                <Box ml="auto">
                  <Ionicons name="sync" size={20} color={iconColor} style={{ opacity: 0.5 }} />
                </Box>
              )}
            </Box>
          </Pressable>

          {/* Separador */}
          <Box py={2}>
            <Text color="gray.500" fontSize="sm">Ubicaciones populares</Text>
          </Box>

          {/* Ubicaciones populares */}
          <VStack space={3}>
            {popularLocations.map((location) => (
              <Pressable 
                key={location.id}
                onPress={() => handleLocationSelect(location.id as LocationOption)}
                style={({ pressed }) => [
                  { opacity: pressed ? 0.8 : 1 }
                ]}
              >
                <Box 
                  flexDirection="row" 
                  alignItems="center" 
                  py={2}
                >
                  <CustomRadio selected={selectedLocation === location.id} />
                  <Text fontSize="md">{location.name}</Text>
                </Box>
              </Pressable>
            ))}
          </VStack>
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
            isDisabled={!selectedLocation}
            opacity={!selectedLocation ? 0.6 : 1}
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