import { Ionicons } from '@expo/vector-icons';
import { getCurrentPositionAsync } from 'expo-location';
// import { AppleMaps, GoogleMaps } from 'expo-maps';
// import { AppleMapsMapType } from 'expo-maps/build/apple/AppleMaps.types';
// import { GoogleMapsColorScheme, GoogleMapsMapType } from 'expo-maps/build/google/GoogleMaps.types';
import { useRouter } from 'expo-router';
import { Box, Button, HStack, Icon, Modal, VStack } from 'native-base';
import React, { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/app/components/ThemedText';
import { ThemedView } from '@/app/components/ThemedView';
import { useColorScheme } from '@/app/hooks/useColorScheme';
import { useThemeColor } from '@/app/hooks/useThemeColor';

export default function MapaScreen() {
  const router = useRouter();
  const theme = useColorScheme();
  const [location, setLocation] = useState({
    coords: {
      latitude: -17.783337,  // Coordenadas predeterminadas (Santa Cruz, Bolivia)
      longitude: -63.182126,
    }
  });
  const [showHelpModal, setShowHelpModal] = useState(false);
  
  const iconColor = useThemeColor({}, 'icon');
  const primaryColor = useThemeColor({}, 'tint');
  const colors = {
    primary: primaryColor,
  };

  useEffect(() => {
    // Intenta obtener la ubicación del usuario al cargar la pantalla
    const getLocation = async () => {
      try {
        const currentLocation = await getCurrentPositionAsync({});
        setLocation(currentLocation);
      } catch (error) {
        console.error('Error obteniendo ubicación:', error);
        // Mantenemos las coordenadas predeterminadas si hay un error
      }
    };

    getLocation();
  }, []);

  const handleContinue = () => {
    // Aquí se enviaría la información de la ubicación seleccionada
    router.push('/(private)/home' as any);
  };

  const handleGoBack = () => {
    router.back();
  };

  const toggleHelpModal = () => {
    setShowHelpModal(!showHelpModal);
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

      <View style={styles.mapContainer}>
        {/* {Platform.OS === "ios" ? (
          <AppleMaps.View
            style={{ flex: 1 }}
            cameraPosition={{
              coordinates: {
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
              },
              zoom: 17,
            }}
            properties={{
              mapType: AppleMapsMapType.STANDARD,
              isTrafficEnabled: false,
              selectionEnabled: false,
            }}
            uiSettings={{
              compassEnabled: false,
              myLocationButtonEnabled: false,
              scaleBarEnabled: false,
              togglePitchEnabled: false,
            }}
            markers={[
              {
                coordinates: {
                  latitude: location.coords.latitude,
                  longitude: location.coords.longitude,
                },
                systemImage: "mappin",
                tintColor: colors.primary,
                title: "Ubicación seleccionada",
              },
            ]}
          />
        ) : (
          <GoogleMaps.View
            style={{ flex: 1 }}
            colorScheme={
              theme === "dark"
                ? GoogleMapsColorScheme.DARK
                : GoogleMapsColorScheme.LIGHT
            }
            cameraPosition={{
              coordinates: {
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
              },
              zoom: 17,
            }}
            properties={{
              mapType: GoogleMapsMapType.NORMAL,
              isTrafficEnabled: false,
              isBuildingEnabled: true,
              isIndoorEnabled: false,
            }}
            uiSettings={{
              compassEnabled: false,
              myLocationButtonEnabled: false,
              mapToolbarEnabled: false,
              rotationGesturesEnabled: false,
              scrollGesturesEnabled: false,
              tiltGesturesEnabled: false,
              zoomGesturesEnabled: false,
              indoorLevelPickerEnabled: false,
              scaleBarEnabled: false,
              zoomControlsEnabled: false,
            }}
            markers={[
              {
                coordinates: {
                  latitude: location.coords.latitude,
                  longitude: location.coords.longitude,
                },
                draggable: false,
                icon: {
                  uri: "https://maps.gstatic.com/mapfiles/place_api/icons/geocode-71.png",
                },
                showCallout: false,
              },
            ]}
          />
        )} */}

        {/* Botón de ayuda */}
        <TouchableOpacity style={styles.helpButton} onPress={toggleHelpModal}>
          <Box 
            bg="rgba(0,0,0,0.7)" 
            borderRadius="full" 
            w={10} 
            h={10} 
            justifyContent="center" 
            alignItems="center"
          >
            <Ionicons name="help-outline" size={24} color="white" />
          </Box>
        </TouchableOpacity>

        {/* Etiqueta de precio */}
        <View style={styles.priceTag}>
          <Box 
            bg="black" 
            borderRadius="full" 
            px={4} 
            py={2}
          >
            <ThemedText style={{color: 'white', fontWeight: 'bold'}}>
              $145k
            </ThemedText>
          </Box>
        </View>

        {/* Filtros */}
        <TouchableOpacity style={styles.filterButton}>
          <Box 
            bg="black" 
            borderRadius="full" 
            px={4} 
            py={2}
          >
            <ThemedText style={{color: 'white'}}>
              Filtros
            </ThemedText>
          </Box>
        </TouchableOpacity>
      </View>

      {/* Modal de Ayuda */}
      <Modal isOpen={showHelpModal} onClose={toggleHelpModal} size="lg">
        <Modal.Content borderRadius={20}>
          <Modal.Header>Ayuda</Modal.Header>
          <Modal.Body>
            <Box py={2}>
              <ThemedText>
                ¿Necesitas ayuda para ajustar los parámetros de tu búsqueda?
              </ThemedText>
            </Box>
            <HStack space={3} mt={3}>
              <Button 
                flex={1} 
                variant="outline" 
                onPress={toggleHelpModal}
                borderRadius="full"
              >
                No
              </Button>
              <Button 
                flex={1} 
                backgroundColor="black"
                onPress={toggleHelpModal}
                borderRadius="full"
              >
                Sí
              </Button>
            </HStack>
          </Modal.Body>
        </Modal.Content>
      </Modal>

      {/* Navegación inferior */}
      <Box 
        position="absolute" 
        bottom={0} 
        left={0} 
        right={0}
        bg="white" 
        borderTopRadius={20}
        p={4}
        shadow={5}
      >
        <HStack space={3} justifyContent="space-between">
          <Button 
            flex={1}
            variant="ghost"
            onPress={handleContinue}
            borderRadius="full"
            py={3}
          >
            <VStack alignItems="center">
              <Icon as={Ionicons} name="layers-outline" size={6} />
              <ThemedText style={{fontSize: 12}}>Categorías</ThemedText>
            </VStack>
          </Button>
          <Button 
            flex={1}
            variant="ghost"
            onPress={handleContinue}
            borderRadius="full"
            py={3}
          >
            <VStack alignItems="center">
              <Icon as={Ionicons} name="cash-outline" size={6} />
              <ThemedText style={{fontSize: 12}}>Precios</ThemedText>
            </VStack>
          </Button>
          <Button 
            flex={1}
            variant="ghost"
            onPress={handleContinue}
            borderRadius="full"
            py={3}
          >
            <VStack alignItems="center">
              <Icon as={Ionicons} name="heart-outline" size={6} />
              <ThemedText style={{fontSize: 12}}>Favoritos</ThemedText>
            </VStack>
          </Button>
          <Button 
            flex={1}
            variant="ghost"
            onPress={handleContinue}
            borderRadius="full"
            py={3}
          >
            <VStack alignItems="center">
              <Icon as={Ionicons} name="home-outline" size={6} />
              <ThemedText style={{fontSize: 12}}>Inicio</ThemedText>
            </VStack>
          </Button>
          <Button 
            flex={1}
            variant="ghost"
            onPress={handleContinue}
            borderRadius="full"
            py={3}
          >
            <VStack alignItems="center">
              <Icon as={Ionicons} name="person-outline" size={6} />
              <ThemedText style={{fontSize: 12}}>Perfil</ThemedText>
            </VStack>
          </Button>
        </HStack>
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
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  helpButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    zIndex: 10,
  },
  priceTag: {
    position: 'absolute',
    bottom: 150,
    right: '40%',
    zIndex: 10,
  },
  filterButton: {
    position: 'absolute',
    top: 60,
    left: 80,
    zIndex: 10,
  },
}); 