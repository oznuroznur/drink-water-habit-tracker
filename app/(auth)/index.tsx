import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthWelcomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#ecf5ff]">
      <LinearGradient
        colors={["#ecf5ff", "#f8fbff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="flex-1 px-6 pb-10"
      >
        <View className="flex-1 justify-center">
          <View className="self-start px-3 py-1 rounded-full bg-[#2b8cee]/10 mb-4">
            <Text className="text-[#2b8cee] text-xs font-bold tracking-wide">
              AUTH STEP 1/4
            </Text>
          </View>

          <Text className="text-4xl font-black text-slate-900 leading-tight">
            Su hedeflerine
            {"\n"}
            birlikte ulasalim
          </Text>

          <Text className="text-slate-600 mt-4 text-base leading-6">
            Hesabini olustur, hedeflerini kaydet ve ilerlemeni tum cihazlarda
            takip et.
          </Text>
        </View>

        <View className="gap-3">
          <Link href="./sign-up" asChild>
            <TouchableOpacity className="h-14 rounded-2xl bg-[#2b8cee] items-center justify-center">
              <Text className="text-white font-bold text-base">Kayit Ol</Text>
            </TouchableOpacity>
          </Link>

          <Link href="./sign-in" asChild>
            <TouchableOpacity className="h-14 rounded-2xl bg-white border border-slate-200 items-center justify-center">
              <Text className="text-slate-800 font-bold text-base">
                Giris Yap
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}
