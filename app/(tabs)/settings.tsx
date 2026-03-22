import { LinearGradient } from "expo-linear-gradient";
import {
    Bell,
    CheckCircle2,
    Droplets,
    GlassWater,
    Globe,
    Info,
} from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SettingsScreen = () => {
  const [selectedGoal, setSelectedGoal] = useState(8);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-[#f6f7f8] dark:bg-[#101922]">
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center justify-between bg-white/80 dark:bg-[#101922]/80 backdrop-blur-md">
        <View className="w-10" />
        <Text className="text-xl font-bold text-slate-900 dark:text-white">
          Ayarlar
        </Text>
        <TouchableOpacity className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 items-center justify-center shadow-sm"></TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1 px-6 pt-4"
        showsVerticalScrollIndicator={false}
      >
        {/* Banner Card */}
        <LinearGradient
          colors={["#dbeafe", "#eef2ff"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            height: 8 * 16,
            borderRadius: 32,
            padding: 24,
            marginBottom: 32,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text className="text-[#2b8cee] font-bold text-lg">
              Harika gidiyorsun!
            </Text>
            <Text className="text-slate-500 text-xs mt-1 w-40">
              Hedefine ulaşmak için ayarlarını kişiselleştir.
            </Text>
          </View>
          <View className="w-16 h-16 bg-[#2b8cee]/20 rounded-full items-center justify-center">
            <Droplets size={32} color="#2b8cee" fill="#2b8cee" />
          </View>
        </LinearGradient>

        {/* Günlük Hedef Bölümü */}
        <View className="mb-8">
          <View className="flex-row items-center mb-4 ml-1">
            <GlassWater size={20} color="#2b8cee" fill="#2b8cee" />
            <Text className="text-lg font-bold text-slate-900 dark:text-white ml-2">
              Günlük Hedef
            </Text>
          </View>

          <View className="bg-white dark:bg-slate-800 p-5 rounded-[24px] shadow-sm">
            <Text className="text-sm text-slate-500 mb-4 font-medium">
              Günde kaç bardak su içmelisin?
            </Text>
            <View className="flex-row justify-between">
              {[6, 8, 10].map((val) => (
                <TouchableOpacity
                  key={val}
                  onPress={() => setSelectedGoal(val)}
                  className={`h-24 w-[30%] rounded-2xl items-center justify-center border-2 ${selectedGoal === val ? "border-[#2b8cee] bg-blue-50 dark:bg-blue-900/20" : "border-transparent bg-slate-50 dark:bg-slate-700"}`}
                >
                  <Text
                    className={`text-2xl font-bold ${selectedGoal === val ? "text-[#2b8cee]" : "text-slate-400"}`}
                  >
                    {val}
                  </Text>
                  <Text
                    className={`text-xs font-medium ${selectedGoal === val ? "text-[#2b8cee]" : "text-slate-400"}`}
                  >
                    Bardak
                  </Text>
                  {selectedGoal === val && (
                    <View className="absolute top-2 right-2">
                      <CheckCircle2 size={16} color="#2b8cee" fill="#2b8cee" />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Hatırlatıcılar Bölümü */}
        <View className="mb-8">
          <View className="flex-row items-center mb-4 ml-1">
            <Bell size={20} color="#2b8cee" fill="#2b8cee" />
            <Text className="text-lg font-bold text-slate-900 dark:text-white ml-2">
              Hatırlatıcılar
            </Text>
          </View>

          <View className="bg-white dark:bg-slate-800 rounded-[24px] shadow-sm overflow-hidden">
            <View className="flex-row items-center justify-between p-5 border-b border-slate-50 dark:border-slate-700">
              <View>
                <Text className="text-base font-semibold text-slate-900 dark:text-white">
                  Bildirimleri Aç
                </Text>
                <Text className="text-xs text-slate-500 mt-1">
                  Sana su içmeni hatırlatacağız
                </Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: "#cbd5e1", true: "#2b8cee" }}
              />
            </View>

            <View className="p-5">
              <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                SIKLIK
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="-mx-2"
              >
                {["09:00", "11:00", "13:00", "15:00", "17:00"].map(
                  (time, i) => (
                    <TouchableOpacity
                      key={i}
                      className={`mx-2 px-5 py-2 rounded-full border ${i < 4 ? "bg-[#2b8cee] border-[#2b8cee]" : "bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600"}`}
                    >
                      <Text
                        className={`text-sm font-medium ${i < 4 ? "text-white" : "text-slate-500"}`}
                      >
                        {time}
                      </Text>
                    </TouchableOpacity>
                  ),
                )}
              </ScrollView>
            </View>
          </View>
        </View>

        {/* Alt Bilgi Bölümü */}
        <View className="pt-4 pb-12 border-t border-slate-200 dark:border-slate-700">
          <View className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center gap-3">
              <View className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                <Globe size={18} color="#64748b" />
              </View>
              <Text className="text-sm font-medium text-slate-700 dark:text-white">
                Dil / Language
              </Text>
            </View>
            <Text className="text-sm text-slate-400">Türkçe</Text>
          </View>

          <View className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center gap-3">
              <View className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                <Info size={18} color="#64748b" />
              </View>
              <Text className="text-sm font-medium text-slate-700 dark:text-white">
                Versiyon
              </Text>
            </View>
            <Text className="text-sm text-slate-400">v1.0.2</Text>
          </View>

          <Text className="text-center text-[10px] text-slate-400 mt-8">
            SU İÇTİN Mİ? © 2024
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default SettingsScreen;
