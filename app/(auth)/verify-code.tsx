import { Link, router } from "expo-router";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VerifyCodeScreen() {
  const [code, setCode] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-[#f6f7f8] px-6 pt-8">
      <View className="mb-8">
        <Text className="text-[#2b8cee] text-xs font-bold tracking-widest">
          AUTH STEP 4/4
        </Text>
        <Text className="text-3xl font-black text-slate-900 mt-2">
          Dogrulama Kodu
        </Text>
        <Text className="text-slate-500 mt-2">
          E-postana gonderdigimiz 6 haneli kodu gir.
        </Text>
      </View>

      <TextInput
        value={code}
        onChangeText={setCode}
        placeholder="000000"
        keyboardType="number-pad"
        maxLength={6}
        className="h-14 px-4 text-center text-2xl tracking-[8px] rounded-xl bg-white border border-slate-200"
      />

      <TouchableOpacity
        className="h-14 rounded-2xl bg-[#2b8cee] items-center justify-center mt-8"
        onPress={() => router.replace("/(tabs)")}
      >
        <Text className="text-white font-bold text-base">Hesabi Tamamla</Text>
      </TouchableOpacity>

      <View className="flex-row items-center justify-center mt-6">
        <Text className="text-slate-500">Kod gelmedi mi? </Text>
        <Link href="./sign-up" asChild>
          <TouchableOpacity>
            <Text className="text-[#2b8cee] font-bold">Tekrar Gonder</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}
