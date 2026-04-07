import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { auth } from "@/lib/firebase";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { addDoc, collection } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet } from "react-native";

export default async function HomeScreen() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        router.replace("/login");
        return;
      }
      setEmail(user.email ?? user.uid);
    });
    return unsubscribe;
  }, [router]);

  const onAddTodo = async () => {
    await addDoc(collection(db, "products"), {
      name: "Laptop",
      price: 10000000,
    });
  };

  const onLogout = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Home</ThemedText>
      <ThemedText type="subtitle">Nama user login</ThemedText>
      <ThemedText type="defaultSemiBold">{email ?? "-"}</ThemedText>

      <Pressable style={styles.logoutButton} onPress={onLogout}>
        <ThemedText type="defaultSemiBold" style={styles.logoutButtonText}>
          Logout
        </ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    gap: 12,
  },
  logoutButton: {
    marginTop: 10,
    backgroundColor: "#ef4444",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  logoutButtonText: {
    color: "#ffffff",
  },
});
