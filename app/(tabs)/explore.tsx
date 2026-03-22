import {
  BadgeCheck,
  Calendar,
  ChevronLeft,
  Droplet,
  PieChart,
  Trophy,
} from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const StatsScreen = () => {
  const days: { d: string; h: `${number}%`; active: boolean }[] = [
    { d: "P", h: "80%", active: false },
    { d: "S", h: "45%", active: false },
    { d: "Ç", h: "100%", active: true },
    { d: "P", h: "70%", active: false },
    { d: "C", h: "35%", active: false },
    { d: "C", h: "60%", active: false },
    { d: "P", h: "90%", active: false },
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#f6f7f8] dark:bg-[#101922]">
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center justify-between">
        <TouchableOpacity className="w-12 h-12 rounded-full items-center justify-center">
          <ChevronLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-900 dark:text-white">
          Haftalık Rapor
        </Text>
        <TouchableOpacity className="w-12 h-12 rounded-full items-center justify-center bg-white dark:bg-slate-800 shadow-sm">
          <Calendar size={20} color="#1e293b" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        {/* Tab Switcher */}
        <View className="flex-row gap-2 mb-8 justify-center">
          <TouchableOpacity className="bg-[#2b8cee] px-6 py-2 rounded-full shadow-md">
            <Text className="text-white font-bold text-xs">Bu Hafta</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 px-6 py-2 rounded-full">
            <Text className="text-slate-500 font-medium text-xs">
              Geçen Hafta
            </Text>
          </TouchableOpacity>
        </View>

        {/* Daily Average */}
        <View className="items-center mb-6">
          <Text className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            GÜNLÜK ORTALAMA
          </Text>
          <View className="flex-row items-baseline mt-1">
            <Text className="text-4xl font-black text-slate-900 dark:text-white">
              2.1L
            </Text>
            <View className="bg-green-100 px-2 py-0.5 rounded-md ml-2">
              <Text className="text-green-600 text-[10px] font-bold">+12%</Text>
            </View>
          </View>
        </View>

        {/* Bar Chart Card */}
        <View className="bg-white dark:bg-slate-800 rounded-[32px] p-6 shadow-sm mb-6">
          <View className="flex-row justify-between items-end h-48 mb-4">
            {days.map((day, i) => (
              <View key={i} className="items-center w-[10%] h-full justify-end">
                <View className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-[85%] overflow-hidden justify-end">
                  <View
                    className="w-full bg-[#2b8cee] rounded-full"
                    style={{ height: day.h }}
                  />
                  {day.active && (
                    <View className="absolute -top-1 left-1/2 -ml-1 w-2 h-2 bg-green-400 rounded-full border border-white" />
                  )}
                </View>
                <Text
                  className={`text-[10px] mt-2 font-bold ${day.active ? "text-slate-900 dark:text-white" : "text-slate-400"}`}
                >
                  {day.d}
                </Text>
              </View>
            ))}
          </View>
          <View className="flex-row items-center justify-center">
            <View className="h-[1px] w-8 bg-slate-200 mr-2" />
            <Text className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              HEDEF 2.5L
            </Text>
            <View className="h-[1px] w-8 bg-slate-200 ml-2" />
          </View>
        </View>

        {/* Stats Grid */}
        <View className="flex-row gap-3 mb-6">
          {[
            {
              label: "Toplam",
              val: "14.5L",
              color: "bg-blue-50",
              icon: <Droplet size={18} color="#2b8cee" fill="#2b8cee" />,
            },
            {
              label: "Seri",
              val: "5 Gün",
              color: "bg-orange-50",
              icon: <Trophy size={18} color="#f59e0b" fill="#f59e0b" />,
            },
            {
              label: "Başarı",
              val: "%85",
              color: "bg-green-50",
              icon: <PieChart size={18} color="#10b981" fill="#10b981" />,
            },
          ].map((stat, i) => (
            <View
              key={i}
              className="flex-1 bg-white dark:bg-slate-800 p-4 rounded-[24px] items-center shadow-sm border border-slate-50 dark:border-slate-700"
            >
              <View className={`${stat.color} p-2 rounded-full mb-2`}>
                {stat.icon}
              </View>
              <Text className="text-[9px] font-bold text-slate-400 uppercase">
                {stat.label}
              </Text>
              <Text className="text-base font-bold text-slate-900 dark:text-white">
                {stat.val}
              </Text>
            </View>
          ))}
        </View>

        {/* Achievement Card */}
        <View className="bg-[#2b8cee] rounded-[32px] p-6 flex-row items-center justify-between mb-12 shadow-lg shadow-blue-500/30">
          <View className="flex-1 pr-4">
            <Text className="text-white text-lg font-bold">Harika iş! 🌊</Text>
            <Text className="text-blue-50 text-xs mt-1 leading-4">
              Bu hafta 5 gün hedefine ulaştın. Geçen haftadan %20 daha iyisin!
            </Text>
          </View>
          <View className="bg-white/20 p-3 rounded-2xl">
            <BadgeCheck size={32} color="white" />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default StatsScreen;
