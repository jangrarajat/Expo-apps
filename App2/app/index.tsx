import { EvilIcons, Feather, FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import { Dimensions, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const IconMap: { [key: string]: any } = {
  Feather: Feather,
  Ionicons: Ionicons,
  FontAwesome: FontAwesome,
  MaterialIcons: MaterialIcons
};

const { width } = Dimensions.get('window');

export default function Index() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const categories = [
    { id: '1', name: "All", icon: "shopping-bag", type: "Feather" },
    { id: '2', name: "Shirt", icon: "shirt-outline", type: "Ionicons" },
    { id: '3', name: "Man", icon: "man-outline", type: "Ionicons" },
    { id: '4', name: "Women", icon: "woman-outline", type: "Ionicons" },
    { id: '5', name: "Kids", icon: "child-care", type: "MaterialIcons" },
  ];

  const resentViewProducts = [
    { id: '1', name: "Tshirt", image: "https://res.cloudinary.com/dfqsa6hoc/image/upload/v1783778489/raahi_products/d2xzr1rfakvcqrogexxd.png" },
    { id: '2', name: "Tshirt", image: "https://image.hm.com/assets/hm/01/8a/018aa853836dd8d66dbecdf3cbc360eb43f0dd39.jpg?imwidth=1536" },
    { id: '3', name: "Shirt", image: "https://image.hm.com/assets/hm/d6/46/d6463573193c9a119a8c00784dc156f0092fa96d.jpg?imwidth=1536" },
    { id: '4', name: "Tshirt", image: "https://res.cloudinary.com/dfqsa6hoc/image/upload/v1783623788/raahi_products/bxucir8yqb42h3ma8nxr.png" },
    { id: '5', name: "Tshirt", image: "https://res.cloudinary.com/dfqsa6hoc/image/upload/v1783600283/raahi_products/hp5cdrkwgxzafqdqrqhk.png" },
    { id: '6', name: "Shirt", image: "https://image.hm.com/assets/hm/e6/36/e636395ae649c50e4e1e5fec0fbfbdae5a2fd7b6.jpg?imwidth=1536" },
  ];

  const sliderImages = [
    "https://image.hm.com/content/dam/global_campaigns/season_03/men/start-page-assets/w30/MF05263P20-16x9-men-start-page-prio-week-30.jpg?imwidth=1920",
    "https://image.hm.com/content/dam/ind-local-assets/IN_wa2026p02_16x9.jpg?imwidth=1920",
    "https://image.hm.com/content/dam/global_campaigns/season_03/beauty/startpage-category-entries-assets/wk-30/BK10263P12-16x9-NS-Teaser-Startpage-Beauty-wk30.jpg?imwidth=1920"
  ];

  // Auto-slide functionality
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isAutoPlay) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % sliderImages.length;
          scrollViewRef.current?.scrollTo({
            x: nextIndex * width,
            animated: true,
          });
          return nextIndex;
        });
      }, 4000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoPlay, sliderImages.length]);

  // Handle manual scroll
  const handleScroll = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setCurrentIndex(index);
  };

  // Handle dot press
  const handleDotPress = (index: number) => {
    setCurrentIndex(index);
    scrollViewRef.current?.scrollTo({
      x: index * width,
      animated: true,
    });
  };

  // Calculate card width for 2 items per row
  // width - 30 (padding 15*2) - 10 (gap) / 2
  const cardWidth = (width - 70) / 2; 

  return (
    <View style={style.mainContainer}>
      <LinearGradient
        colors={["#9c98e2", "#acacd2"]}
        style={style.topBar}>
        <SafeAreaView>
          <View style={style.topBarView}>
            <Image
              source={{ uri: "https://res.cloudinary.com/dobxire9c/image/upload/v1785769491/logo_w7utb9.png" }}
              style={{ height: 50, width: 50 }}
              alt="logo"
            />
            <View style={style.inputOuterView}>
              <EvilIcons name="search" size={30} />
              <TextInput style={style.searchInput} placeholder="Search....." placeholderTextColor="gray" />
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <LinearGradient
        colors={["#acacd2", "#ffffff"]}
        style={style.catogeryBar}
      >
        <ScrollView
          horizontal={true}
          contentContainerStyle={style.catogeryScroolView}
          showsHorizontalScrollIndicator={false}
        >
          {categories.map((item, i) => {
            const IconComponent = IconMap[item.type] || Feather;

            return (
              <View key={i} style={style.categoryItem}>
                <IconComponent name={item.icon as any} size={28} color="#808080" />
                <Text style={style.categoryText}>{item.name}</Text>
              </View>
            );
          })}
        </ScrollView>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={true}>
        {/* Slider Section */}
        <View style={style.sliderContainer}>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            style={style.sliderView}
          >
            {sliderImages.map((img, i) => (
              <View key={i} style={style.slideContainer}>
                <Image
                  source={{ uri: img }}
                  style={style.slideImageElement}
                  alt="Slides Images"
                  resizeMode="cover"
                />
              </View>
            ))}
          </ScrollView>

          {/* Dot Indicators */}
          <View style={style.dotsContainer}>
            {sliderImages.map((_, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  style.dot,
                  currentIndex === index && style.activeDot,
                ]}
                onPress={() => handleDotPress(index)}
              >
                <View style={[
                  style.dotInner,
                  currentIndex === index && style.activeDotInner
                ]} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent View Section */}
        <LinearGradient colors={["#22e673", "#cdf3d6"]} style={style.resentView}>
          <View style={style.resentViewHeader}>
            <Text style={style.resentViewTitle}>Recent View</Text>
            <TouchableOpacity>
              <Text style={style.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={style.resentScrollViewContent}
            style={style.resentScrollView}
          >
            {resentViewProducts.map((item, i) => (
              <TouchableOpacity key={i} style={style.resentViewItemCard}>
                <Image
                  source={{ uri: item.image }}
                  style={style.resentViewItemImage}
                  resizeMode="cover"
                />
                <Text style={style.resentViewItemName}>{item.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </LinearGradient>
        <View style={{ height: 20 }} />

        {/* Suggested For You Section - Grid View */}
        <LinearGradient colors={["#2277e6", "#d2f5de"]} style={style.suggestedForYouSection}>
          <View style={style.titleView}>
            <Text style={style.resentViewTitle}>Suggested For You</Text>
            <TouchableOpacity>
              <Text style={style.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={style.suggestedForYouView}>
            {resentViewProducts.map((item, i) => (
              <TouchableOpacity key={i} style={[style.suggestedForYouCard, { width: cardWidth }]}>
                <Image
                  source={{ uri: item.image }}
                  style={style.suggestedForYouImage}
                  resizeMode="cover"
                />
                <View style={style.suggestedForYouInfo}>
                  <Text style={style.suggestedForYouName} numberOfLines={1}>{item.name}</Text>
                  <Text style={style.suggestedForYouPrice}>$29.99</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </LinearGradient>
        
        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const style = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#fff' },
  topBar: { width: "100%", height: 100, padding: 10, flexDirection: "row", alignItems: "flex-end" },
  inputOuterView: { flexDirection: "row", width: "80%", alignItems: "center", borderWidth: 2, borderColor: "#f4ebeb", backgroundColor: "white", borderRadius: 10, },
  searchInput: { width: "70%", height: 40 },
  topBarView: { width: "100%", height: "80%", flexDirection: "row", alignItems: "center", justifyContent: "space-around" },
  catogeryBar: { width: "100%", height: 60 },
  catogeryScroolView: { height: "100%", width: "100%", gap: 10, flexDirection: "row", paddingHorizontal: 10 },
  categoryItem: { alignItems: "center", justifyContent: "center", paddingHorizontal: 10, },
  categoryText: { fontSize: 10, color: "#808080", marginTop: 2, },
  sliderContainer: { width: "100%", height: 220, marginTop: 10, position: 'relative' },
  sliderView: { width: "100%", height: "100%" },
  slideContainer: { width: width, height: 200, paddingHorizontal: 10 },
  slideImageElement: { width: "100%", height: "100%", borderRadius: 20, backgroundColor: '#f0f0f0' },
  dotsContainer: { flexDirection: "row", justifyContent: "center", alignItems: "center", position: "absolute", bottom: 25, left: 0, right: 0, gap: 8, },
  dot: { width: 20, height: 20, justifyContent: 'center', alignItems: 'center', borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.5)', borderWidth: 1.5, borderColor: 'rgba(128,128,128,0.5)', },
  dotInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(128,128,128,0.5)', },
  activeDot: { width: 35, height: 20, backgroundColor: 'rgba(156, 152, 226, 0.3)', borderColor: '#9c98e2', },
  activeDotInner: { width: 14, height: 10, borderRadius: 5, backgroundColor: '#9c98e2', },
  
  // Recent View styles
  resentView: { width: "95%", minHeight: 220, marginTop: 10, paddingVertical: 10, borderRadius: 20, marginHorizontal: 10 },
  resentViewHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 15, marginBottom: 12, },
  resentViewTitle: { fontSize: 20, fontWeight: "bold", color: "#333", fontFamily: "extrabold", },
  seeAllText: { fontSize: 14, color: "#9c98e2", fontWeight: "600", },
  resentScrollView: { width: "100%", height: 170, },
  resentScrollViewContent: { paddingHorizontal: 10, gap: 12, },
  resentViewItemCard: {
    width: 130, height: 160, borderRadius: 15, backgroundColor: "#f8f8f8", overflow: "hidden", shadowColor: "#000",
    shadowOffset: { width: 0, height: 2, },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  resentViewItemImage: { width: "100%", height: "80%", backgroundColor: "#e8e8e8", },
  resentViewItemName: { textAlign: "center", fontSize: 12, fontWeight: "600", color: "#333", paddingVertical: 5, },
  
  // Suggested For You styles - FIXED
  suggestedForYouSection: { 
    width: "95%", 
    minHeight: 400, 
    marginHorizontal: 10,
    borderRadius: 20, 
    paddingVertical: 15,
    marginBottom: 10,
  },
  titleView: { 
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  suggestedForYouView: { 
    width: "100%", 
    paddingHorizontal: 15,
    flexDirection: "row", 
    flexWrap: "wrap",
    justifyContent: "flex-start", // Changed from space-between
    gap: 10,
  },
  suggestedForYouCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    overflow: "hidden",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  suggestedForYouImage: {
    width: "100%",
    height: 150,
    backgroundColor: "#e8e8e8",
  },
  suggestedForYouInfo: {
    padding: 10,
  },
  suggestedForYouName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  suggestedForYouPrice: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#9c98e2",
  },
});