import { ScrollView, View, Text, Image, Pressable, StyleSheet, ImageSourcePropType } from "react-native";
import { useRouter } from "expo-router";

interface RecipeScreenProps {
  readonly title: string;
  readonly image: ImageSourcePropType;
  readonly ingredients: readonly string[];
  readonly steps: readonly string[];
}

export default function RecipeScreen({
  title,
  image,
  ingredients,
  steps,
}: Readonly<RecipeScreenProps>) {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Image source={image} style={styles.heroImage} resizeMode="cover" />

      <View style={styles.content}>
        <Text style={styles.title}>{title.toUpperCase()}</Text>

        <Text style={styles.sectionTitle}>INGREDIENTES</Text>
        <View style={styles.ingredientsBox}>
          {ingredients.map((item) => (
            <Text key={item} style={styles.listItem}>
              - {item}
            </Text>
          ))}
        </View>

        <Text style={styles.sectionTitle}>PREPARACIÓN</Text>
        <View style={styles.box}>
          {steps.map((step, index) => (
            <Text key={step} style={styles.listItem}>
              {index + 1}. {step}
            </Text>
          ))}
        </View>

        <Pressable
          onPress={() => router.push("/")}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
        >
          <Text style={styles.backButtonText}>VOLVER A LA PÁGINA PRINCIPAL</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    paddingTop: 16,
    paddingBottom: 36,
  },
  heroImage: {
    width: "92%",
    alignSelf: "center",
    height: 240,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: "#6F4E37",
    marginBottom: 8,
  },
  content: {
    marginHorizontal: 20,
    marginTop: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 16,
    color: "#000000",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 14,
    marginBottom: 8,
    color: "#000000",
  },
  ingredientsBox: {
    width: "80%",
    marginRight: "50%",
    borderWidth: 2,
    borderColor: "#8B5A2B",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#FDF8F4",
    gap: 6,
  },
  box: {
    borderWidth: 2,
    borderColor: "#8B5A2B",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#FDF8F4",
    gap: 6,
  },
  listItem: {
    fontSize: 16,
    lineHeight: 24,
    color: "#000000",
  },
  backButton: {
    marginTop: 28,
    alignSelf: "center",
    backgroundColor: "#6F4E37",
    borderWidth: 2,
    borderColor: "#4A2C18",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  backButtonPressed: {
    backgroundColor: "#5C4033",
  },
  backButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
  },
});