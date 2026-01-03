import { View, Text, ScrollView, Dimensions, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useState, useEffect, useRef } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: 1,
    title: 'Welcome to VTU App',
    description: 'Your one-stop solution for all Nigerian digital services',
    icon: '📱'
  },
  {
    id: 2,
    title: 'Buy Data & Airtime',
    description: 'Purchase data bundles and airtime from all major Nigerian networks',
    icon: '📶'
  },
  {
    id: 3,
    title: 'Pay Bills Instantly',
    description: 'Electricity bills, TV subscriptions, and more - all in one place',
    icon: '💡'
  },
  {
    id: 4,
    title: 'Betting & Gaming',
    description: 'Top up your betting accounts and gaming wallets securely',
    icon: '🎮'
  }
];

export default function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollViewRef = useRef(null);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const timer = setInterval(() => {
      if (currentSlide < slides.length - 1) {
        const nextSlide = currentSlide + 1;
        setCurrentSlide(nextSlide);
        scrollViewRef.current?.scrollTo({
          x: nextSlide * width,
          animated: true,
        });
      }
    }, 4000); // Auto advance every 4 seconds for smoother experience

    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      const nextSlide = currentSlide + 1;
      setCurrentSlide(nextSlide);
      scrollViewRef.current?.scrollTo({
        x: nextSlide * width,
        animated: true,
      });
    }
  };

  const handleScroll = (event) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentSlide(slideIndex);
  };

  const renderSlide = (slide) => (
    <View key={slide.id} style={styles.slide}>
      <Text style={styles.icon}>{slide.icon}</Text>
      <Text style={styles.slideTitle}>{slide.title}</Text>
      <Text style={styles.slideDescription}>{slide.description}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <LinearGradient
        colors={['#1413268d','#141326','#e840403d']}
        start={{ x: 0, y: 0 }}  
        end={{ x: 1, y: 1 }}
        locations={[0, 0.6 , 1]}
        style={styles.gradient}
      >
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          decelerationRate="fast"
        >
          {slides.map(renderSlide)}
        </ScrollView>

        <View style={styles.indicatorContainer}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                currentSlide === index && styles.activeIndicator,
              ]}
            />
          ))}
        </View>

        {currentSlide < slides.length - 1 && (
          <View style={styles.nextButtonContainer}>
            <Button
              mode="contained"
              onPress={handleNext}
              style={styles.nextButton}
            >
              Next
            </Button>
          </View>
        )}

        {currentSlide === slides.length - 1 && (
          <View style={styles.buttonContainer}>
            <Button
              mode="contained"
              onPress={() => router.push('/login')}
              style={styles.getStartedButton}
            >
              Get Started
            </Button>
          </View>
        )}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141326', // Fallback background color
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  slide: {
    width,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  icon: {
    fontSize: 80,
    marginBottom: 20,
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 15,
  },
  slideDescription: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 140,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 5,
  },
  activeIndicator: {
    backgroundColor: 'white',
    width: 20,
  },
  nextButtonContainer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
  nextButton: {
    paddingVertical: 8,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
  getStartedButton: {
    paddingVertical: 8,
  },
});