import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, Octicons, Entypo } from "@expo/vector-icons";

export default function HomeScreen() {
  const [water, setWater] = useState(1200);
  const goal = 2500;
  const percentage = Math.min(Math.round((water / goal) * 100), 100);

  const addWater = (amount: any) => {
    setWater((prev) => Math.min(prev + amount, goal + 1000));
  };

  return (
    <ScrollView>
      <View className="flex-1 bg-[#f6f7f8] dark:bg-[#101922]">
        {/* Arkaplan Dekorasyon Blobları */}
        <View className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <View className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-blue-200/20 blur-3xl" />
          <View className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-cyan-200/20 blur-3xl" />
        </View>

        <SafeAreaView className="flex-1">
          {/* Header */}
          <View className="flex-row justify-between items-start px-8 pt-6 pb-4 z-20">
            <View>
              <Text className="text-slate-500 text-xs font-bold uppercase tracking-widest">
                24 EKİM, SALI
              </Text>
              <Text className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                Günaydın,{"\n"}Alex
              </Text>
            </View>
            <TouchableOpacity className="w-12 h-12 bg-white/80 dark:bg-slate-800 rounded-full items-center justify-center shadow-sm">
              <Feather size={24} color="#64748b" />
            </TouchableOpacity>
          </View>

          {/* Şişe Görselleştirme */}
          <View className="flex-1 items-center justify-center z-10">
            <View className="relative">
              {/* Şişe Gövdesi */}
              <View
                style={styles.bottleContainer}
                className="w-[180px] h-[340px] bg-white/60 dark:bg-slate-800/60 rounded-[50px] border-[6px] border-white dark:border-slate-700 overflow-hidden shadow-2xl"
              >
                {/* Su Seviyesi (Animasyonlu View eklenebilir) */}
                <View
                  style={{ height: `${percentage}%` }}
                  className="absolute bottom-0 left-0 w-full bg-[#2b8cee] justify-end"
                >
                  {/* Kabarcıklar */}
                  <View className="absolute bottom-10 left-6 w-2 h-2 bg-white/30 rounded-full" />
                  <View className="absolute bottom-24 right-8 w-3 h-3 bg-white/20 rounded-full" />
                </View>

                {/* Menisküs (Su Yüzeyi Efekti) */}
                <View
                  style={{ bottom: `${percentage}%`, marginBottom: -15 }}
                  className="absolute left-0 w-full h-8 bg-[#2b8cee] rounded-[50%] scale-[1.1] opacity-90 z-20"
                />
                <View
                  style={{ bottom: `${percentage}%`, marginBottom: -15 }}
                  className="absolute left-0 w-full h-8 bg-blue-300 rounded-[50%] scale-[1.1] opacity-40 z-10"
                />

                {/* Yansıma Efektleri */}
                <View className="absolute top-8 right-6 w-2 h-32 bg-white/30 rounded-full" />
              </View>

              {/* Yüzde Yazısı */}
              <View className="absolute top-1/2 left-0 right-0 items-center">
                <Text className="text-4xl font-black text-slate-800/20 dark:text-white/20 uppercase">
                  %{percentage}
                </Text>
              </View>
            </View>

            {/* İlerleme Metni */}
            <View className="items-center mt-10">
              <Text className="text-4xl font-bold text-slate-900 dark:text-white tracking-tighter">
                {water} / {goal} ml
              </Text>
              <View className="flex-row items-center bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-full mt-3">
                <Octicons
                  name="thumbsup"
                  size={16}
                  color="2b8cee"
                  fill="#2b8cee"
                />
                <Text className="text-[#2b8cee] font-bold ml-2 text-sm">
                  Harika gidiyorsun!
                </Text>
              </View>
            </View>
          </View>

          {/* Alt Aksiyon Alanı */}
          <View className="px-6 pb-12 pt-4 items-center">
            {/* Hızlı Ekleme Butonları */}
            <View className="flex-row gap-3 mb-8">
              {[200, 330, 500].map((amount) => (
                <TouchableOpacity
                  key={amount}
                  onPress={() => addWater(amount)}
                  className="flex-row items-center bg-white dark:bg-slate-800 px-5 py-3 rounded-full border border-slate-100 dark:border-slate-700 shadow-sm active:scale-95"
                >
                  <Entypo size={14} color="#2b8cee" strokeWidth={3} />
                  <Text className="ml-1 text-slate-700 dark:text-slate-200 font-semibold text-sm">
                    {amount}ml
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Ana FAB Butonu */}
            <View className="relative">
              {/* Ripple Efekti Simülasyonu */}
              <View className="absolute -inset-4 bg-blue-400/20 rounded-full scale-110" />
              <TouchableOpacity
                onPress={() => addWater(250)}
                style={styles.fabShadow}
                className="w-20 h-20 bg-[#2b8cee] rounded-full items-center justify-center active:scale-90 transition-all"
              >
                <Feather name="droplet" size={38} color="white" fill="white" />
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  bottleContainer: {
    // React Native'de bazı karmaşık gölgeler style ile daha iyi kontrol edilir
    elevation: 15,
    shadowColor: "#2b8cee",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  fabShadow: {
    elevation: 10,
    shadowColor: "#2b8cee",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },
});
