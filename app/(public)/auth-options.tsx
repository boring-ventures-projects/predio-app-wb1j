import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Box, Button, Center, Heading, Icon, Text, VStack } from "native-base";
import React from "react";
import { Image, StyleSheet, TouchableOpacity } from "react-native";

import { TermsText } from "@/app/components/TermsText";
import { ThemedText } from "@/app/components/ThemedText";
import { ThemedView } from "@/app/components/ThemedView";
import { useThemeColor } from "@/app/hooks/useThemeColor";
import { useThemedAsset } from "@/app/hooks/useThemedAsset";

// Placeholder para los logos hasta que el usuario los coloque
const logoLight = require("@/assets/images/icon-light.png");
const logoDark = require("@/assets/images/icon-dark.png");

export default function AuthOptionsScreen() {
  const router = useRouter();
  const logo = useThemedAsset(logoLight, logoDark);
  const iconColor = useThemeColor({}, "icon");
  const primaryColor = useThemeColor({}, "tint");
  const borderColor = useThemeColor({}, "border");
  const backgroundColor = useThemeColor({}, "background");

  const handlePredioLogin = () => {
    router.push("/(public)/login" as any);
  };

  const handleGoogleLogin = () => {
    // Aquí se implementaría la lógica de inicio de sesión con Google
    // Por ahora solo es una UI estática
    console.log("Google login pressed");
  };

  const handleRegister = () => {
    router.push("/(public)/register" as any);
  };

  return (
    <ThemedView style={styles.container}>
      <Center flex={1} px={6}>
        <Box marginBottom={10} alignItems="center">
          <Image source={logo} style={styles.logo} resizeMode="contain" />
          <Heading size="xl" fontWeight="bold" mt={4}>
            Bienvenido a Predio
          </Heading>
          <Text mt={2} fontSize="md" textAlign="center">
            La plataforma inmobiliaria más completa de Bolivia
          </Text>
        </Box>

        <VStack space={4} width="100%" maxWidth={350}>
          <Button
            leftIcon={
              <Icon as={Ionicons} name="logo-google" size="sm" opacity={0.7} />
            }
            onPress={handleGoogleLogin}
            colorScheme="gray"
            _text={{ color: "darkText" }}
            variant="outline"
            borderRadius="full"
            height={50}
            borderColor={borderColor}
            backgroundColor={backgroundColor}
          >
            Continuar con Google
          </Button>

          <Button
            onPress={handlePredioLogin}
            backgroundColor={primaryColor}
            borderRadius="full"
            height={50}
          >
            Continuar con Predio
          </Button>
        </VStack>

        <Box position="absolute" bottom={10} width="100%">
          <Center>
            <Box flexDirection="row" alignItems="center" mb={3}>
              <ThemedText>¿No tienes una cuenta? </ThemedText>
              <TouchableOpacity onPress={handleRegister}>
                <ThemedText type="link">Regístrate</ThemedText>
              </TouchableOpacity>
            </Box>
            <TermsText />
          </Center>
        </Box>
      </Center>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    padding: 5,
  },
  logo: {
    width: 100,
    height: 100,
  },
});
