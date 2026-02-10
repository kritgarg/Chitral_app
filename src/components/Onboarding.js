import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';

// Import local images directly
import welcomeImage from '../../assets/onboarding_welcome.png';
import selfieImage from '../../assets/onboarding_selfie.png';
import galleryImage from '../../assets/onboarding_gallery.png';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: 'Your event photos,\nfound instantly',
    description: 'No scrolling. No searching.',
    image: welcomeImage,
    backgroundColor: '#FAF9F6', // Off-white/Sand
    textColor: '#333',
    accentColor: '#FFCB74', // Soft yellow/sand accent
  },
  {
    id: '2',
    title: 'Just one selfie',
    description: 'We match your face to your event photos using AI.',
    image: selfieImage,
    backgroundColor: '#FFF0F0', // Very soft red tint
    textColor: '#333',
    accentColor: '#FF6B6B', // Soft red
  },
  {
    id: '3',
    title: 'Your moments,\nall in one place',
    description: 'Join events. Get photos. That’s it.',
    image: galleryImage,
    backgroundColor: '#F0F8FF', // Alice Blue
    textColor: '#333',
    accentColor: '#4ECDC4', // Soft teal/blue
  },
];

const OnboardingItem = ({ item, index, scrollX }) => {
  const animatedImageStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * width,
      index * width,
      (index + 1) * width,
    ];
    
    // Parallax effect on image
    const translateX = interpolate(
      scrollX.value,
      inputRange,
      [-width * 0.5, 0, width * 0.5],
      Extrapolation.CLAMP
    );

    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.5, 1, 0.5],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ translateX }, { scale }],
    };
  });

  const animatedTextStyle = useAnimatedStyle(() => {
     const inputRange = [
      (index - 1) * width,
      index * width,
      (index + 1) * width,
    ];
    
    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0, 1, 0],
      Extrapolation.CLAMP
    );

    const translateY = interpolate(
      scrollX.value,
      inputRange,
      [50, 0, 50],
      Extrapolation.CLAMP
    );

    return {
        opacity,
        transform: [{ translateY }],
    }
  });

  return (
    <View style={[styles.itemContainer, { backgroundColor: item.backgroundColor }]}>
      <Animated.View style={[styles.imageContainer, animatedImageStyle]}>
        <Image
          source={item.image}
          style={styles.image}
          resizeMode="contain"
        />
      </Animated.View>
      <Animated.View style={[styles.textContainer, animatedTextStyle]}>
        <Text style={[styles.title, { color: item.textColor }]}>{item.title}</Text>
        <Text style={[styles.description, { color: '#666' }]}>{item.description}</Text>
      </Animated.View>
    </View>
  );
};

const Paginator = ({ data, scrollX }) => {
  return (
    <View style={styles.paginatorContainer}>
      {data.map((_, i) => {
        const animatedDotStyle = useAnimatedStyle(() => {
            const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
            
            const dotWidth = interpolate(
                scrollX.value,
                inputRange,
                [10, 20, 10],
                Extrapolation.CLAMP
            );
            
            const opacity = interpolate(
                scrollX.value,
                inputRange,
                [0.3, 1, 0.3],
                Extrapolation.CLAMP
            );
            
            return {
                width: dotWidth,
                opacity,
            };
        });

        return (
          <Animated.View
            style={[styles.dot, animatedDotStyle]}
            key={i.toString()}
          />
        );
      })}
    </View>
  );
};

export default function Onboarding({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useSharedValue(0);
  const slidesRef = useRef(null);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems && viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const finishOnboarding = async () => {
    try {
      await AsyncStorage.setItem('@onboarding_complete', 'true');
      if (onComplete) onComplete();
    } catch (err) {
      console.log('Error @setItem: ', err);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Animated.FlatList
        data={slides}
        renderItem={({ item, index }) => <OnboardingItem item={item} index={index} scrollX={scrollX} />}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        onScroll={scrollHandler}
        scrollEventThrottle={32}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}
        ref={slidesRef}
      />

      <View style={styles.bottomContainer}>
        <Paginator data={slides} scrollX={scrollX} />
        
        {currentIndex === slides.length - 1 && (
            <TouchableOpacity 
                style={styles.button} 
                onPress={finishOnboarding}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>Get Started</Text>
            </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemContainer: {
    width: width,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  imageContainer: {
    flex: 0.6,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  image: {
    width: width * 0.8,
    height: width * 0.8, // Square aspect ratio fit
    maxWidth: 300,
    maxHeight: 300,
  },
  textContainer: {
    flex: 0.4,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start', // Move text slightly up
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  title: {
    fontWeight: '800',
    fontSize: 28,
    marginTop: 10,
    textAlign: 'center',
    lineHeight: 34,
    // Add custom font if available later, for now system bold
  },
  description: {
    fontWeight: '400',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 100, // Fixed height area for dots and button
  },
  paginatorContainer: {
    flexDirection: 'row',
    height: 40,
    alignItems: 'center',
  },
  dot: {
    height: 10,
    borderRadius: 5,
    backgroundColor: '#333',
    marginHorizontal: 5,
  },
  button: {
    backgroundColor: '#333',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: {
        width: 0,
        height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  }
});
