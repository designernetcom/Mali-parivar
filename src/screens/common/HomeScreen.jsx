import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, ImageBackground, Dimensions } from 'react-native';
import { Text, Button, Card, Avatar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFonts, Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';
import { useAuth } from '../../hooks/useAuth';

const { width: screenWidth } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  let [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  // Slider data with images
  const sliderData = [
    {
      id: 1,
      image: require('../../../assets/banner.jpeg'),
      title: 'माळी परिवार पूणे',
      description: 'एकजुटीतूनच समाजाची खरी ताकद निर्माण होते',
    },
    {
      id: 2,
      image: require('../../../assets/banner-1.jpeg'),
      title: 'माळी परिवार पूणे',
      description: 'सामूहिक सहभागातून सक्षम समुदायाची उभारणी',
    },
    {
      id: 3,
      image: require('../../../assets/banner-2.jpeg'),
      title: 'माळी परिवार पूणे',
      description: 'सहकार्य आणि सहभागातून समाज विकास',
    },
    {
      id: 4,
      image: require('../../../assets/banner-3.jpeg'),
      title: 'माळी परिवार पूणे',
      description: 'समाजासाठी एकत्र, विकासासाठी कटिबद्ध',
    },
  ];

  // Auto-scroll slider
  useEffect(() => {
    if (!fontsLoaded) return;

    const interval = setInterval(() => {
      setActiveSlide((prevSlide) => {
        const nextSlide = (prevSlide + 1) % sliderData.length;
        sliderRef.current?.scrollTo({
          x: nextSlide * (screenWidth - 32),
          animated: true,
        });
        return nextSlide;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  const handleScroll = (event) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const offset = event.nativeEvent.contentOffset.x;
    const activeIndex = Math.round(offset / slideSize);
    setActiveSlide(activeIndex);
  };

  const GradientCard = ({ icon, title, description, onPress, colors, iconBg }) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.gradientCardWrapper}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientCard}
      >
        <View style={styles.gradientCardContent}>
          <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
            <MaterialCommunityIcons name={icon} size={28} color="#fff" />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.gradientCardTitle}>{title}</Text>
            <Text style={styles.gradientCardDesc}>{description}</Text>
          </View>
          <MaterialCommunityIcons name="arrow-right-circle" size={24} color="rgba(255,255,255,0.8)" />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const FeatureBox = ({ icon, title, description, buttonText, onPress, gradient }) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.featureBoxWrapper}>
      <LinearGradient
        colors={gradient || ['#ffffff', '#f8f9ff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.featureBox}
      >
        {/* <View style={styles.featureIconWrapper}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.featureIcon}
          >
            <MaterialCommunityIcons name={icon} size={32} color="#fff" />
          </LinearGradient>
        </View> */}
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDesc}>{description}</Text>
        <TouchableOpacity onPress={onPress} style={styles.featureButton}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.featureButtonGradient}
          >
            <Text style={styles.featureButtonText}>{buttonText}</Text>
            <MaterialCommunityIcons name="arrow-right" size={18} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
    

      {/* Slider Section */}
      <View style={styles.sliderContainer}>
        <ScrollView
          ref={sliderRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.slider}
        >
          {sliderData.map((slide) => (
            <View key={slide.id} style={styles.slide}>
              <ImageBackground
                source={slide.image}
                style={styles.slideImage}
                resizeMode="cover"
              >
                <LinearGradient
                  colors={['rgba(0, 0, 0, 0.3)', 'rgba(0, 0, 0, 0.6)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={styles.slideOverlay}
                >
                  <Text style={styles.slideTitle}>{slide.title}</Text>
                  <Text style={styles.slideDescription}>{slide.description}</Text>
                </LinearGradient>
              </ImageBackground>
            </View>
          ))}
        </ScrollView>

        {/* Pagination Dots */}
        <View style={styles.paginationContainer}>
          {sliderData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                index === activeSlide && styles.paginationDotActive,
              ]}
            />
          ))}
        </View>
      </View>

      <View style={styles.content}>
        {/* Admin Dashboard - Priority */}
        {user?.isAdmin && (
          <View style={styles.section}>
            <GradientCard
              title="Admin Dashboard"
              description="Manage registrations & community"
              onPress={() => navigation.navigate('AdminDashboard')}
              colors={['#fa709a', '#fee140']}
              iconBg="rgba(255,255,255,0.25)"
            />
          </View>
        )}

        {/* Main Features */}
        <View style={styles.section}>
          <View style={styles.featuresRow}>
            <FeatureBox
              
              title="Registration"
              description="Join our community in few simple steps"
              buttonText="Register Now"
              onPress={() => navigation.navigate('Registration')}
              gradient={['#ffffff', '#f0f4ff']}
            />


          </View>

          <View style={styles.featuresRow}>
    

            {!user && (
              <FeatureBox
                
                title="Admin Login"
                description="Access management features"
                buttonText="Sign In"
                onPress={() => navigation.navigate('Login')}
                gradient={['#ffffff', '#fffbf0']}
              />
            )}
          </View>
        </View>

        {/* Statistics Section */}
     

        {/* Quick Links */}
        {user && (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>Quick Access</Text>
            <View style={styles.quickLinksRow}>
      



              {user?.isAdmin && (
                <TouchableOpacity
                  style={styles.quickLink}
                  onPress={() => navigation.navigate('AdminDashboard')}
                >
                  <LinearGradient
                    colors={['#fa709a', '#fee140']}
                    style={styles.quickLinkGradient}
                  >
                    <MaterialCommunityIcons name="view-dashboard" size={24} color="#fff" />
                  </LinearGradient>
                  <Text style={styles.quickLinkText}>Admin</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {/* Logout Section */}
        {user && (
          <View style={styles.section}>
            <TouchableOpacity onPress={logout} activeOpacity={0.8}>
              <LinearGradient
                colors={['#ffffff', '#fff5f5']}
                style={styles.logoutCard}
              >
                <View style={styles.logoutContent}>
                  <View style={styles.logoutInfo}>
                    <MaterialCommunityIcons name="account-circle-outline" size={24} color="#666" />
                    <Text style={styles.logoutEmail}>{user.email}</Text>
                  </View>
                  <View style={styles.logoutButton}>
                    <MaterialCommunityIcons name="logout-variant" size={20} color="#d32f2f" />
                    <Text style={styles.logoutText}>Logout</Text>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 adaptive-icon Community</Text>
          <Text style={styles.footerSubtext}>Design And Developed By Netcom Business Solutions Private Limited</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9ff',
  },
  heroSection: {
    width: '100%',
    overflow: 'hidden',
  },
  heroGradientOverlay: {
    paddingTop: 70,
    paddingBottom: 70,
    paddingHorizontal: 20,
  },
  heroOverlay: {
    alignItems: 'center',
  },
  sliderContainer: {
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  slider: {
    width: '100%',
  },
  slide: {
    width: screenWidth - 32,
    height: 200,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  slideImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  slideOverlay: {
    padding: 20,
    justifyContent: 'flex-end',
    minHeight: 120,
  },
  slideTitle: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
    marginBottom: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  slideDescription: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255, 255, 255, 0.95)',
    lineHeight: 18,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ddd',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    width: 24,
    backgroundColor: '#667eea',
  },
  heroTitle: {
    fontSize: 32,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  heroSubtitle: {
    fontSize: 16,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.95)',
    textAlign: 'center',
    marginBottom: 24,
  },
  userCard: {
    width: '100%',
    marginTop: 8,
    borderRadius: 16,
    overflow: 'hidden',
  },
  userCardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  avatar: {
    backgroundColor: '#fff',
  },
  avatarLabel: {
    fontFamily: 'Poppins_700Bold',
    color: '#667eea',
  },
  userInfo: {
    marginLeft: 16,
    flex: 1,
  },
  userGreeting: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.9)',
  },
  userName: {
    fontSize: 20,
    fontFamily: 'Poppins_600SemiBold',
    color: '#fff',
    textTransform: 'capitalize',
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeading: {
    fontSize: 20,
    fontFamily: 'Poppins_600SemiBold',
    color: '#333',
    marginBottom: 12,
  },
  gradientCardWrapper: {
    marginBottom: 12,
    borderRadius: 16,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  gradientCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  gradientCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  gradientCardTitle: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#fff',
    marginBottom: 4,
  },
  gradientCardDesc: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.9)',
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 12,
  },
  featureBoxWrapper: {
    flex: 1,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  featureBox: {
    borderRadius: 30,
    padding: 20,
    alignItems: 'center',
    minHeight: 150,
  },
  featureIconWrapper: {
    marginBottom: 16,
    borderRadius: 50,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  featureIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTitle: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  featureDesc: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 18,
  },
  featureButton: {
    borderRadius: 9,
    overflow: 'hidden',
    marginTop: 'auto',
  },
  featureButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    gap: 9,
  },
  featureButtonText: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: '#fff',
  },
  statsCard: {
    borderRadius: 20,
    padding: 24,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  statsTitle: {
    fontSize: 22,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 12,
  },
  statBox: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  statGradient: {
    padding: 16,
    alignItems: 'center',
    borderRadius: 16,
  },
  statNumber: {
    fontSize: 28,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  quickLinksRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 16,
  },
  quickLink: {
    alignItems: 'center',
    minWidth: 70,
  },
  quickLinkGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  quickLinkText: {
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#666',
  },
  logoutCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoutInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoutEmail: {
    marginLeft: 12,
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#666',
    flex: 1,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: 'rgba(211, 47, 47, 0.1)',
  },
  logoutText: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#d32f2f',
  },
  footer: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#999',
  },
  footerSubtext: {
    fontSize: 11,
    textAlign: 'center'
,    fontFamily: 'Poppins_400Regular',
    color: '#000',
    marginTop: 4,
  },
});
