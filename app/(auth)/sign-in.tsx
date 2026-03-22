import { Link, router } from "expo-router";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-[#f6f7f8] px-6 pt-8">
      <View className="mb-8">
        <Text className="text-[#2b8cee] text-xs font-bold tracking-widest">
          AUTH STEP 2/4
        </Text>
        <Text className="text-3xl font-black text-slate-900 mt-2">
          Giris Yap
        </Text>
        <Text className="text-slate-500 mt-2">
          Hedef ve su verilerine erismek icin devam et.
        </Text>
      </View>

      <View className="gap-4">
        <View>
          <Text className="text-slate-500 text-xs font-bold mb-2">E-POSTA</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="ornek@mail.com"
            keyboardType="email-address"
            autoCapitalize="none"
            className="h-12 px-4 rounded-xl bg-white border border-slate-200"
          />
        </View>

        <View>
          <Text className="text-slate-500 text-xs font-bold mb-2">SIFRE</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="********"
            secureTextEntry
            className="h-12 px-4 rounded-xl bg-white border border-slate-200"
          />
        </View>
      </View>

      <TouchableOpacity
        className="h-14 rounded-2xl bg-[#2b8cee] items-center justify-center mt-8"
        onPress={() => router.push("./verify-code")}
      >
        <Text className="text-white font-bold text-base">Devam Et</Text>
      </TouchableOpacity>

      <View className="flex-row items-center justify-center mt-6">
        <Text className="text-slate-500">Hesabin yok mu? </Text>
        <Link href="./sign-up" asChild>
          <TouchableOpacity>
            <Text className="text-[#2b8cee] font-bold">Kayit Ol</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}
